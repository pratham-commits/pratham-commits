import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const TOKEN_URL = 'https://accounts.spotify.com/api/token';
const API = 'https://api.spotify.com/v1';
const TOKEN_FILE = path.join(process.cwd(), '.spotify-token.json');

export const SPOTIFY_SCOPES = [
  'user-read-currently-playing',
  'user-read-recently-played',
  'user-read-playback-state',
  'playlist-read-private',
  'user-library-read',
  'user-top-read',
].join(' ');

export interface SpotifyImage {
  url: string;
  width: number | null;
  height: number | null;
}

export interface Song {
  id: string;
  name: string;
  artists: string[];
  artistIds: string[];
  album: string;
  albumId: string;
  image: string | null;
  imageSmall: string | null;
  durationMs: number;
  url: string;
  playedAt?: string;
  addedAt?: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  image: string | null;
  tracks: number;
  url: string;
  owner: string;
}

interface TokenResponse {
  access_token: string;
  expires_in: number;
  refresh_token?: string;
}

let accessToken: { value: string; expiresAt: number } | null = null;
const cache = new Map<string, { expiresAt: number; value: unknown }>();

function clientId() {
  return import.meta.env.SPOTIFY_CLIENT_ID ?? process.env.SPOTIFY_CLIENT_ID;
}

function clientSecret() {
  return import.meta.env.SPOTIFY_CLIENT_SECRET ?? process.env.SPOTIFY_CLIENT_SECRET;
}

export function hasSpotifyCredentials() {
  return Boolean(clientId() && clientSecret());
}

export async function readRefreshToken(): Promise<string | null> {
  const fromEnv = import.meta.env.SPOTIFY_REFRESH_TOKEN ?? process.env.SPOTIFY_REFRESH_TOKEN;
  if (fromEnv) return fromEnv;
  try {
    const saved = JSON.parse(await readFile(TOKEN_FILE, 'utf8')) as { refresh_token?: string };
    return saved.refresh_token ?? null;
  } catch {
    return null;
  }
}

export async function saveRefreshToken(refreshToken: string) {
  await writeFile(TOKEN_FILE, JSON.stringify({ refresh_token: refreshToken }, null, 2), {
    mode: 0o600,
  });
}

function basicAuth() {
  return `Basic ${Buffer.from(`${clientId()}:${clientSecret()}`).toString('base64')}`;
}

export async function exchangeCode(code: string, redirectUri: string) {
  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: basicAuth(),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
    }),
  });
  if (!response.ok) {
    throw new Error(`Spotify token exchange failed (${response.status})`);
  }
  const data = (await response.json()) as TokenResponse;
  if (!data.refresh_token) throw new Error('Spotify did not return a refresh token');
  await saveRefreshToken(data.refresh_token);
  accessToken = { value: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
}

async function getAccessToken(): Promise<string | null> {
  if (accessToken && accessToken.expiresAt > Date.now() + 30_000) return accessToken.value;
  const refreshToken = await readRefreshToken();
  if (!refreshToken || !hasSpotifyCredentials()) return null;

  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: basicAuth(),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    }),
  });
  if (!response.ok) return null;
  const data = (await response.json()) as TokenResponse;
  if (data.refresh_token && data.refresh_token !== refreshToken) {
    const fromEnv = import.meta.env.SPOTIFY_REFRESH_TOKEN ?? process.env.SPOTIFY_REFRESH_TOKEN;
    if (!fromEnv) await saveRefreshToken(data.refresh_token);
  }
  accessToken = { value: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
  return data.access_token;
}

export async function spotifyGet<T>(endpoint: string): Promise<T | null> {
  const token = await getAccessToken();
  if (!token) return null;
  const response = await fetch(endpoint.startsWith('http') ? endpoint : `${API}${endpoint}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.status === 204) return null;
  if (!response.ok) {
    throw new Error(`Spotify request failed (${response.status}) for ${endpoint.split('?')[0]}`);
  }
  return (await response.json()) as T;
}

async function cached<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && hit.expiresAt > Date.now()) return hit.value as T;
  const value = await load();
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
  return value;
}

function pickImage(images: SpotifyImage[] | undefined, target: number): string | null {
  if (!images?.length) return null;
  const sorted = [...images].sort((a, b) => (a.width ?? 0) - (b.width ?? 0));
  return (sorted.find((image) => (image.width ?? 0) >= target) ?? sorted[sorted.length - 1]).url;
}

interface ApiTrack {
  id: string;
  name: string;
  duration_ms: number;
  external_urls?: { spotify?: string };
  artists: { id: string; name: string }[];
  album: { id: string; name: string; images?: SpotifyImage[]; release_date?: string };
  type?: string;
}

export function toSong(track: ApiTrack): Song {
  return {
    id: track.id,
    name: track.name,
    artists: track.artists.map((artist) => artist.name),
    artistIds: track.artists.map((artist) => artist.id),
    album: track.album?.name ?? '',
    albumId: track.album?.id ?? '',
    image: pickImage(track.album?.images, 300),
    imageSmall: pickImage(track.album?.images, 64),
    durationMs: track.duration_ms,
    url: track.external_urls?.spotify ?? `https://open.spotify.com/track/${track.id}`,
  };
}

export interface NowPlaying {
  playing: boolean;
  song: Song | null;
  progressMs: number;
}

