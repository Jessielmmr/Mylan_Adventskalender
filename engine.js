// Kleine Schach-Engine für die Rätsel: Zuggenerierung, Schach/Matt-Erkennung, Matt-in-N-Suche.
// Brett: Index 0 = a8, 7 = h8, 56 = a1, 63 = h1. Weiß = Großbuchstaben.
(function (root) {
  const N = -8, S = 8, E = 1, W = -1;
  const KN = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
  const KG = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  const DIAG = [[-1,-1],[-1,1],[1,-1],[1,1]], ORTH = [[-1,0],[1,0],[0,-1],[0,1]];

  const isWhite = p => p && p === p.toUpperCase();
  const colorOf = p => p ? (isWhite(p) ? "w" : "b") : null;
  const rc = i => [i >> 3, i & 7];
  const idx = (r, c) => r * 8 + c;
  const onB = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
  const sqName = i => "abcdefgh"[i & 7] + (8 - (i >> 3));
  const sqIndex = s => idx(8 - parseInt(s[1], 10), "abcdefgh".indexOf(s[0]));

  function parseFEN(fen) {
    const [rows, turn, castle, ep] = fen.trim().split(/\s+/);
    const b = new Array(64).fill(null);
    let i = 0;
    for (const ch of rows.replace(/\//g, "")) {
      if (/\d/.test(ch)) i += +ch; else b[i++] = ch;
    }
    return { b, turn: turn || "w", castle: castle && castle !== "-" ? castle : "", ep: ep && ep !== "-" ? sqIndex(ep) : -1 };
  }
  function toFEN(pos) {
    let s = "";
    for (let r = 0; r < 8; r++) {
      let e = 0;
      for (let c = 0; c < 8; c++) {
        const p = pos.b[idx(r, c)];
        if (!p) e++; else { if (e) { s += e; e = 0; } s += p; }
      }
      if (e) s += e;
      if (r < 7) s += "/";
    }
    return s + " " + pos.turn + " " + (pos.castle || "-") + " " + (pos.ep >= 0 ? sqName(pos.ep) : "-") + " 0 1";
  }

  function attacked(b, sq, byColor) {
    const [r, c] = rc(sq);
    // Bauern
    const dir = byColor === "w" ? 1 : -1; // weiße Bauern greifen von unten (r+1) an
    for (const dc of [-1, 1]) {
      const rr = r + dir, cc = c + dc;
      if (onB(rr, cc)) { const p = b[idx(rr, cc)]; if (p === (byColor === "w" ? "P" : "p")) return true; }
    }
    for (const [dr, dc] of KN) { const rr = r + dr, cc = c + dc; if (onB(rr, cc)) { const p = b[idx(rr, cc)]; if (p === (byColor === "w" ? "N" : "n")) return true; } }
    for (const [dr, dc] of KG) { const rr = r + dr, cc = c + dc; if (onB(rr, cc)) { const p = b[idx(rr, cc)]; if (p === (byColor === "w" ? "K" : "k")) return true; } }
    const slide = (dirs, kinds) => {
      for (const [dr, dc] of dirs) {
        let rr = r + dr, cc = c + dc;
        while (onB(rr, cc)) {
          const p = b[idx(rr, cc)];
          if (p) { if (colorOf(p) === byColor && kinds.includes(p.toLowerCase())) return true; break; }
          rr += dr; cc += dc;
        }
      }
      return false;
    };
    return slide(DIAG, "bq") || slide(ORTH, "rq");
  }

  const kingSq = (b, color) => b.indexOf(color === "w" ? "K" : "k");
  const inCheck = (pos, color) => { const k = kingSq(pos.b, color); return k >= 0 && attacked(pos.b, k, color === "w" ? "b" : "w"); };

  function pseudo(pos) {
    const { b, turn } = pos, out = [];
    for (let i = 0; i < 64; i++) {
      const p = b[i];
      if (!p || colorOf(p) !== turn) continue;
      const [r, c] = rc(i), t = p.toLowerCase();
      const add = (to, promo) => out.push({ from: i, to, promo: promo || null });
      const target = (rr, cc) => { const q = b[idx(rr, cc)]; return !q ? 1 : colorOf(q) !== turn ? 2 : 0; };
      if (t === "p") {
        const d = turn === "w" ? -1 : 1, start = turn === "w" ? 6 : 1, last = turn === "w" ? 0 : 7;
        const push = (to) => { if ((to >> 3) === last) for (const pr of "qrbn") add(to, pr); else add(to); };
        if (onB(r + d, c) && !b[idx(r + d, c)]) {
          push(idx(r + d, c));
          if (r === start && !b[idx(r + 2 * d, c)]) add(idx(r + 2 * d, c));
        }
        for (const dc of [-1, 1]) if (onB(r + d, c + dc) && (target(r + d, c + dc) === 2 || idx(r + d, c + dc) === pos.ep)) push(idx(r + d, c + dc));
      } else if (t === "n" || t === "k") {
        if (t === "k" && pos.castle) {
          const opp = turn === "w" ? "b" : "w", home = turn === "w" ? 60 : 4;
          const K = turn === "w" ? "K" : "k", Q = turn === "w" ? "Q" : "q";
          if (i === home && !attacked(b, home, opp)) {
            if (pos.castle.includes(K) && !b[home + 1] && !b[home + 2] && b[home + 3] === (turn === "w" ? "R" : "r") && !attacked(b, home + 1, opp) && !attacked(b, home + 2, opp)) add(home + 2);
            if (pos.castle.includes(Q) && !b[home - 1] && !b[home - 2] && !b[home - 3] && b[home - 4] === (turn === "w" ? "R" : "r") && !attacked(b, home - 1, opp) && !attacked(b, home - 2, opp)) add(home - 2);
          }
        }
        for (const [dr, dc] of (t === "n" ? KN : KG)) { const rr = r + dr, cc = c + dc; if (onB(rr, cc) && target(rr, cc)) add(idx(rr, cc)); }
      } else {
        const dirs = t === "b" ? DIAG : t === "r" ? ORTH : DIAG.concat(ORTH);
        for (const [dr, dc] of dirs) {
          let rr = r + dr, cc = c + dc;
          while (onB(rr, cc)) { const tg = target(rr, cc); if (!tg) break; add(idx(rr, cc)); if (tg === 2) break; rr += dr; cc += dc; }
        }
      }
    }
    return out;
  }

  function make(pos, m) {
    const b = pos.b.slice();
    let p = b[m.from];
    const t = p.toLowerCase();
    if (t === "p" && m.to === pos.ep && !b[m.to]) b[m.to + (pos.turn === "w" ? 8 : -8)] = null; // en passant
    if (t === "k" && Math.abs(m.to - m.from) === 2) { // Rochade: Turm mitziehen
      if (m.to > m.from) { b[m.from + 1] = b[m.from + 3]; b[m.from + 3] = null; }
      else { b[m.from - 1] = b[m.from - 4]; b[m.from - 4] = null; }
    }
    if (m.promo) p = pos.turn === "w" ? m.promo.toUpperCase() : m.promo;
    b[m.to] = p; b[m.from] = null;
    let castle = pos.castle || "";
    if (castle) {
      const strip = (sq, chars) => { if (m.from === sq || m.to === sq) castle = castle.replace(new RegExp("[" + chars + "]", "g"), ""); };
      strip(60, "KQ"); strip(4, "kq"); strip(63, "K"); strip(56, "Q"); strip(7, "k"); strip(0, "q");
    }
    const ep = t === "p" && Math.abs(m.to - m.from) === 16 ? (m.from + m.to) / 2 : -1;
    return { b, turn: pos.turn === "w" ? "b" : "w", castle, ep };
  }

  function legal(pos) {
    return pseudo(pos).filter(m => !inCheck(make(pos, m), pos.turn));
  }
  function isMate(pos) { return inCheck(pos, pos.turn) && legal(pos).length === 0; }

  // Schachgebende Züge zuerst (macht die Mattsuche viel schneller)
  function ordered(pos) {
    const ms = legal(pos), opp = pos.turn === "w" ? "b" : "w";
    const chk = [], rest = [];
    for (const m of ms) (inCheck(make(pos, m), opp) ? chk : rest).push(m);
    return chk.concat(rest);
  }
  // Gibt alle ersten Züge zurück, die in höchstens n Zügen (der Seite am Zug) matt setzen.
  function mateMoves(pos, n) {
    return legal(pos).filter(m => forcesMate(make(pos, m), n - 1));
  }
  // pos: Gegner am Zug. true, wenn jede Verteidigung in <= k eigenen Zügen matt wird.
  function forcesMate(pos, k) {
    const replies = legal(pos);
    if (replies.length === 0) return inCheck(pos, pos.turn);
    if (k === 0) return false;
    for (const r of replies) {
      const p2 = make(pos, r);
      if (!ordered(p2).some(m => forcesMate(make(p2, m), k - 1))) return false;
    }
    return true;
  }

  // Erster gefundener Mattzug in höchstens n Zügen (schnell, Schachs zuerst); optional mit Zeitlimit (ms)
  function firstMate(pos, n, until) {
    for (const m of ordered(pos)) {
      if (until && Date.now() > until) return null;
      if (forcesMate(make(pos, m), n - 1)) return m;
    }
    return null;
  }
  function san(pos, text) {
    const t = text.replace(/[+#!?]/g, "");
    const ms = legal(pos);
    if (t === "O-O" || t === "0-0") return ms.find(m => pos.b[m.from].toLowerCase() === "k" && m.to - m.from === 2);
    if (t === "O-O-O" || t === "0-0-0") return ms.find(m => pos.b[m.from].toLowerCase() === "k" && m.from - m.to === 2);
    const mm = t.match(/^([KQRBN])?([a-h])?([1-8])?x?([a-h][1-8])(=?([QRBN]))?$/);
    if (!mm) throw new Error("SAN? " + text);
    const piece = (mm[1] || "P").toLowerCase(), to = sqIndex(mm[4]), promo = mm[6] ? mm[6].toLowerCase() : null;
    const c = ms.filter(m => pos.b[m.from].toLowerCase() === piece && m.to === to && (m.promo || null) === (promo || (m.promo ? "q" : null)) &&
      (!mm[2] || "abcdefgh"[m.from & 7] === mm[2]) && (!mm[3] || String(8 - (m.from >> 3)) === mm[3]));
    if (c.length !== 1) throw new Error("SAN ambiguous/illegal " + text + " " + c.length);
    return c[0];
  }
  const api = { san, ordered, firstMate, parseFEN, toFEN, legal, make, inCheck, isMate, mateMoves, forcesMate, sqName, sqIndex, colorOf, attacked, kingSq };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Schach = api;
})(this);
