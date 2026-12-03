# The Echo Chamber: SOLUTION (instructor copy, do not hand out)

Your first real-time app: a server that pushes, a client that listens, and two browser windows that see each other with no refresh.

This is two separate npm projects. Each one needs its own terminal.

## Start it

Terminal 1, the server:

```
cd server
npm install
npm run dev
```

You should see `echo-server on http://localhost:3001`. Leave it running.

Terminal 2, the client:

```
cd client
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173) in TWO browser windows side by side. The dot turns green in both when they connect.

## The TODOs (work them in order)

| # | Where | What | You'll know it works when |
|---|---|---|---|
| 1 | both | Echo: the client emits `chat`, the server sends it back to the sender only with `socket.emit` | You see your own message in window A. Window B sees nothing. |
| 2 | server | Broadcast: change `socket.emit` to `io.emit` | Both windows show every message instantly. |
| 3 | both | Count: the server emits `count` with `io.of('/').sockets.size` on connect and disconnect | "N connected" changes as you open and close windows. |
| 4 | both | Names: the client emits `hello` with a name, the server keeps it on `socket.data.name` and sends `{ name, text }` | Messages show "name: text". |
| 5 | client | Check: the socket lives in a ref, connects in the effect, disconnects in the cleanup | Already done for you. Be ready to explain why. |

Bonus: a typing indicator. Emit `typing` while you type, and have the server use `socket.broadcast.emit` so everyone except you sees "Ana is typing...".

## The three events

| Event | Who sends it | Who hears it | What's inside |
|---|---|---|---|
| `chat` | client, then server | server, then clients | the text, later `{ name, text }` |
| `count` | server | everyone | a number |
| `hello` | client | server | a name |

## Stuck?

- **Dot stays red:** the server isn't running, or it's on a different port than `SERVER_URL` in App.jsx.
- **CORS error in the console:** the client's address has to be in the server's `cors.origin` list. If Vite opened on a port that isn't listed, add it.
- **Every message shows up twice:** you added a listener without cleaning it up, or you added it outside the effect.
- **`EADDRINUSE: 3001`:** another server is already using the port. Stop it with Ctrl+C in its terminal.
- **Count is one too high after a window closes:** you used `io.engine.clientsCount` (common in tutorials). It still counts the person who is leaving. Use `io.of('/').sockets.size`.
- **`npm run dev` says "Missing script":** you're in the wrong folder. Server commands run in `server/`, client commands in `client/`.
