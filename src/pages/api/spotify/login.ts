import type { APIRoute } from 'astro';
import { SPOTIFY_SCOPES } from '../../../lib/spotify';

export const prerender = false;

export function spotifyRedirectUri(url: URL) {
  if (url.hostname === 'prathamshah.in' || url.hostname === 'www.prathamshah.in') {
    return 'https://prathamshah.in/api/spotify/callback';
  }
  return 'http://127.0.0.1:4322/api/spotify/callback';
}

export const GET: APIRoute = ({ url, cookies, redirect }) => {
  // Spotify sends the callback to 127.0.0.1, so the state cookie must be set on that host.
  if (import.meta.env.DEV && url.hostname === 'localhost') {
    return redirect(`http://127.0.0.1:${url.port || '4322'}/api/spotify/login`, 302);
  }

  const clientId = import.meta.env.SPOTIFY_CLIENT_ID ?? process.env.SPOTIFY_CLIENT_ID;
  if (!clientId) {
    return new Response('Spotify client ID is missing.', { status: 500 });
  }

  const state = crypto.randomUUID();
  cookies.set('spotify_auth_state', state, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: url.protocol === 'https:',
    maxAge: 600,
  });

  const authorize = new URL('https://accounts.spotify.com/authorize');
  authorize.searchParams.set('response_type', 'code');
  authorize.searchParams.set('client_id', clientId);
  authorize.searchParams.set('scope', SPOTIFY_SCOPES);
  authorize.searchParams.set('redirect_uri', spotifyRedirectUri(url));
  authorize.searchParams.set('state', state);
  return redirect(authorize.toString(), 302);
};
