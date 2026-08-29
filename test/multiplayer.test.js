/**
 * CYBERRUN Multiplayer Automated Integration Test Suite
 *
 * Tests:
 * 1. Health endpoint (GET /health)
 * 2. Server start & WebSocket connection
 * 3. CREATE_ROOM returns ROOM_CREATED and 6-char room code
 * 4. JOIN_ROOM successfully joins room (Client B)
 * 5. Invalid room code returns ROOM NOT FOUND error
 * 6. Non-host START_GAME attempt is rejected
 * 7. Host START_GAME succeeds & broadcasts GAME_STARTED
 * 8. Out-of-turn roll is rejected
 * 9. Current turn roll (ROLL_DICE) succeeds & broadcasts DICE_ROLLED
 * 10. RECONNECT_ROOM restores session without creating duplicate player
 * 11. LEAVE_ROOM removes player cleanly
 */

'use strict';

const http = require('http');
const WebSocket = require('ws');
const { spawn } = require('child_process');
const path = require('path');

const PORT = 3099;
const SERVER_URL = `http://localhost:${PORT}`;
const WS_URL = `ws://localhost:${PORT}`;

let serverProcess = null;

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function httpGet(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(data) }));
    }).on('error', reject);
  });
}

function createWsClient() {
  const ws = new WebSocket(WS_URL);
  const queue = [];
  const listeners = [];

  ws.on('message', (raw) => {
    const msg = JSON.parse(raw);
    if (listeners.length > 0) {
      const listener = listeners.shift();
      listener(msg);
    } else {
      queue.push(msg);
    }
  });

  function waitForMessage(filterType, timeoutMs = 5000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(`Timeout waiting for message type: ${filterType}`));
      }, timeoutMs);

      // Check queued
      const idx = queue.findIndex(m => !filterType || m.type === filterType);
      if (idx !== -1) {
        clearTimeout(timer);
        return resolve(queue.splice(idx, 1)[0]);
      }

      // Add listener
      function onMsg(msg) {
        if (!filterType || msg.type === filterType) {
          clearTimeout(timer);
          resolve(msg);
        } else {
          // Keep listening
          listeners.push(onMsg);
        }
      }
      listeners.push(onMsg);
    });
  }

  function send(type, data) {
    ws.send(JSON.stringify({ type, ...data }));
  }

  function close() {
    ws.close();
  }

  return { ws, send, waitForMessage, close };
}

