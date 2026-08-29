/**
 * ============================================================
 * CYBERRUN — MULTIPLAYER SERVER
 * WebSocket + Express for real-time multiplayer
 * Server-authoritative game state
 * ============================================================
 */

'use strict';

const express = require('express');
const http = require('http');
const { WebSocketServer } = require('ws');
const path = require('path');

const PORT = process.env.PORT || 3000;
const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

function logServer(level, message, meta = {}) {
  const timestamp = new Date().toISOString();
  const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
  console.log(`[${timestamp}] [${level}] ${message}${metaStr}`);
}

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    rooms: rooms.size
  });
});

app.use(express.static(path.join(__dirname)));

/* ============================================================
   CONSTANTS
   ============================================================ */
const BOARD_SIZE = 10;
const TOTAL_CELLS = 100;
const MAX_PLAYERS = 4;
const MIN_PLAYERS_TO_START = 1;
const ROOM_CODE_LENGTH = 6;
const ROOM_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 min

/* ============================================================
   GOOD PRACTICES DATA (short phrases for ladder bodies)
   ============================================================ */
const GOOD_PRACTICES = [
  { eventKey: 'security_alert', displayName: 'Report Alerts', icon: '🔔', scoreChange: 10 },
  { eventKey: 'suspicious_email', displayName: 'Report Phishing', icon: '📩', scoreChange: 10 },
  { eventKey: 'encrypt_data', displayName: 'Encrypt Data', icon: '🔐', scoreChange: 10 },
  { eventKey: 'lock_screen', displayName: 'Lock Your PC', icon: '🔒', scoreChange: 10 },
  { eventKey: 'supplier_verify', displayName: 'Verify Sender', icon: '📞', scoreChange: 10 },
  { eventKey: 'authorized_update', displayName: 'Update Software', icon: '🖥️', scoreChange: 10 },
  { eventKey: 'check_before_send', displayName: 'Check Before Send', icon: '📎', scoreChange: 10 },
  { eventKey: 'mfa_deny', displayName: 'Deny Weird MFA', icon: '🚫', scoreChange: 10 },
  { eventKey: 'verify_urgent', displayName: 'Verify Urgent', icon: '✅', scoreChange: 10 },
  { eventKey: 'report_click', displayName: 'Report Click', icon: '🚩', scoreChange: 10 },
  { eventKey: 'share_authorized', displayName: 'Share Authorized Only', icon: '📤', scoreChange: 10 },
  { eventKey: 'printout_secure', displayName: 'Secure Printouts', icon: '🖨️', scoreChange: 10 },
  { eventKey: 'secure_area_entry', displayName: 'Secure Area Check', icon: '🚪', scoreChange: 10 },
  { eventKey: 'lost_device_report', displayName: 'Report Lost Device', icon: '📱', scoreChange: 10 },
  { eventKey: 'save_shared_drive', displayName: 'Use Shared Drive', icon: '💾', scoreChange: 10 },
  { eventKey: 'approved_ai_tool', displayName: 'Use Approved AI', icon: '🤖', scoreChange: 10 },
  { eventKey: 'approved_ai_tool2', displayName: 'Approved AI Only', icon: '🤖', scoreChange: 10 }
];

/* ============================================================
   BAD PRACTICES DATA (short phrases for snake bodies)
   ============================================================ */
