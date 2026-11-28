// 24 chess puzzles from famous games, classic traps and mating patterns (White to move).
// matt = length of the forced mate. Every position has been verified with engine.js.
// Any checkmate within the move limit counts.
window.RAETSEL = [
  {"fen":"rnbqkbn1/ppppp3/7r/6pp/3P1p2/3BP1B1/PPP2PPP/RN1QK1NR w KQq - 0 1","matt":2,"loesung":"d1h5","name":"Teed – Delmar, New York 1896"},
  {"fen":"2Q5/k7/p7/8/1K6/8/2R5/8 w - - 0 1","matt":2,"loesung":"c8d7","name":"Composed puzzle"},
  {"fen":"rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1","matt":2,"loesung":"c4f7","name":"Légal – Saint Brie, Paris 1750 (Légal's Mate)"},
  {"fen":"4r1k1/pp1q1ppp/8/8/8/8/PP2QPPP/4R1K1 w - - 0 1","matt":2,"loesung":"e2e8","name":"Back-rank Mate"},
  {"fen":"k7/p7/8/6R1/3R4/8/7K/8 w - - 0 1","matt":2,"loesung":"g5g7","name":"Composed puzzle"},
  {"fen":"rn1qkb1r/p1ppp2p/1p3nP1/7Q/3P4/3B4/PPP2PbP/RNB1K1NR w KQkq - 0 1","matt":2,"loesung":"g6h7","name":"Owen's Defence trap"},
  {"fen":"kbK5/pp6/1P6/8/8/8/8/R7 w - - 0 1","matt":2,"loesung":"a1a6","name":"Paul Morphy, composed problem"},
  {"fen":"6k1/5p2/n7/5Q2/7R/8/4K3/8 w - - 0 1","matt":2,"loesung":"f5f6","name":"Composed puzzle"},
  {"fen":"r1bqk2r/p1pn1pp1/1p2pn1p/8/3P4/B1PB4/P1P1QPPP/R3K1NR w KQkq - 0 1","matt":2,"loesung":"e2e6","name":"Alekhine – Vasic, Sarajevo 1931"},
  {"fen":"r3Nrk1/pp3p2/6P1/8/8/7R/PPP2PPP/3Q2K1 w - - 0 1","matt":2,"loesung":"d1h5","name":"Damiano's Mate"},
  {"fen":"1k6/ppp1b3/6R1/8/8/1K1N4/8/8 w - - 0 1","matt":2,"loesung":"g6g8","name":"Composed puzzle"},
  {"fen":"2kr1b1r/pp1nqppp/2n1p3/8/5B2/5Q2/PPP2PPP/R4BK1 w - - 0 1","matt":2,"loesung":"f3c6","name":"Boden's Mate"},
  {"fen":"5B2/7k/6pp/8/8/7r/8/2QK4 w - - 0 1","matt":2,"loesung":"c1c7","name":"Composed puzzle"},
  {"fen":"4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1","matt":2,"loesung":"b3b8","name":"Morphy – Duke Karl / Count Isouard, Paris 1858 (Opera Game)"},
  {"fen":"k7/pp1b4/8/3R4/8/3r3R/8/K6N w - - 0 1","matt":2,"loesung":"h3h8","name":"Composed puzzle"},
  {"fen":"r1bqkbnr/ppppp1pp/2n5/8/8/3B4/PPP2PPP/RNBQK1NR w kqKQ - 0 1","matt":3,"loesung":"d1h5","name":"From's Gambit trap (you play Black's side)"},
  {"fen":"r1bq1b1r/ppp4p/2n3pn/3kp3/4N3/5Q1P/PPPP1PP1/R1B1KB1R w KQ - 0 1","matt":3,"loesung":"f1c4","name":"Napoleon – Madame de Rémusat, 1804 (legendary game)"},
  {"fen":"q4rk1/pp3ppp/8/3N3Q/8/3R4/PPP2PPP/6K1 w - - 0 1","matt":3,"loesung":"d5e7","name":"Anastasia's Mate"},
  {"fen":"rn3r2/pbppq1p1/1p2pN2/8/3P1kNP/3B4/PPP2PP1/R3K2R w KQ - 0 1","matt":3,"loesung":"g2g3","name":"Edward Lasker – Thomas, London 1912"},
  {"fen":"rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 1","matt":3,"loesung":"d3d8","name":"Réti – Tartakower, Vienna 1910"},
  {"fen":"r1b1k1nr/p2p1ppp/n2B4/1p1NPN1P/6P1/3P1Q2/P1P1K3/q5b1 w kq - 0 1","matt":3,"loesung":"f5g7","name":"Anderssen – Kieseritzky, London 1851 (The Immortal Game)"},
  {"fen":"rnbq1rk1/pppp1pp1/8/4p1P1/1b2n3/2N5/PPPP1PP1/R1BQKB1R w KQ - 0 1","matt":4,"loesung":"d1h5","name":"Fishing Pole trap (you play Black's side)"},
  {"fen":"4r2k/ppp3pp/8/q5N1/2Q5/8/PPP2PPP/6K1 w - - 0 1","matt":4,"loesung":"g5f7","name":"Philidor's Legacy (smothered mate)"},
  {"fen":"1r2k1r1/pbppnp1p/1b3P2/8/Q7/B1PB1q2/P4PPP/3R2K1 w - - 0 1","matt":4,"loesung":"a4d7","name":"Anderssen – Dufresne, Berlin 1852 (The Evergreen Game)"}
];
