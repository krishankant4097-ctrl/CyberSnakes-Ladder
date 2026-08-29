/**
 * CYBERRUN — Multiplayer Configuration
 * 
 * In local development, the game automatically defaults to ws://localhost:3000 (or wss:// if hosted on HTTPS).
 * For production deployment (e.g. Netlify/Vercel frontend with Render/Railway backend),
 * set window.CYBERRUN_WS_URL to your deployed WebSocket server endpoint.
 *
 * Example:
 * window.CYBERRUN_WS_URL = 'wss://cyberrun-multiplayer.onrender.com';
 */
window.CYBERRUN_WS_URL = window.CYBERRUN_WS_URL || null;