const BAD_PRACTICES = [
  { eventKey: 'share_password', displayName: 'Share Passwords', icon: '🗝️', scoreChange: -10 },
  { eventKey: 'mfa_approve', displayName: 'Approve Weird MFA', icon: '🔓', scoreChange: -10 },
  { eventKey: 'supplier_no_verify', displayName: 'No Verification', icon: '🏦', scoreChange: -10 },
  { eventKey: 'file_personal_email', displayName: 'Email to Personal', icon: '📧', scoreChange: -10 },
  { eventKey: 'share_login_colleague', displayName: 'Share Credentials', icon: '🤝', scoreChange: -10 },
  { eventKey: 'public_wifi', displayName: 'Use Public Wi-Fi', icon: '📶', scoreChange: -10 },
  { eventKey: 'unknown_link_qr', displayName: 'Open Unknown Links', icon: '🔲', scoreChange: -10 },
  { eventKey: 'unknown_file_download', displayName: 'Download Unknown', icon: '📄', scoreChange: -10 },
  { eventKey: 'public_ai_upload', displayName: 'Upload to Public AI', icon: '🌐', scoreChange: -10 },
  { eventKey: 'usb_found', displayName: 'Use Found USB', icon: '💽', scoreChange: -10 },
  { eventKey: 'manager_login_request', displayName: 'Share Your Login', icon: '🧑‍💼', scoreChange: -10 },
  { eventKey: 'popup_install', displayName: 'Install Popup Tool', icon: '🚨', scoreChange: -10 },
  { eventKey: 'personal_device_connect', displayName: 'Connect Personal Device', icon: '📲', scoreChange: -10 },
  { eventKey: 'official_device_personal', displayName: 'Personal Use of Official', icon: '💻', scoreChange: -10 },
  { eventKey: 'unauthorized_sensitive_share', displayName: 'Share Unauthorized', icon: '🚫', scoreChange: -10 },
  { eventKey: 'unapproved_software', displayName: 'Install Unapproved', icon: '⚠️', scoreChange: -10 }
];

/* ============================================================
   PLAYER TOKEN COLORS
   ============================================================ */
const PLAYER_COLORS = [
  { name: 'BLUE',   color: '#00aadd', glow: 'rgba(0,170,221,0.6)',  emoji: '🔵' },
  { name: 'RED',    color: '#ff4466', glow: 'rgba(255,68,102,0.6)', emoji: '🔴' },
  { name: 'GREEN',  color: '#00ff88', glow: 'rgba(0,255,136,0.6)',  emoji: '🟢' },
  { name: 'YELLOW', color: '#ffcc00', glow: 'rgba(255,204,0,0.6)',  emoji: '🟡' }
];

/* ============================================================
   GAME STATES
   ============================================================ */
const GAME_STATES = {
  LOBBY: 'LOBBY',
  STARTING: 'STARTING',
  PLAYING: 'PLAYING',
  VICTORY: 'VICTORY',
  ENDED: 'ENDED'
};

/* ============================================================
   ROOM STORAGE
   ============================================================ */
const rooms = new Map();

/* ============================================================
   RANDOM BOARD GENERATION (100-cell, 10-12 ladders + 10-12 snakes, mixed vertical/diagonal)
   ============================================================ */
function generateRandomBoard() {
  const usedCells = new Set([1, TOTAL_CELLS]);
  const events = [];

  function pickRandom(arr, count) {
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }

  function cellToRowCol(cell) {
    const row = Math.floor((cell - 1) / BOARD_SIZE);
    const col = (row % 2 === 0) ? ((cell - 1) % BOARD_SIZE) : (BOARD_SIZE - 1 - ((cell - 1) % BOARD_SIZE));
    return { row, col };
  }

  function rowColToCell(row, col) {
    if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) return null;
    const idx = row * BOARD_SIZE + col;
    return idx + 1;
  }

  function findEndCell(start, direction, used) {
    const sc = cellToRowCol(start);
    const useLong = Math.random() < 0.12;
    const maxD = useLong ? 10 : 5;
    const candidates = [];
    for (let d = 2; d <= maxD; d++) {
      for (let dc = -d; dc <= d; dc++) {
        if (dc === 0 && d > 1) continue;
        const tr = sc.row + (direction === 'up' ? d : -d);
        const tc = sc.col + dc;
        const end = rowColToCell(tr, tc);
        if (end !== null && end >= 2 && end < TOTAL_CELLS && !used.has(end)) {
          const dist = Math.abs(end - start);
          if (dist >= 2 && dist <= maxD) {
            candidates.push(end);
          }
        }
      }
    }
    if (candidates.length === 0) return null;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function placeLadder(practice) {
    for (let attempt = 0; attempt < 500; attempt++) {
      const start = 2 + Math.floor(Math.random() * (TOTAL_CELLS - 12));
      if (usedCells.has(start)) continue;
      const end = findEndCell(start, 'up', usedCells);
      if (end === null || end <= start) continue;
      usedCells.add(start);
      usedCells.add(end);
      events.push({
        eventKey: practice.eventKey,
        displayName: practice.displayName,
        icon: practice.icon,
        eventType: 'GOOD_LADDER',
        startCell: start,
        destCell: end,
        scoreChange: practice.scoreChange
      });
      return true;
    }
    return false;
  }

  function placeSnake(practice) {
    for (let attempt = 0; attempt < 500; attempt++) {
      const start = 7 + Math.floor(Math.random() * (TOTAL_CELLS - 17));
      if (usedCells.has(start)) continue;
      const end = findEndCell(start, 'down', usedCells);
      if (end === null || end >= start) continue;
      usedCells.add(start);
      usedCells.add(end);
      events.push({
        eventKey: practice.eventKey,
        displayName: practice.displayName,
        icon: practice.icon,
        eventType: 'BAD_SNAKE',
        startCell: start,
        destCell: end,
        scoreChange: practice.scoreChange
      });
      return true;
    }
    return false;
  }

  const ladderCount = 10 + Math.floor(Math.random() * 3);
  pickRandom(GOOD_PRACTICES, ladderCount).forEach(p => placeLadder(p));

  const snakeCount = 10 + Math.floor(Math.random() * 3);
  pickRandom(BAD_PRACTICES, snakeCount).forEach(p => placeSnake(p));

  return {
    events: events,
    seed: Date.now().toString(36) + Math.random().toString(36).substr(2, 4)
  };
}

