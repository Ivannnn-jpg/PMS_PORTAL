/**
 * Singleton SSE (Server-Sent Events) client registry.
 *
 * Usage:
 *   const sse = require('../utils/sse');
 *
 *   // In a route handler — register the response stream:
 *   sse.addClient(userId, res);
 *
 *   // From anywhere else — push a payload to a specific user:
 *   sse.pushToUser(userId, { type: 'notifications', unread: 3 });
 *
 *   // Push to ALL connected users (e.g. new announcement):
 *   sse.broadcast({ type: 'announcement', title: 'New event posted' });
 */

// Map<userId (string), Set<Express.Response>>
const clients = new Map();

/** Register a new SSE client for the given userId */
function addClient(userId, res) {
  const key = String(userId);
  if (!clients.has(key)) clients.set(key, new Set());
  clients.get(key).add(res);
}

/** Remove an SSE client (called when the connection closes) */
function removeClient(userId, res) {
  const key = String(userId);
  clients.get(key)?.delete(res);
  if (clients.get(key)?.size === 0) clients.delete(key);
}

/** Push a JSON payload to all connections belonging to a user */
function pushToUser(userId, data) {
  const set = clients.get(String(userId));
  if (!set || set.size === 0) return;
  const chunk = `data: ${JSON.stringify(data)}\n\n`;
  for (const res of set) {
    try { res.write(chunk); } catch (_) { /* connection already gone */ }
  }
}

/** Push a JSON payload to every connected client */
function broadcast(data) {
  const chunk = `data: ${JSON.stringify(data)}\n\n`;
  for (const [, set] of clients) {
    for (const res of set) {
      try { res.write(chunk); } catch (_) {}
    }
  }
}

/** How many users are currently connected */
function connectionCount() {
  let n = 0;
  for (const [, set] of clients) n += set.size;
  return n;
}

module.exports = { addClient, removeClient, pushToUser, broadcast, connectionCount };