export async function getNowPlaying(): Promise<NowPlaying> {
  return cached('now-playing', 15_000, async () => {
    const current = await spotifyGet<{
      is_playing: boolean;
      progress_ms: number | null;
      item: ApiTrack | null;
      currently_playing_type?: string;
    }>('/me/player/currently-playing');

    if (current?.item && current.item.type !== 'episode') {
      return {
        playing: current.is_playing,
        song: toSong(current.item),
        progressMs: current.progress_ms ?? 0,
      };
    }

    const recent = await getRecentlyPlayed(1);
    return { playing: false, song: recent[0] ?? null, progressMs: 0 };
  });
}

export async function getRecentlyPlayed(limit = 8): Promise<Song[]> {
  return cached(`recent-${limit}`, 60_000, async () => {
    const data = await spotifyGet<{ items: { track: ApiTrack; played_at: string }[] }>(
      `/me/player/recently-played?limit=${limit}`,
    );
    return (data?.items ?? [])
      .filter((item) => item.track?.id)
      .map((item) => ({ ...toSong(item.track), playedAt: item.played_at }));
  });
}

interface ApiPlaylist {
  id: string;
  name: string;
  description: string | null;
  public: boolean | null;
  images?: SpotifyImage[] | null;
  external_urls?: { spotify?: string };
  owner?: { display_name?: string; id?: string };
  items?: { total: number };
  tracks?: { total: number };
}

async function allPages<T>(endpoint: string, maxPages = 10): Promise<T[]> {
  const items: T[] = [];
  let next: string | null = endpoint;
  for (let page = 0; next && page < maxPages; page += 1) {
    const data: { items: T[]; next: string | null } | null = await spotifyGet(next);
    if (!data) break;
    items.push(...data.items);
    next = data.next;
  }
  return items;
}

/** Playlists chosen for the Songs page, in display order. */
export const VISIBLE_PLAYLIST_IDS = [
  '0dEyJBb12FtMFstxQGpOvC', // Punjab di battery hai veere
  '6a3kAqVRNsJA1qj5cMB4jc', // 😌
  '5fXtm62MmYSvdUGJvp4hY1', // 🎧
  '2dkaBbiIOw67VViVUxGPVI', // rap👺
  '4hPZeKz7xpkqxhMGzlTNyL', // 👾🎧
  '079oV6tYIbCYINTSFJXEZu', // 🙏🏻📿
  '5BgTGQgg9zQwqSImJlx62R', // hindis
  '10cqhCIZNDjvf5XWkh5MjM', // Workout
  '5OeXOSNRWXQVjyHlfSFxEk', // Coldplay Concert '24💛🎤
  '2eTVii7ZL0snjRILhRH7Pg', // Gujjjuuus
  '7lU0Pp4funwBcPaaRhtaOF', // 🫠
  '4BSVe6ogPfuxwthBEEtAaA', // ^_^
  '33xTBrASn5wyPEknX7KcW8', // How I Met Your Mother Soundtrack
  '0Cg5sPwBx5tf2jO48htFwV', // jim and pam's wedding playlist
];

export async function getVisiblePlaylists(): Promise<Playlist[]> {
  const playlists = await getPublicPlaylists();
  const byId = new Map(playlists.map((playlist) => [playlist.id, playlist]));
  return VISIBLE_PLAYLIST_IDS.flatMap((id) => {
    const playlist = byId.get(id);
    return playlist ? [playlist] : [];
  });
}

export async function getPublicPlaylists(): Promise<Playlist[]> {
  return cached('playlists', 10 * 60_000, async () => {
    const playlists = await allPages<ApiPlaylist>('/me/playlists?limit=50');
    return playlists
      .filter((playlist) => playlist && playlist.public === true)
      .map((playlist) => ({
        id: playlist.id,
        name: playlist.name,
        description: (playlist.description ?? '').replace(/<[^>]+>/g, ''),
        image: pickImage(playlist.images ?? undefined, 300),
        tracks: playlist.items?.total ?? playlist.tracks?.total ?? 0,
        url: playlist.external_urls?.spotify ?? `https://open.spotify.com/playlist/${playlist.id}`,
        owner: playlist.owner?.display_name ?? '',
      }));
  });
}

export async function getTopTracks(limit = 6): Promise<Song[]> {
  return cached(`top-${limit}`, 60 * 60_000, async () => {
    const data = await spotifyGet<{ items: ApiTrack[] }>(
      `/me/top/tracks?time_range=short_term&limit=${limit}`,
    );
    return (data?.items ?? []).map(toSong);
  });
}

export async function getPlaylistTracks(playlistId: string): Promise<Song[]> {
  const items = await allPages<{ item?: ApiTrack | null; track?: ApiTrack | null; added_at?: string }>(
    `/playlists/${playlistId}/items?limit=50`,
  );
  return items.flatMap((entry) => {
    const track = entry.item ?? entry.track;
    if (!track?.id || track.type === 'episode') return [];
    return [{ ...toSong(track), addedAt: entry.added_at }];
  });
}

export async function getSavedTracks(): Promise<Song[]> {
  const items = await allPages<{ track: ApiTrack; added_at: string }>('/me/tracks?limit=50', 40);
  return items
    .filter((item) => item.track?.id)
    .map((item) => ({ ...toSong(item.track), addedAt: item.added_at }));
}

export async function getTopItems(type: 'tracks' | 'artists', range: string) {
  const data = await spotifyGet<{ items: (ApiTrack & { name: string })[] }>(
    `/me/top/${type}?time_range=${range}&limit=50`,
  );
  return data?.items ?? [];
}

export async function writeDataset(fileName: string, data: unknown) {
  const directory = path.join(process.cwd(), 'data', 'spotify');
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, fileName), JSON.stringify(data, null, 2));
}

export function isSpotifyConnected() {
  return readRefreshToken().then((token) => Boolean(token && hasSpotifyCredentials()));
}