/* ============================================================
   VALIDATE BOARD
   ============================================================ */
function validateBoard(events) {
  const errors = [];
  const ladders = events.filter(e => e.eventType === 'GOOD_LADDER');
  const snakes = events.filter(e => e.eventType === 'BAD_SNAKE');

  if (ladders.length < 10 || ladders.length > 12) errors.push(`Expected 10-12 ladders, got ${ladders.length}`);
  if (snakes.length < 10 || snakes.length > 12) errors.push(`Expected 10-12 snakes, got ${snakes.length}`);

  const starts = new Set();
  events.forEach(e => {
    if (starts.has(e.startCell)) errors.push(`Duplicate start cell: ${e.startCell}`);
    starts.add(e.startCell);
    if (e.startCell < 1 || e.startCell > 100) errors.push(`Start out of range: ${e.startCell}`);
    if (e.destCell < 1 || e.destCell > 100) errors.push(`Dest out of range: ${e.destCell}`);
  });

  ladders.forEach(e => {
    if (e.destCell <= e.startCell) errors.push(`Ladder not forward: ${e.eventKey}`);
    if (e.startCell === TOTAL_CELLS) errors.push(`Ladder starts at 100: ${e.eventKey}`);
  });

  snakes.forEach(e => {
    if (e.destCell >= e.startCell) errors.push(`Snake not backward: ${e.eventKey}`);
    if (e.startCell === 1) errors.push(`Snake starts at 1: ${e.eventKey}`);
  });

  return errors;
}

/* ============================================================
   ROOM MANAGEMENT
   ============================================================ */
function generateRoomCode() {
  let code;
  do {
    code = '';
    for (let i = 0; i < ROOM_CODE_LENGTH; i++) {
      code += ROOM_CODE_CHARS[Math.floor(Math.random() * ROOM_CODE_CHARS.length)];
    }
  } while (rooms.has(code));
  return code;
}

function createRoom(hostWs, hostName) {
  const roomCode = generateRoomCode();
  const board = generateRandomBoard();
  const validationErrors = validateBoard(board.events);

  const room = {
    code: roomCode,
    hostId: null,
    gameState: GAME_STATES.LOBBY,
    board: board,
    players: [],
    currentTurn: 0,
    turnOrder: [],
    diceResult: null,
    lastActivity: Date.now(),
    collectedEvents: new Set(),
    createdAt: Date.now()
  };

  const player = addPlayerToRoom(room, hostWs, hostName, 0);
  room.hostId = player.id;
  rooms.set(roomCode, room);

  return room;
}

