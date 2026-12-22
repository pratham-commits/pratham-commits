import type { APIRoute } from 'astro';
import { exchangeCode } from '../../../lib/spotify';
import { spotifyRedirectUri } from './login';

export const prerender = false;

export const GET: APIRoute = async ({ url, cookies, redirect }) => {
  const error = url.searchParams.get('error');
  if (error) return new Response(`Spotify authorization was not completed: ${error}`, { status: 400 });

  const state = url.searchParams.get('state');
  const expected = cookies.get('spotify_auth_state')?.value;
  cookies.delete('spotify_auth_state', { path: '/' });
  if (!state || !expected || state !== expected) {
    return new Response('Spotify authorization state did not match. Start again from /api/spotify/login.', {
      status: 400,
    });
  }

  const code = url.searchParams.get('code');
  if (!code) return new Response('Spotify did not return an authorization code.', { status: 400 });

  try {
    await exchangeCode(code, spotifyRedirectUri(url));
  } catch {
    return new Response('Spotify could not exchange the authorization code.', { status: 502 });
  }

  return redirect('/songs', 302);
};
