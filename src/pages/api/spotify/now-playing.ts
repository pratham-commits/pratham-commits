import type { APIRoute } from 'astro';
import { getNowPlaying, isSpotifyConnected } from '../../../lib/spotify';

export const prerender = false;

export const GET: APIRoute = async () => {
  if (!(await isSpotifyConnected())) {
    return Response.json({ connected: false, playing: false, song: null, progressMs: 0 });
  }
  try {
    const now = await getNowPlaying();
    return Response.json(
      { connected: true, ...now },
      { headers: { 'Cache-Control': 'public, max-age=10, s-maxage=10' } },
    );
  } catch {
    return Response.json({ connected: true, playing: false, song: null, progressMs: 0 }, { status: 200 });
  }
};