function addPlayerToRoom(room, ws, name, slotIndex) {
  const player = {
    id: generatePlayerId(),
    ws: ws,
    name: sanitizeName(name),
    slot: slotIndex,
    color: PLAYER_COLORS[slotIndex],
    position: 1,
    score: 100,
    goodCount: 0,
    badCount: 0,
    laddersCount: 0,
    snakesCount: 0,
    totalMoves: 0,
    cellsMoved: 0,
    isReady: true,
    isConnected: true,
    lastActivity: Date.now()
  };

  ws.playerId = player.id;
  ws.roomCode = room.code;
  room.players.push(player);

  return player;
}

function generatePlayerId() {
  return 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 6);
}

function sanitizeName(name) {
  if (typeof name !== 'string') return 'PLAYER';
  let cleaned = name.trim().replace(/[<>&"'/]/g, '').substring(0, 16);
  if (cleaned.length < 2) cleaned = 'PLAYER';
  return cleaned.toUpperCase();
}

function removePlayerFromRoom(room, playerId) {
  const idx = room.players.findIndex(p => p.id === playerId);
  if (idx === -1) return null;

  const player = room.players[idx];
  player.isConnected = false;
  player.ws = null;
  room.players = room.players.filter(p => p.id !== playerId);

  // Transfer host if needed
  if (room.hostId === playerId && room.players.length > 0) {
    room.hostId = room.players[0].id;
  }

  return player;
}

function getPlayer(room, playerId) {
  return room.players.find(p => p.id === playerId);
}

function getActivePlayers(room) {
  return room.players.filter(p => p.isConnected);
}

/* ============================================================
   MESSAGE SENDING
   ============================================================ */
function sendTo(ws, type, data) {
  if (ws && ws.readyState === 1) {
    ws.send(JSON.stringify({ type, ...data }));
  }
}

function broadcastToRoom(room, type, data, excludeId) {
  room.players.forEach(p => {
    if (p.isConnected && p.id !== excludeId) {
      sendTo(p.ws, type, data);
    }
  });
}

function broadcastToAll(room, type, data) {
  room.players.forEach(p => {
    if (p.isConnected) {
      sendTo(p.ws, type, data);
    }
  });
}

/* ============================================================
   GAME STATE SERIALIZATION
   ============================================================ */
function getRoomState(room) {
  const currentTurnPlayer = room.players[room.currentTurn];
  return {
    code: room.code,
    gameState: room.gameState,
    hostId: room.hostId,
    currentTurn: room.currentTurn,
    currentPlayer: currentTurnPlayer ? {
      id: currentTurnPlayer.id,
      name: currentTurnPlayer.name,
      slot: currentTurnPlayer.slot
    } : null,
    board: room.board,
    players: room.players.map(p => ({
      id: p.id,
      name: p.name,
      slot: p.slot,
      color: p.color,
      position: p.position,
      score: p.score,
      goodCount: p.goodCount,
      badCount: p.badCount,
      laddersCount: p.laddersCount,
      snakesCount: p.snakesCount,
      totalMoves: p.totalMoves,
      cellsMoved: p.cellsMoved,
      isReady: p.isReady,
      isConnected: p.isConnected
    })),
    collectedEvents: Array.from(room.collectedEvents)
  };
}

function getPlayerState(room, playerId) {
  const state = getRoomState(room);
  state.yourId = playerId;
  state.isYourTurn = room.players[room.currentTurn]?.id === playerId;
  return state;
}

/* ============================================================
   TURN MANAGEMENT
   ============================================================ */
function advanceTurn(room) {
  const activePlayers = getActivePlayers(room);
  if (activePlayers.length === 0) return;

  let nextIdx = (room.currentTurn + 1) % room.players.length;

  // Find next connected player
  let attempts = 0;
  while (attempts < room.players.length) {
    if (room.players[nextIdx] && room.players[nextIdx].isConnected) {
      room.currentTurn = nextIdx;
      return;
    }
    nextIdx = (nextIdx + 1) % room.players.length;
    attempts++;
  }
}

/* ============================================================
   DICE ROLL (SERVER-AUTHORITATIVE)
   ============================================================ */
function rollDice(room) {
  return Math.floor(Math.random() * 6) + 1;
}

/* ============================================================
   CHECK WIN
   ============================================================ */
function checkWin(player) {
  return player.position >= TOTAL_CELLS;
}

/* ============================================================
   PROCESS EVENT ON CELL
   ============================================================ */
function processEventOnCell(room, player, cellNum) {
  const ev = room.board.events.find(e => e.startCell === cellNum);
  if (!ev || room.collectedEvents.has(ev.eventKey)) return null;

  room.collectedEvents.add(ev.eventKey);

  if (ev.eventType === 'GOOD_LADDER') {
    player.score = Math.max(0, player.score + ev.scoreChange);
    player.goodCount++;
    player.laddersCount++;
  } else {
    player.score = Math.max(0, player.score + ev.scoreChange);
    player.badCount++;
    player.snakesCount++;
  }

  return ev;
}

/* ============================================================
   MOVE PLAYER (SERVER-SIDE)
   ============================================================ */
function movePlayerOnServer(room, player, steps) {
  const startPos = player.position;
  let targetCell = player.position + steps;

  if (targetCell > TOTAL_CELLS) {
    targetCell = player.position; // overshoot: stay
  }

  player.position = targetCell;
  player.totalMoves++;
  player.cellsMoved += Math.abs(targetCell - startPos);

  // Check for event
  const event = processEventOnCell(room, player, targetCell);

  // If event exists, apply transport
  let transport = null;
  if (event) {
    player.position = event.destCell;
    player.cellsMoved += Math.abs(event.destCell - targetCell);
    transport = { event, from: targetCell, to: event.destCell };
  }

  const won = checkWin(player);

  return {
    from: startPos,
    to: player.position,
    dice: steps,
    event: event,
    transport: transport,
    won: won,
    player: {
      id: player.id,
      position: player.position,
      score: player.score,
      goodCount: player.goodCount,
      badCount: player.badCount,
      laddersCount: player.laddersCount,
      snakesCount: player.snakesCount,
      totalMoves: player.totalMoves,
      cellsMoved: player.cellsMoved
    }
  };
}

/* ============================================================
   WebSocket CONNECTION HANDLER
   ============================================================ */
wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.playerId = null;
  ws.roomCode = null;

  logServer('INFO', 'WebSocket client connected');

  ws.on('pong', () => { ws.isAlive = true; });

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch (e) {
      logServer('WARN', 'Invalid JSON message received from client');
      return sendTo(ws, 'ERROR', { message: 'Invalid message format' });
    }

    const { type } = msg;

    switch (type) {

      /* ── CREATE ROOM ────────────────────────────────────── */
      case 'CREATE_ROOM': {
        const name = sanitizeName(msg.name || 'PLAYER');
        const room = createRoom(ws, name);
        logServer('INFO', 'Room created', { roomCode: room.code, hostId: ws.playerId, hostName: name });
        sendTo(ws, 'ROOM_CREATED', {
          roomCode: room.code,
          playerId: ws.playerId,
          state: getPlayerState(room, ws.playerId)
        });
        break;
      }

      /* ── RECONNECT ROOM ────────────────────────────────── */
      case 'RECONNECT_ROOM': {
        const code = (msg.roomCode || '').toUpperCase().trim();
        const playerId = msg.playerId;
        const room = rooms.get(code);

        if (!room) {
          logServer('WARN', 'Reconnect failed: room not found', { roomCode: code, playerId });
          return sendTo(ws, 'ERROR', { message: 'ROOM NOT FOUND' });
        }

        const player = room.players.find(p => p.id === playerId);
        if (!player) {
          logServer('WARN', 'Reconnect failed: player session not found', { roomCode: code, playerId });
          return sendTo(ws, 'ERROR', { message: 'PLAYER SESSION NOT FOUND' });
        }

        player.ws = ws;
        player.isConnected = true;
        player.lastActivity = Date.now();
        ws.playerId = player.id;
        ws.roomCode = room.code;

        if (player.disconnectTimer) {
          clearTimeout(player.disconnectTimer);
          player.disconnectTimer = null;
        }

        logServer('INFO', 'Player reconnected', { roomCode: room.code, playerId: player.id, name: player.name });

        sendTo(ws, 'ROOM_RECONNECTED', {
          roomCode: room.code,
          playerId: player.id,
          state: getPlayerState(room, player.id)
        });

        broadcastToAll(room, 'PLAYER_RECONNECTED', {
          player: {
            id: player.id,
            name: player.name,
            slot: player.slot,
            color: player.color,
            position: player.position,
            score: player.score,
            isConnected: true
          },
          state: getRoomState(room)
        }, player.id);

        break;
      }

      /* ── JOIN ROOM ─────────────────────────────────────── */
      case 'JOIN_ROOM': {
        const code = (msg.roomCode || '').toUpperCase().trim();
        const name = sanitizeName(msg.name || 'PLAYER');
        const room = rooms.get(code);

        if (!room) {
          logServer('WARN', 'Join failed: room not found', { roomCode: code });
          return sendTo(ws, 'ERROR', { message: 'ROOM NOT FOUND' });
        }

        // If client provided playerId and it's already in room, perform reconnect instead of duplicating player
        if (msg.playerId) {
          const existingPlayer = room.players.find(p => p.id === msg.playerId);
          if (existingPlayer) {
            existingPlayer.ws = ws;
            existingPlayer.isConnected = true;
            existingPlayer.lastActivity = Date.now();
            ws.playerId = existingPlayer.id;
            ws.roomCode = room.code;
            if (existingPlayer.disconnectTimer) {
              clearTimeout(existingPlayer.disconnectTimer);
              existingPlayer.disconnectTimer = null;
            }
            logServer('INFO', 'Player reconnected via JOIN_ROOM', { roomCode: room.code, playerId: existingPlayer.id });

            sendTo(ws, 'ROOM_RECONNECTED', {
              roomCode: room.code,
              playerId: existingPlayer.id,
              state: getPlayerState(room, existingPlayer.id)
            });

            broadcastToAll(room, 'PLAYER_RECONNECTED', {
              player: {
                id: existingPlayer.id,
                name: existingPlayer.name,
                slot: existingPlayer.slot,
                color: existingPlayer.color,
                position: existingPlayer.position,
                score: existingPlayer.score,
                isConnected: true
              },
              state: getRoomState(room)
            }, existingPlayer.id);

            return;
          }
        }

        if (room.gameState !== GAME_STATES.LOBBY) {
          logServer('WARN', 'Join failed: game already in progress', { roomCode: code });
          return sendTo(ws, 'ERROR', { message: 'GAME ALREADY IN PROGRESS' });
        }
        if (room.players.length >= MAX_PLAYERS) {
          logServer('WARN', 'Join failed: room full', { roomCode: code });
          return sendTo(ws, 'ERROR', { message: 'ROOM FULL — Maximum 4 players allowed' });
        }

        const slotIndex = room.players.length;
        const player = addPlayerToRoom(room, ws, name, slotIndex);

        logServer('INFO', 'Player joined room', { roomCode: room.code, playerId: player.id, name: player.name });

        sendTo(ws, 'ROOM_JOINED', {
          roomCode: room.code,
          playerId: player.id,
          state: getPlayerState(room, player.id)
        });

        // Notify all players
        broadcastToAll(room, 'PLAYER_JOINED', {
          player: {
            id: player.id,
            name: player.name,
            slot: player.slot,
            color: player.color,
            position: 1,
            score: 100,
            isConnected: true
          },
          state: getRoomState(room)
        }, player.id);

        break;
      }

      /* ── START GAME (HOST ONLY) ────────────────────────── */
      case 'START_GAME': {
        const room = rooms.get(ws.roomCode);
        if (!room) return sendTo(ws, 'ERROR', { message: 'No room' });
        if (room.hostId !== ws.playerId) {
          logServer('WARN', 'Start game failed: non-host attempt', { roomCode: room.code, playerId: ws.playerId });
          return sendTo(ws, 'ERROR', { message: 'Only the host can start the game' });
        }
        if (room.players.length < MIN_PLAYERS_TO_START) {
          logServer('WARN', 'Start game failed: not enough players', { roomCode: room.code, count: room.players.length });
          return sendTo(ws, 'ERROR', { message: 'Need at least ' + MIN_PLAYERS_TO_START + ' player(s)' });
        }

        room.gameState = GAME_STATES.PLAYING;
        room.currentTurn = 0;
        room.turnOrder = room.players.map(p => p.id);

        logServer('INFO', 'Game started', { roomCode: room.code, playerCount: room.players.length });

        broadcastToAll(room, 'GAME_STARTED', {
          state: getRoomState(room)
        });
        break;
      }

      /* ── ROLL DICE ─────────────────────────────────────── */
      case 'ROLL_DICE': {
        const room = rooms.get(ws.roomCode);
        if (!room) return sendTo(ws, 'ERROR', { message: 'No room' });
        if (room.gameState !== GAME_STATES.PLAYING) {
          return sendTo(ws, 'ERROR', { message: 'Game not in progress' });
        }

        const currentPlayer = room.players[room.currentTurn];
        if (!currentPlayer || currentPlayer.id !== ws.playerId) {
          logServer('WARN', 'Roll dice rejected: not player turn', { roomCode: room.code, playerId: ws.playerId });
          return sendTo(ws, 'ERROR', { message: 'Not your turn' });
        }

        const diceResult = rollDice(room);
        const result = movePlayerOnServer(room, currentPlayer, diceResult);

        logServer('INFO', 'Dice rolled', { roomCode: room.code, playerId: currentPlayer.id, dice: diceResult, newPos: result.to });

        // Broadcast dice result
        broadcastToAll(room, 'DICE_ROLLED', {
          playerId: currentPlayer.id,
          dice: diceResult,
          result: result
        });

        // If won, end game
        if (result.won) {
          room.gameState = GAME_STATES.VICTORY;
          logServer('INFO', 'Game won', { roomCode: room.code, winnerId: currentPlayer.id });
          broadcastToAll(room, 'GAME_WON', {
            winner: {
              id: currentPlayer.id,
              name: currentPlayer.name,
              slot: currentPlayer.slot,
              color: currentPlayer.color
            },
            state: getRoomState(room)
          });
          return;
        }

        break;
      }

      /* ── NEXT TURN ─────────────────────────────────────── */
      case 'NEXT_TURN': {
        const room = rooms.get(ws.roomCode);
        if (!room) return sendTo(ws, 'ERROR', { message: 'No room' });
        if (room.gameState !== GAME_STATES.PLAYING) return;

        const currentPlayer = room.players[room.currentTurn];
        if (!currentPlayer || currentPlayer.id !== ws.playerId) return;

        advanceTurn(room);

        logServer('INFO', 'Turn changed', { roomCode: room.code, newTurn: room.currentTurn });

        broadcastToAll(room, 'TURN_CHANGED', {
          currentTurn: room.currentTurn,
          currentPlayer: {
            id: room.players[room.currentTurn]?.id,
            name: room.players[room.currentTurn]?.name,
            slot: room.players[room.currentTurn]?.slot
          },
          state: getRoomState(room)
        });
        break;
      }

      /* ── LEAVE ROOM ────────────────────────────────────── */
      case 'LEAVE_ROOM': {
        const room = rooms.get(ws.roomCode);
        if (!room) return;

        logServer('INFO', 'Player explicitly left room', { roomCode: room.code, playerId: ws.playerId });

        const removed = removePlayerFromRoom(room, ws.playerId);
        if (removed) {
          broadcastToAll(room, 'PLAYER_LEFT', {
            playerId: removed.id,
            playerName: removed.name,
            state: getRoomState(room)
          });
        }

        // Clean up empty rooms
        if (room.players.length === 0) {
          rooms.delete(room.code);
          logServer('INFO', 'Room deleted (empty)', { roomCode: room.code });
        }

        ws.roomCode = null;
        ws.playerId = null;
        sendTo(ws, 'LEFT_ROOM', {});
        break;
      }

      /* ── PLAY AGAIN ────────────────────────────────────── */
      case 'PLAY_AGAIN': {
        const room = rooms.get(ws.roomCode);
        if (!room) return sendTo(ws, 'ERROR', { message: 'No room' });
        if (room.hostId !== ws.playerId) {
          return sendTo(ws, 'ERROR', { message: 'Only host can restart' });
        }

        logServer('INFO', 'Host requested PLAY_AGAIN', { roomCode: room.code });

        // Generate new board
        room.board = generateRandomBoard();
        room.gameState = GAME_STATES.LOBBY;
        room.currentTurn = 0;
        room.collectedEvents = new Set();

        // Reset all players
        room.players.forEach(p => {
          p.position = 1;
          p.score = 100;
          p.goodCount = 0;
          p.badCount = 0;
          p.laddersCount = 0;
          p.snakesCount = 0;
          p.totalMoves = 0;
          p.cellsMoved = 0;
        });

        broadcastToAll(room, 'NEW_GAME', {
          state: getRoomState(room)
        });
        break;
      }

      default:
        logServer('WARN', 'Unknown message type', { type });
        sendTo(ws, 'ERROR', { message: 'Unknown message type: ' + type });
    }
  });

  ws.on('close', () => {
    logServer('INFO', 'WebSocket connection closed', { playerId: ws.playerId, roomCode: ws.roomCode });

    const room = rooms.get(ws.roomCode);
    if (room && ws.playerId) {
      const player = room.players.find(p => p.id === ws.playerId);
      if (player) {
        player.isConnected = false;
        player.ws = null;
        logServer('INFO', 'Player marked disconnected', { roomCode: room.code, playerId: player.id });

        broadcastToAll(room, 'PLAYER_DISCONNECTED', {
          playerId: player.id,
          playerName: player.name,
          state: getRoomState(room)
        });

        // If game is playing and it was their turn, advance
        if (room.gameState === GAME_STATES.PLAYING) {
          const currentPlayer = room.players[room.currentTurn];
          if (currentPlayer && currentPlayer.id === player.id) {
            advanceTurn(room);
            broadcastToAll(room, 'TURN_CHANGED', {
              currentTurn: room.currentTurn,
              currentPlayer: room.players[room.currentTurn] ? {
                id: room.players[room.currentTurn].id,
                name: room.players[room.currentTurn].name,
                slot: room.players[room.currentTurn].slot
              } : null,
              state: getRoomState(room)
            });
          }
        }

        // Set a grace timer to clean up player if they don't reconnect within 60s
        player.disconnectTimer = setTimeout(() => {
          if (!player.isConnected && rooms.has(room.code)) {
            logServer('INFO', 'Player disconnect grace period expired', { roomCode: room.code, playerId: player.id });
            removePlayerFromRoom(room, player.id);
            broadcastToAll(room, 'PLAYER_LEFT', {
              playerId: player.id,
              playerName: player.name,
              state: getRoomState(room)
            });
            if (room.players.length === 0) {
              rooms.delete(room.code);
              logServer('INFO', 'Room deleted (empty)', { roomCode: room.code });
            }
          }
        }, 60000);
      }
    }
  });
});

/* ============================================================
   HEARTBEAT — Detect dead connections
   ============================================================ */
const heartbeatInterval = setInterval(() => {
  wss.clients.forEach(ws => {
    if (!ws.isAlive) return ws.terminate();
    ws.isAlive = false;
    ws.ping();
  });
}, 30000);

/* ============================================================
   CLEANUP IDLE ROOMS
   ============================================================ */
setInterval(() => {
  const now = Date.now();
  rooms.forEach((room, code) => {
    if (now - room.lastActivity > SESSION_TIMEOUT && room.players.length === 0) {
      rooms.delete(code);
    }
  });
}, 60000);

wss.on('close', () => clearInterval(heartbeatInterval));

/* ============================================================
   START SERVER
   ============================================================ */
server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  ╔═══════════════════════════════════════════╗`);
  console.log(`  ║  CYBERRUN MULTIPLAYER SERVER              ║`);
  console.log(`  ║  http://0.0.0.0:${PORT}                     ║`);
  console.log(`  ╚═══════════════════════════════════════════╝\n`);
});
