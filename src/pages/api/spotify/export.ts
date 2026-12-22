import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import {
  getPlaylistTracks,
  getPublicPlaylists,
  getRecentlyPlayed,
  getSavedTracks,
  getTopItems,
  isSpotifyConnected,
  spotifyGet,
  toSong,
  writeDataset,
  type Song,
} from '../../../lib/spotify';

export const prerender = false;

interface HistoryEntry {
  trackId: string;
  playedAt: string;
}

export const GET: APIRoute = async () => {
  if (!import.meta.env.DEV) return new Response('Not found', { status: 404 });
  if (!(await isSpotifyConnected())) {
    return new Response('Connect Spotify first at /api/spotify/login.', { status: 401 });
  }

  const exportedAt = new Date().toISOString();
  const playlists = await getPublicPlaylists();
  const membership: { playlistId: string; trackId: string; addedAt?: string }[] = [];
  const tracks = new Map<string, Song>();
  const remember = (song: Song) => {
    const { playedAt: _playedAt, addedAt: _addedAt, ...track } = song;
    if (!tracks.has(track.id)) tracks.set(track.id, track);
  };

  const playlistRecords = [];
  for (const playlist of playlists) {
    let songs: Song[] = [];
    try {
      songs = await getPlaylistTracks(playlist.id);
    } catch {
      songs = [];
    }
    songs.forEach(remember);
    songs.forEach((song) =>
      membership.push({ playlistId: playlist.id, trackId: song.id, addedAt: song.addedAt }),
    );
    playlistRecords.push({ ...playlist, trackIds: songs.map((song) => song.id) });
  }

  const liked = await getSavedTracks();
  liked.forEach(remember);

  const top: Record<string, unknown> = {};
  for (const range of ['short_term', 'medium_term', 'long_term']) {
    const topTracks = await getTopItems('tracks', range);
    topTracks.forEach((track) => {
      if (track.id && track.album) remember(toSong(track));
    });
    const topArtists = await getTopItems('artists', range);
    top[range] = {
      trackIds: topTracks.map((track) => track.id),
      artists: topArtists.map((artist) => ({
        id: artist.id,
        name: artist.name,
        genres: (artist as { genres?: string[] }).genres ?? [],
      })),
    };
  }

  const recent = await getRecentlyPlayed(50);
  recent.forEach(remember);

  const historyPath = path.join(process.cwd(), 'data', 'spotify', 'listening-history.json');
  let history: HistoryEntry[] = [];
  try {
    history = JSON.parse(await readFile(historyPath, 'utf8')) as HistoryEntry[];
  } catch {
    history = [];
  }
  const seen = new Set(history.map((entry) => `${entry.trackId}:${entry.playedAt}`));
  for (const song of recent) {
    if (!song.playedAt) continue;
    const key = `${song.id}:${song.playedAt}`;
    if (seen.has(key)) continue;
    seen.add(key);
    history.push({ trackId: song.id, playedAt: song.playedAt });
  }
  history.sort((a, b) => a.playedAt.localeCompare(b.playedAt));

  const artistIds = [...new Set([...tracks.values()].flatMap((track) => track.artistIds))];
  const artists = new Map<string, { id: string; name: string; genres: string[] }>();
  for (const track of tracks.values()) {
    track.artistIds.forEach((id, index) => {
      if (!artists.has(id)) artists.set(id, { id, name: track.artists[index] ?? '', genres: [] });
    });
  }

  const me = await spotifyGet<{ id: string; display_name: string | null }>('/me');

  await writeDataset('profile.json', {
    exportedAt,
    spotifyUserId: me?.id ?? null,
    displayName: me?.display_name ?? null,
  });
  await writeDataset('tracks.json', [...tracks.values()]);
  await writeDataset('artists.json', [...artists.values()].filter((artist) => artistIds.includes(artist.id)));
  await writeDataset('playlists.json', playlistRecords);
  await writeDataset('playlist-tracks.json', membership);
  await writeDataset(
    'liked-songs.json',
    liked.map((song) => ({ trackId: song.id, addedAt: song.addedAt })),
  );
  await writeDataset('top.json', top);
  await writeDataset('listening-history.json', history);

  return Response.json({
    exportedAt,
    tracks: tracks.size,
    artists: artists.size,
    publicPlaylists: playlistRecords.length,
    playlistEntries: membership.length,
    likedSongs: liked.length,
    listeningHistory: history.length,
    directory: 'data/spotify',
  });
};