async function runTests() {
  console.log('=== STARTING CYBERRUN MULTIPLAYER INTEGRATION TESTS ===\n');
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(` ✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(` ❌ FAIL: ${message}`);
      failed++;
    }
  }

  // 1. Start test server on PORT 3099
  console.log('[Test 1] Starting test server instance on port ' + PORT);
  serverProcess = spawn('node', ['server.js'], {
    cwd: path.join(__dirname, '..'),
    env: { ...process.env, PORT: PORT }
  });

  await delay(1500);

  // 2. Health Endpoint Check
  try {
    const health = await httpGet(`${SERVER_URL}/health`);
    assert(health.status === 200 && health.data.status === 'ok', 'GET /health returns 200 OK');
  } catch (err) {
    assert(false, 'GET /health failed: ' + err.message);
  }

  let roomCode = null;
  let hostPlayerId = null;
  let clientAPlayerId = null;
  let clientBPlayerId = null;
  let clientA = null;
  let clientB = null;
  let clientC = null;

  // 3. CREATE_ROOM
  try {
    clientA = createWsClient();
    await delay(300);
    clientA.send('CREATE_ROOM', { name: 'HOST_ALICE' });
    const res = await clientA.waitForMessage('ROOM_CREATED');
    assert(res.roomCode && res.roomCode.length === 6, 'CREATE_ROOM returns 6-character room code: ' + res.roomCode);
    assert(res.state.players.length === 1, 'Room state contains 1 host player');
    roomCode = res.roomCode;
    hostPlayerId = res.playerId;
    clientAPlayerId = res.playerId;
  } catch (err) {
    assert(false, 'CREATE_ROOM failed: ' + err.message);
  }

  // 4. JOIN_ROOM (Valid Code)
  try {
    clientB = createWsClient();
    await delay(300);
    clientB.send('JOIN_ROOM', { roomCode: roomCode, name: 'BOB_PLAYER' });
    const resB = await clientB.waitForMessage('ROOM_JOINED');
    assert(resB.roomCode === roomCode, 'Client B joined room ' + roomCode);
    assert(resB.state.players.length === 2, 'Room state updated to 2 players');
    clientBPlayerId = resB.playerId;

    const hostNotice = await clientA.waitForMessage('PLAYER_JOINED');
    assert(hostNotice.player.name === 'BOB_PLAYER', 'Host received PLAYER_JOINED notice for BOB_PLAYER');
  } catch (err) {
    assert(false, 'JOIN_ROOM failed: ' + err.message);
  }

  // 5. Invalid Room Code
  try {
    clientC = createWsClient();
    await delay(300);
    clientC.send('JOIN_ROOM', { roomCode: 'INVALID999', name: 'CHARLIE' });
    const errRes = await clientC.waitForMessage('ERROR');
    assert(errRes.message.includes('ROOM NOT FOUND'), 'Invalid room code returns ROOM NOT FOUND error');
    clientC.close();
  } catch (err) {
    assert(false, 'Invalid room code test failed: ' + err.message);
  }

  // 6. Non-Host START_GAME rejection
  try {
    clientB.send('START_GAME', {});
    const errRes = await clientB.waitForMessage('ERROR');
    assert(errRes.message.includes('Only the host'), 'Non-host START_GAME is correctly rejected');
  } catch (err) {
    assert(false, 'Non-host start rejection test failed: ' + err.message);
  }

  // 7. Host START_GAME
  try {
    clientA.send('START_GAME', {});
    const startMsgA = await clientA.waitForMessage('GAME_STARTED');
    const startMsgB = await clientB.waitForMessage('GAME_STARTED');
    assert(startMsgA.state.gameState === 'PLAYING' && startMsgB.state.gameState === 'PLAYING', 'START_GAME starts game for all connected clients');
  } catch (err) {
    assert(false, 'Host START_GAME failed: ' + err.message);
  }

  // 8. Out-of-turn Roll Rejection (Bob tries to roll when it is Alice turn)
  try {
    clientB.send('ROLL_DICE', {});
    const turnErr = await clientB.waitForMessage('ERROR');
    assert(turnErr.message.includes('Not your turn'), 'Out-of-turn roll is correctly rejected');
  } catch (err) {
    assert(false, 'Out of turn roll test failed: ' + err.message);
  }

  // 9. Valid Roll by Current Turn (Host Alice rolls)
  try {
    clientA.send('ROLL_DICE', {});
    const rollMsgA = await clientA.waitForMessage('DICE_ROLLED');
    const rollMsgB = await clientB.waitForMessage('DICE_ROLLED');
    assert(rollMsgA.dice >= 1 && rollMsgA.dice <= 6, `Alice rolled a ${rollMsgA.dice}`);
    assert(rollMsgB.playerId === clientAPlayerId, 'Bob received dice roll update for Alice');

    // Next turn
    clientA.send('NEXT_TURN', {});
    const turnMsgA = await clientA.waitForMessage('TURN_CHANGED');
    const turnMsgB = await clientB.waitForMessage('TURN_CHANGED');
    assert(turnMsgB.state.isYourTurn === true || turnMsgB.currentPlayer.id === clientBPlayerId, 'Turn advanced to Bob');
  } catch (err) {
    assert(false, 'Valid roll test failed: ' + err.message);
  }

  // 10. Reconnect & Session Resume (Disconnect Bob & reconnect without creating duplicate player)
  try {
    console.log('[Test 10] Testing session reconnect for Bob...');
    clientB.close(); // disconnect Bob
    await delay(500);

    const reconnectedClientB = createWsClient();
    await delay(300);
    reconnectedClientB.send('RECONNECT_ROOM', {
      roomCode: roomCode,
      playerId: clientBPlayerId,
      name: 'BOB_PLAYER'
    });

    const reconRes = await reconnectedClientB.waitForMessage('ROOM_RECONNECTED');
    assert(reconRes.playerId === clientBPlayerId, 'Bob successfully reconnected with same playerId');
    assert(reconRes.state.players.length === 2, 'Player count remains 2 (NO DUPLICATE PLAYERS)');

    const aliceReconNotice = await clientA.waitForMessage('PLAYER_RECONNECTED');
    assert(aliceReconNotice.player.id === clientBPlayerId, 'Alice received PLAYER_RECONNECTED notice');
    reconnectedClientB.close();
  } catch (err) {
    assert(false, 'Reconnect test failed: ' + err.message);
  }

  // 11. LEAVE_ROOM
  try {
    clientA.send('LEAVE_ROOM', {});
    const leftRes = await clientA.waitForMessage('LEFT_ROOM');
    assert(leftRes.type === 'LEFT_ROOM', 'Host left room successfully');
    clientA.close();
  } catch (err) {
    assert(false, 'LEAVE_ROOM test failed: ' + err.message);
  }

  // Cleanup server process
  if (serverProcess) {
    serverProcess.kill();
  }

  console.log(`\n=== TEST SUMMARY: ${passed} PASSED, ${failed} FAILED ===\n`);
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(err => {
  console.error('Fatal test runner error:', err);
  if (serverProcess) serverProcess.kill();
  process.exit(1);
});
