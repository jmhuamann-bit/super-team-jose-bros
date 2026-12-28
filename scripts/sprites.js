/**
 * sprites.js — pixel art original, escrito como texto.
 *
 * Cada sprite es una lista de filas donde cada letra es un color de su paleta
 * y el punto "." es transparente. Se puede editar en cualquier editor de texto:
 * cambia una letra y cambia el dibujo. Todas las filas de un sprite deben medir
 * lo mismo (hay una comprobación automática al cargar).
 *
 * Al iniciar, cada sprite se "cocina" una sola vez en un lienzo fuera de pantalla
 * y luego se dibuja con drawImage, que es muchísimo más rápido que pintar
 * píxel por píxel en cada cuadro.
 */

/* ---------------------------------------------------------------
   PALETAS
   --------------------------------------------------------------- */
const P_JOSE = {
  p: "#ff5470", P: "#c2264a",           // gorra y visera
  s: "#ffd9a0", o: "#2b1b3d",           // piel y ojos
  c: "#38bdf8", C: "#0e7fb8",           // polo
  b: "#2c2a6b", z: "#171533",           // pantalón y zapatos
  m: "#ffd166",                          // mochila
};
const P_GAVIOTA = { w: "#f2f6ff", g: "#b9c6da", y: "#ffb020", k: "#241a2e" };
const P_ANCLA   = { a: "#9fb4c7", A: "#6c8195", r: "#e8654f", k: "#241a2e", w: "#ffffff" };
const P_CONTE   = { c: "#ff7847", C: "#c14a22", k: "#241a2e", w: "#ffffff", y: "#ffd166" };
const P_PULPO   = { p: "#a45cff", P: "#6b2fb5", w: "#ffffff", k: "#241a2e", y: "#ffd166" };
const P_PALOMA  = { g: "#9aa7c7", G: "#6b769a", w: "#eef2ff", y: "#ffb020", k: "#241a2e", v: "#67e8c3" };
const P_COMETA  = { r: "#ff5470", y: "#ffd166", c: "#38bdf8", k: "#241a2e", w: "#ffffff" };
const P_CONO    = { n: "#ff9f45", N: "#d96a1c", w: "#ffffff", k: "#241a2e" };
const P_COMBI   = { c: "#4ade80", C: "#1f9d5a", v: "#bde8ff", k: "#241a2e", y: "#ffd166", w: "#ffffff", r: "#ff5470" };
const P_OBJ     = { y: "#ffd166", Y: "#c9922a", w: "#fff6d8", k: "#241a2e",
                    r: "#ff5470", g: "#4ade80", c: "#38bdf8", s: "#f2f6ff", b: "#2c2a6b" };

/* ---------------------------------------------------------------
   PERSONAJE — José, el cachimbo economista (11 × 15)
   --------------------------------------------------------------- */
const JOSE_QUIETO = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "..bbb.bbb..",
  "..bbb.bbb..",
  ".zzz...zzz.",
];
const JOSE_PASO_A = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "..bbbbbb...",
  "...bb.bbb..",
  "..zzz..zzz.",
];
const JOSE_PASO_B = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "...bbbbbb..",
  "..bbb.bb...",
  ".zzz..zzz..",
];
const JOSE_SALTA = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "s..sssss..s",
  "smcccccccms",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  ".bbb...bbb.",
  ".bb.....bb.",
  "zzz.....zzz",
];

/* ---------------------------------------------------------------
   BICHOS DEL CALLAO (14 × 12)
   --------------------------------------------------------------- */
const GAVIOTA = [
  "....wwwww.....",
  "...wwwwwww....",
  "..wwkwwwwww...",
  "..wwwwwwwwyy..",
  ".wwwwwwwwwy...",
  ".gwwwwwwww....",
  ".ggwwwwww.....",
  "..gggwww......",
  "...gggg.......",
  "....y..y......",
  "....y..y......",
  "...yy..yy.....",
];
const ANCLA = [
  "....aaaa......",
  "...akkkka.....",
  "...akwwka.....",
  "....aaaa......",
  "..aaaaaaaa....",
  "....aAAa......",
  "....aAAa......",
  "..r.aAAa.r....",
  ".rrraAAarrr...",
  ".rraaAAaarr...",
  "..raaaaaar....",
  "...aa..aa.....",
];
const CONTENEDOR = [
  "..cccccccccc..",
  ".cCCCCCCCCCCc.",
  ".cwkcccccckwc.",
  ".cCCCCCCCCCCc.",
  ".cyyccccccyyc.",
  ".cCCCCCCCCCCc.",
  ".ccccwwwwcccc.",
  ".cCCCCCCCCCCc.",
  ".cccccccccccc.",
  "..CCCCCCCCCC..",
  "...cc....cc...",
  "...cc....cc...",
];
const PULPO = [  // jefe del Callao (20 × 16)
  ".....pppppppp.......",
  "...pppppppppppp.....",
  "..pppppppppppppp....",
  "..ppwwwppppwwwpp....",
  "..ppwkwppppwkwpp....",
  "..ppwwwppppwwwpp....",
  "..pppppppppppppp....",
  "..ppppyyyyyypppp....",
  "..pppppppppppppp....",
  "...pppppppppppp.....",
  "..PppPppPppPppP.....",
  ".PpP.PpP.PpP.PpP....",
  ".Pp...Pp...Pp..P....",
  ".P.....P....P.......",
  "....................",
  "....................",
];

/* ---------------------------------------------------------------
   BICHOS DE SAN MIGUEL (14 × 12)
   --------------------------------------------------------------- */
const PALOMA = [
  "....gggg......",
  "...ggggggg....",
  "..ggkgggggg...",
  "..gggggggyy...",
  ".Gggggggg.....",
  ".GGgggggg.....",
  ".GGGwwwgg.....",
  "..GGGwwg......",
  "...GGGg.......",
  "....y..y......",
  "....y..y......",
  "...vv..vv.....",
];
const COMETA = [
  "......r.......",
  ".....rrr......",
  "....rryyr.....",
  "...rryyyyr....",
  "..rryyccyyr...",
  ".rryycckcyyr..",
  "..ryycccyyr...",
  "...ryyyyyr....",
  "....ryyyr.....",
  ".....rwr......",
  "......w.......",
  ".....w.w......",
];
const CONO = [
  "......nn......",
  "......nn......",
  ".....nnnn.....",
  ".....nwwn.....",
  "....nnwwnn....",
  "....nkkkkn....",
  "...nnnnnnnn...",
  "...nwwwwwwn...",
  "..nnnnnnnnnn..",
  "..NNNNNNNNNN..",
  ".NNNNNNNNNNNN.",
  ".NNNNNNNNNNNN.",
];
const COMBI = [  // jefe de San Miguel (20 × 16)
  "....cccccccccccc....",
  "...ccccccccccccccc..",
  "..cvvvvcccvvvvcccc..",
  "..cvvvvcccvvvvcccc..",
  "..cccccccccccccccc..",
  "..cyycccccccccyycc..",
  "..cccccccccccccccc..",
  "..crrccccccccccrcc..",
  "..cccccccccccccccc..",
  "..CCCCCCCCCCCCCCCC..",
  "..CCwwCCCCCCCwwCCC..",
  "...CkkkC....CkkkC...",
  "...CkkkC....CkkkC...",
  "....kkk......kkk....",
  "....................",
  "....................",
];

/* ---------------------------------------------------------------
   OBJETOS (12 × 12)
   --------------------------------------------------------------- */
const MONEDA_A = [
  "....yyyy....",
  "..yyYYYYyy..",
  "..yYwwwwYy..",
  ".yYwwYYwwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwwYYwwYy.",
  "..yYwwwwYy..",
  "..yyYYYYyy..",
  "....yyyy....",
];
const MONEDA_B = [
  ".....yy.....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  ".....yy.....",
];
const BLOQUE = [
  "YYYYYYYYYYYY",
  "YyyyyyyyyyyY",
  "YyykkkkkyyyY",
  "YyykkykkyyyY",
  "YyyyyykkyyyY",
  "YyyyykkyyyyY",
  "YyyykkyyyyyY",
  "YyyyyyyyyyyY",
  "YyyykkyyyyyY",
  "YyyykkyyyyyY",
  "YyyyyyyyyyyY",
  "YYYYYYYYYYYY",
];
const BLOQUE_USADO = [
  "kkkkkkkkkkkk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kkkkkkkkkkkk",
];
const PUA = [
  "............",
  "............",
  "............",
  "............",
  "..s......s..",
  "..ss....ss..",
  ".sss.s..sss.",
  ".sss.ss.sss.",
  "ssssssssssss",
  "ssssssssssss",
  "bbbbbbbbbbbb",
  "bbbbbbbbbbbb",
];
const ITEM_VIDA = [   // 1-UP que sale de un bloque
  "............",
  "..rr....rr..",
  ".rrrr..rrrr.",
  "rrrrrrrrrrrr",
  "rrrrrrrrrrrr",
  "rrrrrrrrrrrr",
  ".rrrrrrrrrr.",
  "..rrrrrrrr..",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  "............",
];
const ITEM_ESTRELLA = [   // vuelve grande a José
  ".....yy.....",
  "....yyyy....",
  "....yyyy....",
  "yyyyyyyyyyyy",
  ".yyyyyyyyyy.",
  "..yyyyyyyy..",
  "..yyywwyyy..",
  "..yyyyyyyy..",
  ".yyyy..yyyy.",
  ".yyy....yyy.",
  "..y......y..",
  "............",
];
/* ---------------------------------------------------------------
   BICHOS DE PUEBLO LIBRE (14 × 12)
   --------------------------------------------------------------- */
const CUY = [
  "..............",
  "...bbbbbb.....",
  "..bbbbbbbb....",
  ".bbkbbbbbbb...",
  ".bbbbbbbbbbb..",
  ".wwbbbbbbbbb..",
  ".wwwbbbbbbbb..",
  "..wwbbbbbbb...",
  "...wwwbbbb....",
  "....y..y......",
  "....y..y......",
  "...yy..yy.....",
];
const P_CUY = { b: "#a8703f", k: "#241a2e", w: "#f2f6ff", y: "#ffb020" };

const FAROL = [   // farol colonial que se apagó de tanto discutir
  ".....kk.....",
  "....kkkk....",
  "...kyyyyk...",
  "..kyyyyyyk..",
  "..kyywwyyk..",
  "..kyywwyyk..",
  "..kyyyyyyk..",
  "...kyyyyk...",
  "....kkkk....",
  ".....kk.....",
  ".....kk.....",
  "....kkkk....",
];
const P_FAROL = { k: "#3b2a1a", y: "#ffd166", w: "#fff6d8" };

const TORITO = [  // Torito de Pucará: jefe de Pueblo Libre (20 × 16)
  "....................",
  "...cc..........cc...",
  "..cccc........cccc..",
  "...rrrrrrrrrrrrrr...",
  "..rrwwrrrrrrwwrrrr..",
  "..rrwkrrrrrrwkrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rryyrrrrrryyrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rrrggrrrrggrrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "...kk..kk..kk..kk...",
  "...kk..kk..kk..kk...",
  "....................",
  "....................",
];
const P_TORITO = { r: "#d9552f", c: "#f2e2c4", w: "#ffffff", k: "#241a2e", y: "#ffd166", g: "#4ade80" };

const FLOR = [   // la flor "paradita" del Campo de Marte: demanda vertical (12 × 12)
  "............",
  "....ppp.....",
  "...ppppp....",
  "..ppyyyypp..",
  "..ppywwypp..",
  "..ppyyyypp..",
  "...ppppp....",
  "....ppp.....",
  ".....g......",
  "....gg......",
  ".....g......",
  "....ggg.....",
];
const P_FLOR = { p: "#ff5ea8", y: "#ffd166", w: "#fff6d8", g: "#3f9d55" };

const BANCA = [   // banca del parque: bien echada, como una recta de pendiente 0 (14 × 12)
  "..............",
  "..............",
  ".mmmmmmmmmmmm.",
  ".m..........m.",
  ".mmmmmmmmmmmm.",
  "..............",
  "mmmmmmmmmmmmmm",
  "mmmmmmmmmmmmmm",
  ".k..........k.",
  ".k..........k.",
  ".k..........k.",
  ".kk........kk.",
];
const P_BANCA = { m: "#c98a5e", k: "#3b2a1a" };

const ARDILLA = [   // ardilla de cola curva: la que no es lineal (13 × 12)
  ".........ttt.",
  "........tt.tt",
  "..bb....tt.tt",
  ".bbbb...tt.tt",
  ".bkbb...ttttt",
  ".bbbbbbbtttt.",
  "..bbbbbbbbtt.",
  "..wbbbbbbbtt.",
  "..wwbbbbbtt..",
  "...wwbbbb....",
  "...kk..kk....",
  "..kkk..kkk...",
];
const P_ARDILLA = { b: "#b5651d", t: "#d98c3f", k: "#241a2e", w: "#f2f6ff" };

const MONUMENTO = [  // jefe de Jesús María: el monumento que no se mueve ni un milímetro (20 × 16)
  "........cccc........",
  ".......cccccc.......",
  ".......ckkckc.......",
  ".......cccccc.......",
  "....c...cccc...c....",
  "....cccccccccccc....",
  "........cccc........",
  ".......cccccc.......",
  ".......cccccc.......",
  "......cccccccc......",
  ".....gggggggggg.....",
  "....gggggggggggg....",
  "....gggyyyyyyggg....",
  "....gggggggggggg....",
  "...gggggggggggggg...",
  "...gggggggggggggg...",
];
const P_MONUMENTO = { c: "#9db4c0", g: "#6b7683", k: "#2b3440", y: "#ffd166" };

const GLOBO = [   // globo de la feria: sube y baja como la pendiente invertida (12 × 12)
  "....rrrr....",
  "...rrrrrr...",
  "..rrrrrrrr..",
  "..rrrrwwrr..",
  "..rrrrrrrr..",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  ".....kk.....",
  "......k.....",
  ".....k......",
  "......k.....",
];
const P_GLOBO = { r: "#e0396b", w: "#ffd9e4", k: "#f2f6ff" };

const DIANA = [   // tiro al blanco: tiene puntería pero le falta el punto (12 × 12)
  "............",
  "...rrrrrr...",
  "..rwwwwwwr..",
  ".rwwrrrrwwr.",
  ".rwrrwwrrwr.",
  ".rwrwkkwrwr.",
  ".rwrwkkwrwr.",
  ".rwrrwwrrwr.",
  ".rwwrrrrwwr.",
  "..rwwwwwwr..",
  "...rrrrrr...",
  "............",
];
const P_DIANA = { r: "#e0396b", w: "#f2f6ff", k: "#ffd166" };

const ALGODON = [   // algodón de azúcar: todo esponjoso y al revés (12 × 12)
  "............",
  "...ppppp....",
  "..ppppppp...",
  ".ppppppppp..",
  ".ppppppppp..",
  "..ppppppp...",
  "...ppppp....",
  "....www.....",
  ".....w......",
  ".....w......",
  ".....w......",
  "............",
];
const P_ALGODON = { p: "#f472b6", w: "#e8dcc0" };

const PAYASO = [  // jefe de Lince: el payaso de las máximas disposiciones (20 × 16)
  "...rr..........rr...",
  "..rrrr........rrrr..",
  "..rrrrr......rrrrr..",
  "....ccccccccccc.....",
  "...ccccccccccccc....",
  "...cckkccccckkcc....",
  "...ccccccccccccc....",
  "...cccccrrrccccc....",
  "...cckkkkkkkkkcc....",
  "....ccccccccccc.....",
  "......bbbbbbb.......",
  ".....bbyyyyybb......",
  "....bbbyyyyybbb.....",
  "....bbbbbbbbbbb.....",
  ".....bb.....bb......",
  "....kkk.....kkk.....",
];
const P_PAYASO = { r: "#e0396b", c: "#f7e3d0", k: "#241a2e", b: "#5b8ff0", y: "#ffd166" };

const MALETIN = [   // maletín de oficina: se desliza en vez de desplazarse (12 × 12)
  "............",
  "....kkkk....",
  "....k..k....",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbyybbb..",
  "..bbbyybbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "............",
];
const P_MALETIN = { b: "#7a4a2c", k: "#3b2a1a", y: "#ffd166" };

const CORBATA = [   // corbata de San Isidro: nunca sabe con quién se sustituye (12 × 12)
  "............",
  "...ww..ww...",
  "...wwwwww...",
  "....rrrr....",
  "....rrrr....",
  "....rrrr....",
  "...rrrrrr...",
  "...rrrrrr...",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  "............",
];
const P_CORBATA = { r: "#c02d4a", w: "#f2f6ff" };

const CAFE = [   // café del Olivar: barato cuando el sueldo baja (12 × 12)
  "............",
  "...vvv......",
  "..v.v.v.....",
  "............",
  ".wwwwwwww...",
  ".wkkkkkkw...",
  ".wkkkkkkwww.",
  ".wkkkkkkw.w.",
  ".wkkkkkkwww.",
  "..wwwwwww...",
  "...wwwww....",
  "............",
];
const P_CAFE = { w: "#f2f6ff", k: "#5b3a22", v: "#c9d4e0" };

const EJECUTIVO = [  // jefe de San Isidro: el ejecutivo de las expectativas (20 × 16)
  ".......kkkkkk.......",
  "......kkkkkkkk......",
  "......ccccccccc.....",
  ".....ccccccccccc....",
  ".....cckkcccckkcc...",
  ".....ccccccccccc....",
  ".....ccckkkkkccc....",
  "......ccccccccc.....",
  "....nnnnwwwnnnn.....",
  "...nnnnnwrwnnnnn....",
  "...nnnnnwrwnnnnn....",
  "...nnnnnnwnnnnnn....",
  "...nnnnnnnnnnnnn....",
  "...nnnn.....nnnn....",
  "...nnnn.....nnnn....",
  "..kkkkk.....kkkkk...",
];
const P_EJECUTIVO = { k: "#241a2e", c: "#f7d9bd", n: "#2f3a56", w: "#f2f6ff", r: "#c02d4a" };

const PARAPENTE = [   // parapente del malecón: cree que se aterriza al instante (14 × 12)
  "..............",
  "...mmmmmmmm...",
  "..mmmmmmmmmm..",
  ".mmmmmmmmmmmm.",
  "..w........w..",
  "...w......w...",
  "....w....w....",
  ".....w..w.....",
  "......cc......",
  ".....kcck.....",
  "......kk......",
  ".....k..k.....",
];
const P_PARAPENTE = { m: "#e0562f", w: "#dfe7ef", c: "#f7d9bd", k: "#2f3a56" };

const TABLA = [   // tabla de surf: confunde escasez con sobreproducción (12 × 12)
  "............",
  ".....ww.....",
  "....wwww....",
  "...wwwwww...",
  "...wwrrww...",
  "...wwrrww...",
  "...wwwwww...",
  "...wwrrww...",
  "...wwwwww...",
  "....wwww....",
  ".....ww.....",
  "............",
];
const P_TABLA = { w: "#f2f6ff", r: "#2f7fc4" };

const CANGREJO = [   // cangrejo del acantilado: muy legalista con las leyes (13 × 12)
  ".............",
  ".k.........k.",
  "..k.......k..",
  "...rrrrrrr...",
  "..rrrrrrrrr..",
  ".rrwkrrrkwrr.",
  ".rrrrrrrrrrr.",
  ".rrrrrrrrrrr.",
  "..rrrrrrrrr..",
  "...rrrrrrr...",
  "..k.k...k.k..",
  ".k...k.k...k.",
];
const P_CANGREJO = { r: "#d9482f", w: "#f2f6ff", k: "#241a2e" };

const GATO = [  // jefe de Miraflores: el gato del parque Kennedy (20 × 16)
  "...gg..........gg...",
  "..gggg........gggg..",
  "..ggpg........gpgg..",
  "....gggggggggggg....",
  "...gggggggggggggg...",
  "...ggkkggggggkkgg...",
  "...gggggggggggggg...",
  "...ggggwwppwwgggg...",
  "...gggggwwwwggggg...",
  "....gggggggggggg....",
  ".....gggggggggg.....",
  "....gggggggggggg....",
  "....gggggggggggg....",
  "....gggggggggggg....",
  "...gggg....gggg.....",
  "...kkkk....kkkk.....",
];
const P_GATO = { g: "#8a8d96", k: "#241a2e", p: "#f2a0b8", w: "#f7f2e8" };

const GUITARRA = [   // guitarra de peña: multiplica lo que no debe (12 × 12)
  "............",
  ".....kk.....",
  ".....kk.....",
  ".....kk.....",
  "....wwww....",
  "...wwwwww...",
  "...wwkkww...",
  "...wwwwww...",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "...wwwwww...",
  "....wwww....",
];
const P_GUITARRA = { w: "#c98a5e", k: "#3b2a1a" };

const AEROSOL = [   // aerosol de los murales: confunde la Q con la q (12 × 12)
  "............",
  ".....y......",
  "....kkk.....",
  "....kkk.....",
  "...rrrrr....",
  "...rwwwr....",
  "...rwwwr....",
  "...rrrrr....",
  "...rrrrr....",
  "...rrrrr....",
  "...rrrrr....",
  "............",
];
const P_AEROSOL = { r: "#e0396b", w: "#f2f6ff", k: "#241a2e", y: "#8ef2c0" };

const CAJON = [   // cajón peruano: la demanda le sale partida (12 × 12)
  "............",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwkkwww..",
  "..wwwkkwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..k......k..",
  "............",
];
const P_CAJON = { w: "#b5651d", k: "#241a2e" };

const BOHEMIO = [  // jefe de Barranco: el bohemio del Puente de los Suspiros (20 × 16)
  "....kkkkkkkkkk......",
  "...kkkkkkkkkkkk.....",
  "......kkkkkk........",
  "......cccccc........",
  ".....cccccccc.......",
  ".....ckkccckkc......",
  ".....cccccccc.......",
  "......cckkcc........",
  ".....cccccccc.......",
  "....rrrrrrrrrr......",
  "...nnnnnnnnnnnn.....",
  "...nnnnnnnnnnnn.....",
  "...nnnnnnnnnnnn.....",
  "...nnnn....nnnn.....",
  "...nnnn....nnnn.....",
  "..kkkkk...kkkkk.....",
];
const P_BOHEMIO = { k: "#241a2e", c: "#f7d9bd", n: "#5b4a7a", r: "#e0562f" };

const BOTE = [   // bote del muelle: multiplica el precio en vez de la cantidad (14 × 12)
  "..............",
  "......k.......",
  "......kww.....",
  "......kwwww...",
  "......kwwwww..",
  "......k.......",
  ".rrrrrrrrrrrr.",
  ".ryyyyyyyyyyr.",
  ".rrrrrrrrrrrr.",
  "..rrrrrrrrrr..",
  "...rrrrrrrr...",
  "....rrrrrr....",
];
const P_BOTE = { r: "#c9553f", y: "#f0c987", w: "#f2f6ff", k: "#5b4630" };

const RED = [   // red de pesca: junta a todos de un tirón, sin tramos (12 × 12)
  "..y..y..y...",
  ".wwwwwwwwww.",
  ".w..w..w..w.",
  ".wwwwwwwwww.",
  ".w..w..w..w.",
  ".wwwwwwwwww.",
  ".w..w..w..w.",
  ".wwwwwwwwww.",
  "..wwwwwwww..",
  "...wwwwww...",
  "....wwww....",
  "............",
];
const P_RED = { w: "#8fa6b8", y: "#e0a03c" };

const PELICANO = [   // pelícano del muelle: cree que todos entran al mismo precio (13 × 12)
  ".............",
  "....kkkk.....",
  "...kwwwwk....",
  "...kwkwwk....",
  "...kwwwwkyy..",
  "...kwwwwkyyy.",
  "....wwwww....",
  "...wwwwwww...",
  "..wwwwwwwww..",
  "...wwwwwww...",
  "....y...y....",
  "...yy...yy...",
];
const P_PELICANO = { w: "#f2f6ff", k: "#6b7683", y: "#e0a03c" };

const PESCADOR = [  // jefe de Chorrillos: el pescador que reparte por tramos (20 × 16)
  "......kkkkkkkk......",
  ".....kkkkkkkkkk.....",
  "....kkkkkkkkkkkk....",
  "......cccccccc......",
  ".....cccccccccc.....",
  ".....cckkcckkcc.....",
  ".....cccccccccc.....",
  "......cckkkkcc......",
  ".....cccccccccc.....",
  "....aayyyyyyyyaa....",
  "...aaayyyyyyyyaaa...",
  "...aaayyyyyyyyaaa...",
  "...aaaaaaaaaaaaaa...",
  "...aaaa......aaaa...",
  "...aaaa......aaaa...",
  "..kkkkk....kkkkk....",
];
const P_PESCADOR = { k: "#3b4a5c", c: "#e8b98d", a: "#2f5f7a", y: "#e0b23c" };

const CARRETILLA = [   // carretilla del parque industrial: carga todo junto sin ordenar (14 × 12)
  "..............",
  "..........mm..",
  ".........mm...",
  "..rrrrrrrrm...",
  ".rrrrrrrrrr...",
  ".rrrrrrrrrr...",
  "..rrrrrrrr....",
  "...m....m.....",
  "..kkk...m.....",
  ".kkkkk..m.....",
  "..kkk.........",
  "..............",
];
const P_CARRETILLA = { r: "#d9552f", m: "#8a7460", k: "#3b3b3b" };

const LADRILLO = [   // ladrillos apilados: se salta los tramos y arma una sola pared (12 × 12)
  "............",
  "............",
  ".rrrrrrrrrr.",
  ".rrrr.rrrrr.",
  ".rrrrrrrrrr.",
  ".kkkkkkkkkk.",
  ".rrrrrrrrrr.",
  ".rrrrrrr.rr.",
  ".rrrrrrrrrr.",
  ".kkkkkkkkkk.",
  ".rrrrrrrrrr.",
  "............",
];
const P_LADRILLO = { r: "#b5503a", k: "#8a7460" };

const CASCO = [   // casco de obra: se olvida de comprobar en que tramo cayo (13 × 12)
  ".............",
  ".............",
  ".....www.....",
  "....ywwwy....",
  "...yywwwyy...",
  "...yywwwyy...",
  "..yyywwwyyy..",
  ".yyyyyyyyyyy.",
  "yyyyyyyyyyyyy",
  "kkkkkkkkkkkkk",
  ".............",
  ".............",
];
const P_CASCO = { y: "#e8b13c", w: "#f7d98a", k: "#8a6a2c" };

const CAPATAZ = [  // jefe de Villa El Salvador: el capataz que reparte el trabajo mal (20 × 16)
  "......yyyyyy........",
  ".....yyyyyyyy.......",
  "....yyyyyyyyyy......",
  "......cccccc........",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......ckkkkc........",
  ".....cccccccc.......",
  "....nnnnnnnnnn......",
  "...nnnnnnnnnnnn.....",
  "...nnnnnnnnnnww.....",
  "...nnnnnnnnnnww.....",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..kkkkk..kkkkk......",
];
const P_CAPATAZ = { y: "#e8b13c", c: "#e8b98d", k: "#3b3b3b", n: "#3f6b8a", w: "#f2f6ff" };

const HUACO = [   // huaco retrato de Pachacámac: se queda con un solo punto (12 × 12)
  "............",
  ".....kk.....",
  "....k..k....",
  "....k..k....",
  "...cccccc...",
  "..cccccccc..",
  "..ckkcckkc..",
  "..cccccccc..",
  "..cckkkkcc..",
  "..cccccccc..",
  "...cccccc...",
  "............",
];
const P_HUACO = { c: "#c9764a", k: "#3b2a1a" };

const CANTARO = [   // cántaro del valle: le da lo mismo el signo (12 × 12)
  "............",
  "....nnnn....",
  "....n..n....",
  "...nnnnnn...",
  "..nnnnnnnn..",
  ".nnnnnnnnnn.",
  ".nnnyyyynnn.",
  ".nnnnnnnnnn.",
  ".nnnnnnnnnn.",
  "..nnnnnnnn..",
  "...nnnnnn...",
  "....nnnn....",
];
const P_CANTARO = { n: "#b5651d", y: "#e8d09a" };

const ZORRO = [   // zorro costeño del santuario: confunde la pendiente con la elasticidad (14 × 12)
  "..............",
  "..n........n..",
  "..nn......nn..",
  "..nnn....nnn..",
  "..nnnnnnnnnn..",
  "..nknnnnnnkn..",
  "..nnnnkknnnn..",
  "..wnnnnnnnnw..",
  "...nnnnnnnn...",
  "...nnnnnnnn...",
  "...nn....nn...",
  "..............",
];
const P_ZORRO = { n: "#c47a3c", k: "#241a2e", w: "#f2f6ff" };

const SACERDOTE = [  // jefe de Lurín: el sacerdote del oráculo de Pachacámac (20 × 16)
  ".....y.y.y.y.y......",
  "....yyyyyyyyyyyy....",
  "....rrrrrrrrrrrr....",
  "....rrrrrrrrrrrr....",
  "......cccccccc......",
  "......cckcckcc......",
  "......cccccccc......",
  "......cckkkkcc......",
  "......cccccccc......",
  "...aaaaaaaaaaaaaa...",
  "...aaaaaaaaaaaaaa...",
  "...aaaayyyyyyaaaa...",
  "...aaaaaaaaaaaaaa...",
  "....aaaa....aaaa....",
  "....aaaa....aaaa....",
  "...kkkkk...kkkkk....",
];
const P_SACERDOTE = { y: "#e8c15a", r: "#a8442e", c: "#e8b98d", k: "#3b2a1a", a: "#6b4a7a" };

const OLA = [   // la ola de Punta Rocas: solo mira un punto del recorrido (12 × 12)
  "............",
  "........www.",
  "......wwwwww",
  ".....wwcccww",
  "....wwcccccw",
  "...wwccccccw",
  "..wwcccccccw",
  ".wwccccccccw",
  "wwcccccccccw",
  "wcccccccccww",
  "wwwwwwwwwwww",
  "cccccccccccc",
];
const P_OLA = { w: "#f2f6ff", c: "#2f7fc4" };

const BOYA = [   // boya de la rompiente: se ancla al punto de partida (12 × 12)
  ".....k......",
  ".....k......",
  "....rrr.....",
  "...rrrrr....",
  "..rrrrrrr...",
  "..rwwwwwr...",
  "..rrrrrrr...",
  "..rrrrrrr...",
  "...rrrrr....",
  "..wwwwwww...",
  ".wwwwwwwww..",
  "............",
];
const P_BOYA = { r: "#e0562f", w: "#f2f6ff", k: "#3b3b3b" };

const LOBO = [   // lobo marino de La Isla: le pone signo menos a todo (14 × 12)
  "..............",
  "....nnnn......",
  "...nnnnnn.....",
  "...nknnkn.....",
  "...nnnnnn.....",
  "...nnkknn.....",
  "..nnnnnnnn....",
  ".nnnnnnnnnn...",
  "nnnnnnnnnnnn..",
  "nnnnnnnnnnnnn.",
  ".nnnnnnnnnnnnn",
  "..nn.......nnn",
];
const P_LOBO = { n: "#8a6f52", k: "#241a2e" };

const SURFISTA = [  // jefe de Punta Hermosa: el campeón que no sabe medir su propia ola (20 × 16)
  ".......kkkkk........",
  "......kkkkkkk.......",
  "......ccccccc.......",
  "......ckcckcc.......",
  "......ccccccc.......",
  ".......ckkkc........",
  "......ccccccc.......",
  ".....aaaaaaaaa......",
  "....aaaaaaaaaaa.....",
  "....aaaaaaaaaaa.....",
  "....aaaaaaaaaaa.....",
  ".....aaaa.aaaa......",
  ".....aaaa.aaaa......",
  "....cccc...cccc.....",
  "..rrrrrrrrrrrrrrrr..",
  "...rrrrrrrrrrrrrr...",
];
const P_SURFISTA = { k: "#3b2a1a", c: "#e8b98d", a: "#2f7fc4", r: "#e8c15a" };

const LANCHA = [   // lancha de pesca de la caleta: el bien de todos los días (14 × 12)
  "..............",
  "......k.......",
  "......k.......",
  "......k.......",
  "..cccccccccc..",
  ".cccccccccccc.",
  ".cwwwwwwwwwwc.",
  ".cccccccccccc.",
  "..cccccccccc..",
  "...cccccccc...",
  "....cccccc....",
  "..............",
];
const P_LANCHA = { c: "#3f9d55", w: "#f2f6ff", k: "#5b4630" };

const YATE = [   // yate del club: el bien de lujo que solo aparece con más ingreso (16 × 12)
  "................",
  ".........ww.....",
  "........wwww....",
  ".......wwwwww...",
  "....wwwwwwwwww..",
  "..wwwwwwwwwwwww.",
  ".wwwwwwwwwwwwwww",
  ".bbbbbbbbbbbbbbb",
  ".wwwwwwwwwwwwww.",
  "..wwwwwwwwwwww..",
  "...wwwwwwwwww...",
  "................",
];
const P_YATE = { w: "#f2f6ff", b: "#2f6f9e" };

const CHITA = [   // chita de la caleta: confunde el ingreso con el precio (14 × 12)
  "..............",
  "..............",
  "k....gggggg...",
  "kk..gggggggggg",
  "kkkggggggggggg",
  "kkkkgggwggggg.",
  "kkkkgggggggggg",
  "kkkggggggggggg",
  "kk..gggggggggg",
  "k....gggggg...",
  "..............",
  "..............",
];
const P_CHITA = { g: "#5b7a8f", k: "#3b4a5c", w: "#f2f6ff" };

const PATRON = [  // jefe de Pucusana: el patrón que no sabe clasificar sus propios bienes (20 × 16)
  "......kkkkkkkk......",
  ".....kkkkkkkkkk.....",
  "....kkkkkkkkkkkk....",
  "......cccccccc......",
  ".....cccccccccc.....",
  ".....cckkcckkcc.....",
  ".....cccccccccc.....",
  "......cckkkkcc......",
  ".....cccccccccc.....",
  "....wwwwwwwwwwww....",
  "...wwwwwwwwwwwwww...",
  "...wwwbbbbbbwwwww...",
  "...wwwwwwwwwwwwww...",
  "...nnnn......nnnn...",
  "...nnnn......nnnn...",
  "..kkkkk....kkkkk....",
];
const P_PATRON = { k: "#2c3a4a", c: "#c99a6a", w: "#f2f6ff", b: "#2f6f9e", n: "#3b4a5c" };

const MANIQUI = [   // maniquí de la vereda de Gamarra: todos copian el mismo modelo (12 × 12)
  "....kkkk....",
  "...kkkkkk...",
  "....kkkk....",
  "......k.....",
  "..rrrrrrrr..",
  ".rrrrrrrrrr.",
  ".rrrrrrrrrr.",
  ".rrrrrrrrrr.",
  "..rrrrrrrr..",
  "...kkkkkk...",
  "...kk..kk...",
  "...kk..kk...",
];
const P_MANIQUI = { k: "#8a7a6a", r: "#d0486a" };

const CARRETE = [   // carrete de hilo: no va solo, va con la aguja (12 × 12)
  "............",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "...cccccc...",
  "...cccccc...",
  "...cccccc...",
  "...cccccc...",
  "...cccccc...",
  "...cccccc...",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "............",
];
const P_CARRETE = { w: "#e0d4b8", c: "#3f8fc4" };

const TIJERA = [   // tijera de cortador: le corta el signo a la elasticidad (13 × 12)
  ".............",
  "kk.........kk",
  ".kk.......kk.",
  "..kk.....kk..",
  "...kk...kk...",
  "....kk.kk....",
  ".....kkk.....",
  "....yy.yy....",
  "...yy...yy...",
  "..yy.....yy..",
  "..yy.....yy..",
  "...yy...yy...",
];
const P_TIJERA = { k: "#b8c0c8", y: "#e0562f" };

const JALADOR = [  // jefe de La Victoria: el jalador que te mete a cualquier galería (20 × 16)
  "......kkkkkkkk......",
  ".....kkkkkkkkkk.....",
  "......cccccccc......",
  "......ckcckcc.......",
  "......cccccccc......",
  ".......ckkkc........",
  "......cccccccc......",
  "...y..aaaaaaaa..y...",
  "..yy.aaaaaaaaaa.yy..",
  "...y.aaaaaaaaaa.y...",
  ".....aaaaaaaaaa.....",
  ".....aaaaaaaaaa.....",
  ".....nnnn.nnnn......",
  ".....nnnn.nnnn......",
  ".....nnnn.nnnn......",
  "....kkkkk.kkkkk.....",
];
const P_JALADOR = { k: "#241a2e", c: "#c99a6a", a: "#e0562f", n: "#2f3a56", y: "#e8c15a" };

const ITEM_CEVICHE = [   // plato de ceviche: una vida más
  "............",
  "....gg......",
  "...ggg......",
  "..wwwwwwww..",
  ".wwrrwwrrww.",
  "wwwwwwwwwwww",
  "wwwwwwwwwwww",
  ".wwwwwwwwww.",
  "..wwwwwwww..",
  "...YYYYYY...",
  "............",
  "............",
];
const ITEM_RAYO = [      // chicha energética: velocidad por unos segundos
  "......yy....",
  ".....yyy....",
  "....yyy.....",
  "...yyyy.....",
  "..yyyyyyy...",
  ".....yyy....",
  "....yyy.....",
  "...yyy......",
  "..yyy.......",
  ".yy.........",
  "............",
  "............",
];
const ITEM_FOCO = [      // pista para usar en una pregunta
  "....wwww....",
  "..wwyyyyww..",
  ".wyyyyyyyyw.",
  ".wyyyyyyyyw.",
  ".wyyyyyyyyw.",
  "..wyyyyyyw..",
  "...wyyyyw...",
  "....kkkk....",
  "....wwww....",
  "....kkkk....",
  ".....kk.....",
  "............",
];
const MOTOTAXI = [   // torito: el vehículo del primer distrito (24 × 14)
  ".......rrrrrrrrrr.......",
  "......rrrrrrrrrrrr......",
  "......RRRRRRRRRRRR......",
  "......r..........r......",
  "...mmmm..........r......",
  "..mvvvm..........r......",
  "..mvvvmmmmmmmmmmmm......",
  "..mmmmmmmmmmmmmmmm......",
  "..mmmmmmmmmmmmmmmm......",
  "...kk........kk.........",
  "..kkkk......kkkk........",
  "..kkkk......kkkk........",
  "...kk........kk.........",
  "........................",
];
const P_MOTO = { r: "#ff5470", R: "#c2264a", m: "#4a5568", v: "#dff4ff", k: "#241a2e", y: "#ffd166" };

const LIMOSINA = [   // para los distritos más pitucos (32 × 12)
  "........kkkkkkkkkkkkkk..........",
  "......kkvvkkvvkkvvkkkk..........",
  "....kkkkkkkkkkkkkkkkkkkk........",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkk....",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkky..",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKKKy..",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
  "..nnn................nnn........",
  ".nnnnn..............nnnnn.......",
  ".nnwnn..............nnwnn.......",
  ".nnnnn..............nnnnn.......",
  "..nnn................nnn........",
];
const P_LIMO = { k: "#20202e", K: "#12121c", v: "#9fd6f5", y: "#ffd166", w: "#ffffff", n: "#2c2c3a" };

const TAXI = [   // el taxi amarillo de toda la vida (22 × 12)
  "......yyyyyyy.........",
  ".....yvvvvvvy.........",
  "....yyvvvvvvyy........",
  "..yyyyyyyyyyyyyyyy....",
  ".yyyyyyyyyyyyyyyyyy...",
  ".yyyyyyyyyyyyyyyyyy...",
  ".kyyyyyyyyyyyyyyyyk...",
  "..kkk........kkk......",
  ".kkkkk......kkkkk.....",
  ".kkwkk......kkwkk.....",
  ".kkkkk......kkkkk.....",
  "..kkk........kkk......",
];
const P_TAXI = { y: "#ffc93c", v: "#dff4ff", k: "#241a2e", w: "#ffffff" };

const BUS = [   // la combi que se lo lleva al siguiente distrito (24 × 14)
  "...cccccccccccccccccc...",
  "..cccccccccccccccccccc..",
  "..cvvvvcvvvvcvvvvcvvvc..",
  "..cvvvvcvvvvcvvvvcvvvc..",
  "..cccccccccccccccccccc..",
  "..cyyccccccccccccccyyc..",
  "..cccccccccccccccccccc..",
  "..crrccccccccccccccrrc..",
  "..CCCCCCCCCCCCCCCCCCCC..",
  "..CCwwCCCCCCCCCCwwCCCC..",
  "...kkk........kkk.......",
  "...kkk........kkk.......",
  "....k..........k........",
  "........................",
];
const P_BUS = { c: "#38bdf8", C: "#0e7fb8", v: "#dff4ff", k: "#241a2e", y: "#ffd166", w: "#ffffff", r: "#ff5470" };

const BANDERA = [   // checkpoint (12 × 16)
  "..bggggggg..",
  "..bgggggg...",
  "..bggggg....",
  "..bgggg.....",
  "..bggg......",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  ".bbb........",
  "bbbbb.......",
];
const META = [      // arco de meta (16 × 16)
  "rrrrrrrrrrrrrrrr",
  "rwwwwwwwwwwwwwwr",
  "rwrrrrrrrrrrrrwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
];

const PERCHA = [   // la percha de la galería: cree que lo que ganó es lo que pagó (14 × 12)
  "..............",
  "......kk......",
  ".....k..k.....",
  "......kk......",
  ".kkkkkkkkkkkk.",
  "rrrr......rrrr",
  "rrrrrrrrrrrrrr",
  ".rrrrrrrrrrrr.",
  ".rrrrrrrrrrrr.",
  ".rrrrrrrrrrrr.",
  ".rrrr....rrrr.",
  "..............",
];
const P_PERCHA = { k: "#8a8a90", r: "#c2264a" };

const CAJA = [   // la caja de más de Mesa Redonda: la unidad que ya nadie quiere (13 × 12)
  ".............",
  ".............",
  "..mmmmmmmmm..",
  ".mmmmmmmmmmm.",
  ".mmmwwwwwmmm.",
  ".mmmwwwwwmmm.",
  ".mmmmmmmmmmm.",
  ".mmmmkkkmmmm.",
  ".mmmmmmmmmmm.",
  "..mmmmmmmmm..",
  ".............",
  ".............",
];
const P_CAJA = { m: "#c9945c", w: "#e8c99c", k: "#7a5c3a" };

const ETIQUETA = [   // la etiqueta de precio: confunde la máxima con la mínima (13 × 12)
  ".............",
  "....kk.......",
  "...kyyk......",
  "..kyyyyk.....",
  ".kyywyyyk....",
  ".kyyyyyyyk...",
  ".kyyyyyyyyk..",
  ".kyyyyyyyyyk.",
  "..kyyyyyyyk..",
  "...kkkkkkk...",
  ".............",
  ".............",
];
const P_ETIQUETA = { k: "#8a6a2c", y: "#e8c15a", w: "#f2ead8" };

const REGATEADOR = [  // jefe del Cercado: el que baja el precio justo cuando falta producto (20 × 16)
  "......kkkkkk........",
  ".....kkkkkkkk.......",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cmmmmc........",
  ".....rrrrrrrr.......",
  "....rrrrrrrrrr..ww..",
  "...rrrrrrrrrrr..ww..",
  "...rrrrrrrrrrr..ww..",
  "...rrrrrrrrrrr..ww..",
  "...nnnnnnnnnn.......",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..kkkkk..kkkkk......",
  "....................",
];
const P_REGATEADOR = { k: "#241a2e", c: "#d9a679", m: "#5c4632", r: "#3f8f9d", n: "#3b3550", w: "#f2ead8" };

const GARITA = [   // la caseta del peaje: cree que paga aquel a quien se lo cobran (13 × 12)
  ".............",
  "..rrrrrrrrr..",
  ".rrrrrrrrrrr.",
  "..mmmmmmmmm..",
  "..mwwwwwwwm..",
  "..mwwwwwwwm..",
  "..mwwwwwwwm..",
  "..mmmmmmmmm..",
  "..mmmmmmmmm..",
  "..mmmmmmmmm..",
  "..kkkkkkkkk..",
  ".............",
];
const P_GARITA = { r: "#c2264a", m: "#e0d4bc", w: "#7fb0cc", k: "#5c5c66" };

const BARRERA = [   // la tranquera del peaje: al gravar le tuerce la pendiente (14 × 12)
  "..............",
  "..............",
  "rrwwrrwwrrwwrr",
  "rrwwrrwwrrwwrr",
  "......kk......",
  "......kk......",
  "......kk......",
  "......kk......",
  "......kk......",
  ".....kkkk.....",
  ".....kkkk.....",
  "..............",
];
const P_BARRERA = { r: "#c2264a", w: "#f2f6ff", k: "#5c5c66" };

const TICKET = [   // el ticket del peaje: pone el precio de compra abajo (13 × 12)
  ".............",
  ".............",
  ".wwwwwwwwwww.",
  ".wkkkkkkkkkw.",
  ".wwwwwwwwwww.",
  ".wkkkkkkrrrw.",
  ".wwwwwwwwwww.",
  ".wkkkkkwwwww.",
  ".wwwwwwwwwww.",
  ".w.w.w.w.w.w.",
  ".............",
  ".............",
];
const P_TICKET = { w: "#f2ead8", k: "#5c5c66", r: "#c2264a" };

const COBRADOR = [  // jefe de Puente Piedra: jura que el impuesto se parte mitad y mitad (20 × 16)
  "......kkkkkk........",
  ".....kkkkkkkk.......",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cmmmmc........",
  ".....nnnnnnnn.......",
  "....nnaaaaaann..cc..",
  "...nnnaaaaaannn.cc..",
  "...nnnaaaaaannn.cc..",
  "...nnnaaaaaannn.....",
  "...nnnnnnnnnnn......",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..kkkkk..kkkkk......",
  "....................",
];
const P_COBRADOR = { k: "#241a2e", c: "#d9a679", m: "#5c4632", n: "#3b4a5e", a: "#ff8c1a" };

const VALE = [   // el vale del subsidio: cree que el beneficiado es el del papelito (13 × 12)
  ".............",
  ".............",
  ".wwwwwwwwwww.",
  ".wgggggggggw.",
  ".wgwwwwwwwgw.",
  ".wgwwrrrwwgw.",
  ".wgwwrrrwwgw.",
  ".wgwwwwwwwgw.",
  ".wgggggggggw.",
  ".wwwwwwwwwww.",
  ".w.w.w.w.w.w.",
  ".............",
];
const P_VALE = { w: "#f2ead8", g: "#3f8f55", r: "#c2264a" };

const CUCHARON = [   // el cucharón de la olla común: sirve los precios al revés (14 × 12)
  "..............",
  "..............",
  "..........kk..",
  ".........kk...",
  "........kk....",
  ".......kk.....",
  "..www.kk......",
  ".wwwwwk.......",
  "wwwwwww.......",
  ".wwwww........",
  "..www.........",
  "..............",
];
const P_CUCHARON = { k: "#3b2a1a", w: "#8f959c" };

const PLATO = [   // el plato servido: jura que si el Estado regala, no se pierde nada (13 × 12)
  ".............",
  "...v..v..v...",
  "..v..v..v....",
  ".............",
  "..rrrrrrrrr..",
  ".krrrrrrrrrk.",
  "kkwwwwwwwwwkk",
  "kwwwwwwwwwwwk",
  ".kwwwwwwwwwk.",
  "..kwwwwwwwk..",
  "...kkkkkkk...",
  ".............",
];
const P_PLATO = { w: "#e8e2d2", r: "#c96a1c", v: "#c4d4dc", k: "#5c5c66" };

const COCINERA = [  // jefa de Comas: reparte el subsidio mitad y mitad sin mirar elasticidades (20 × 16)
  "......ppppp.........",
  ".....ppppppp........",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cmmmmc........",
  ".....vvvvvvvv.......",
  "....vvvvvvvvvv......",
  "...vvvwwwwwwvvv.....",
  "...vvvwwwwwwvvv.....",
  "...vvvwwwwwwvvv.....",
  "...vvvvvvvvvvvv.....",
  "...vvvv..vvvv.......",
  "...vvvv..vvvv.......",
  "..kkkkk..kkkkk......",
  "....................",
];
const P_COCINERA = { p: "#c2264a", c: "#d9a679", k: "#241a2e", m: "#5c4632", v: "#3f8f9d", w: "#f2ead8" };

const MANTA = [   // la manta del vendedor de la cachina: cree que poner el precio bajo trae producto (14 × 12)
  "..............",
  "..............",
  "...rr...cc....",
  "..rrrr.cccc...",
  "..rrrr.cccc...",
  ".wwwwwwwwwwww.",
  "wwwwwwwwwwwwww",
  "wwkkwwkkwwkkww",
  "wwwwwwwwwwwwww",
  ".wwwwwwwwwwww.",
  "..............",
  "..............",
];
const P_MANTA = { w: "#c2264a", k: "#8a1c38", r: "#e8c15a", c: "#3f8f9d" };

const ESTANTE = [   // el estante vacío: cuenta lo que la gente quería, no lo que hay (13 × 12)
  ".............",
  "..mmmmmmmmm..",
  "..mkkkkkkkm..",
  "..mmmmmmmmm..",
  "..mkkkkkkkm..",
  "..mkkkkkkkm..",
  "..mmmmmmmmm..",
  "..mkkkkkkkm..",
  "..mkkkkkkkm..",
  "..mmmmmmmmm..",
  "..m.......m..",
  ".............",
];
const P_ESTANTE = { m: "#a8763f", k: "#3b2a1a" };

const CARTEL = [   // el cartel del tope: pone un máximo por encima del equilibrio (14 × 12)
  "..............",
  ".wwwwwwwwwwww.",
  ".wkkkkkkkkkkw.",
  ".wkwwwwwwwwkw.",
  ".wkwrrwrrwrkw.",
  ".wkwrrwrrwrkw.",
  ".wkwwwwwwwwkw.",
  ".wkkkkkkkkkkw.",
  ".wwwwwwwwwwww.",
  "......mm......",
  "......mm......",
  "..............",
];
const P_CARTEL = { w: "#f2ead8", k: "#2e3238", r: "#c2264a", m: "#8a7460" };

const REVENDEDOR = [  // jefe del Rímac: el que revende al precio del mercado negro (20 × 16)
  "......kkkkkkk.......",
  ".....kkkkkkkkk......",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cmmmmc........",
  ".....nnnnnnnn.......",
  "....nnnnnnnnnn.gg...",
  "...nnnnnnnnnnn.gg...",
  "...nnnnnnnnnnn.gg...",
  "...nnnnnnnnnnn......",
  "...nnnnnnnnnnn......",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..kkkkk..kkkkk......",
  "....................",
];
const P_REVENDEDOR = { k: "#241a2e", c: "#c9945c", m: "#3b2a1a", n: "#5c3d6b", g: "#3f8f55" };

const RELOJ = [   // el reloj marcador de Vitarte: cree que un sueldo más alto llena la planta (14 × 14)
  "..............",
  "...kkkkkkkk...",
  "..kkkkkkkkkk..",
  "..kkwwwwwwkk..",
  "..kwwwwwwwwk..",
  "..kwwwwdwwwk..",
  "..kwwwddwwwk..",
  "..kwwwdrrrwk..",
  "..kwwwwwwwwk..",
  "..kwwwwwwwwk..",
  "..kkwwwwwwkk..",
  "..kkkkkkkkkk..",
  "...kyyyyyyk...",
  "....yyyyyy....",
];
const P_RELOJ = { k: "#3a4450", w: "#f2ead8", d: "#2e3238", r: "#c2264a", y: "#e8c15a" };

const TELAR = [   // el telar de Tejidos Vitarte: teje la misma trama para toda política (14 × 12)
  "..............",
  ".mmmmmmmmmmmm.",
  ".mkkkkkkkkkkm.",
  ".mtktktktktkm.",
  ".mtktktktktkm.",
  ".mrrrrrrrrrrm.",
  ".mrrrrrrrrrrm.",
  ".mtktktktktkm.",
  ".mkkkkkkkkkkm.",
  ".mmmmmmmmmmmm.",
  "..m........m..",
  "..m........m..",
];
const P_TELAR = { m: "#a8763f", k: "#3b2a1a", t: "#f2ead8", r: "#c2264a" };

const PLANILLA = [   // la planilla de un solo objetivo: firma la política que cumple uno y se olvida del resto (13 × 12)
  ".............",
  "....ggggg....",
  "..mmmmmmmmm..",
  "..mwwwwwwwm..",
  "..mwkkkkwwm..",
  "..mwkkwwwwm..",
  "..mwkkkkkwm..",
  "..mwwwwwwwm..",
  "..mwkkkwwwm..",
  "..mwkkkkkwm..",
  "..mwrrrrwwm..",
  "..mmmmmmmmm..",
];
const P_PLANILLA = { m: "#a8763f", g: "#8a9099", w: "#f2ead8", k: "#2e3238", r: "#c2264a" };

const MINISTRO = [  // jefe de Ate: trae dos medidas en la mano y recomienda una sin compararlas (20 × 16)
  ".....kkkkkkk........",
  "....kkkkkkkkk.......",
  "....ckkkkkkkc.......",
  "....cckkcckkc.......",
  "....cccccccc........",
  ".....cwwwwc.........",
  "....nnwwwwnn........",
  ".yynnnnwwnnnngg.....",
  ".yynnnnrnnnnngg.....",
  ".yynnnnrnnnnngg.....",
  "...nnnnrnnnnn.......",
  "....nnnnnnnnn.......",
  "....nnnn.nnnn.......",
  "....nnnn.nnnn.......",
  "...kkkkk.kkkkk......",
  "....................",
];
const P_MINISTRO = { k: "#241a2e", c: "#c9945c", n: "#2e3a52", w: "#f2ead8", r: "#c2264a", y: "#e8c15a", g: "#cfd6dc" };

const HITO = [   // el hito fronterizo: no sabe que la elasticidad 1 es la frontera entre elástico e inelástico (13 × 14)
  ".............",
  "....kkkkk....",
  "...kwwwwwk...",
  "...kwwwwwk...",
  "...krrrrrk...",
  "...kwwwwwk...",
  "...kwwwwwk...",
  "..kwwwwwwwk..",
  "..kwwwwwwwk..",
  "..kwwwwwwwk..",
  "..kwwwwwwwk..",
  ".kkkkkkkkkkk.",
  ".kkkkkkkkkkk.",
  ".............",
];
const P_HITO = { k: "#3a4450", w: "#f2f4f2", r: "#c2264a" };

const VAGON = [   // el vagón del tren a Arica: lleva los mismos pasajeros pase lo que pase con el precio (18 × 12)
  "..................",
  "..mmmmmmmmmmmmmm..",
  ".mmmmmmmmmmmmmmmm.",
  ".mrrrrrrrrrrrrrrm.",
  ".mrwwrwwrwwrwwrrm.",
  ".mrwwrwwrwwrwwrrm.",
  ".mrrrrrrrrrrrrrrm.",
  ".mggggggggggggggm.",
  ".mmmmmmmmmmmmmmmm.",
  "..k..kk....kk..k..",
  "..kkkkkk..kkkkkk..",
  "..kkkkkk..kkkkkk..",
];
const P_VAGON = { m: "#7a6e58", r: "#8e3b2a", w: "#cfe0e8", g: "#e8c15a", k: "#2e2620" };

const ACEITUNA = [   // la aceituna de Tacna: se queda con el signo menos y compara las elasticidades mal (12 × 13)
  "............",
  "....vvv.....",
  "...vv.......",
  "..oooooo....",
  ".oooooooo...",
  "oooooooooo..",
  "ooookkooooo.",
  "ooookkooooo.",
  "oooooooooo..",
  ".oooooooo...",
  "..oooooo....",
  "............",
  "............",
];
const P_ACEITUNA = { o: "#4a5a2e", k: "#2a3018", v: "#6b8f3c" };

const ADUANERO = [  // jefe de Tacna: reparte la carga mitad y mitad sin mirar quién es más inelástico (20 × 16)
  ".....ggggggg........",
  "....ggggggggg.......",
  "....gggggggggg......",
  "....ccccccccc.......",
  "....cckkcckkc.......",
  ".....ccrrcc.........",
  "....nnnnnnnn........",
  "..ccnnnwwnnncc......",
  "..ccnnnwwnnncc.mm...",
  "..ccnnnnnnnncc.mm...",
  "...nnnnnnnnnn..mm...",
  "....nnnnnnnn........",
  "....nnnn.nnnn.......",
  "....nnnn.nnnn.......",
  "...kkkkk.kkkkk......",
  "....................",
];
const P_ADUANERO = { g: "#3f5f4a", c: "#c9945c", k: "#241a2e", r: "#c2264a", n: "#2f4a5e", w: "#e8c15a", m: "#b0a898" };

const ROCOTO = [   // el rocoto relleno: sigue comiendo después de saciarse y cree que la UT sigue subiendo (13 × 14)
  ".............",
  "......vv.....",
  ".....vvv.....",
  "....vvvvv....",
  "...rrrrrrr...",
  "..rrrrrrrrr..",
  ".rrrrrrrrrrr.",
  ".rrrrrrrrrrr.",
  ".rrrrrrrrrrr.",
  ".rrrrrrrrrrr.",
  "..rrrrrrrrr..",
  "...rrrrrrr...",
  "....rrrrr....",
  ".............",
];
const P_ROCOTO = { r: "#c2264a", v: "#3f8f5a" };

const SILLAR = [   // el sillar torcido: dibuja la curva de indiferencia al revés y deja que se crucen (16 × 12)
  "................",
  ".kkkkkkkkkkkkkk.",
  ".kwwwwwwwwwwwwk.",
  ".kwwwwwwwwwwwwk.",
  ".kkkkkkkkkkkkkk.",
  ".kwwwwwwwwwwwwk.",
  ".kwwwwwwwwwwwwk.",
  ".kkkkkkkkkkkkkk.",
  ".kwwwwwwwwwwwwk.",
  ".kwwwwwwwwwwwwk.",
  ".kkkkkkkkkkkkkk.",
  "................",
];
const P_SILLAR = { k: "#7a7264", w: "#f4f0e4" };

const CAMARON = [   // el camarón del Majes: confunde la pendiente de la restricción con la de la curva (16 × 12)
  "................",
  "..............nn",
  "...........nnn..",
  "....ccccccccc...",
  "...ccccccccccc..",
  "..cckcccccccc...",
  "..ccccccccc.....",
  "...cccccccc.....",
  "....ccccccc.....",
  ".....pp.pp.pp...",
  "....pp.pp.pp....",
  "................",
];
const P_CAMARON = { c: "#e8823c", k: "#2e2620", n: "#c2703c", p: "#c2703c" };

const PICANTERA = [  // jefa de Arequipa: te ofrece dos canastas y no sabe decidir cuál prefiere (20 × 16)
  ".....kkkkkkk........",
  "....kkkkkkkkk.......",
  "....ckkkkkkkc.......",
  "....cckkcckkc.......",
  "....cccccccc........",
  ".....ccrrcc.........",
  "....wwwwwwww........",
  "..ccwwwwwwwwcc......",
  ".gccwwwwwwwwccg.....",
  ".gccwwwwwwwwccg.....",
  "...wwwwwwwwww.......",
  "....wwwwwwww........",
  "....mmmm.mmmm.......",
  "....mmmm.mmmm.......",
  "...kkkkk.kkkkk......",
  "....................",
];
const P_PICANTERA = { k: "#241a2e", c: "#c9945c", r: "#c2264a", w: "#f2ead8", g: "#8a5a2e", m: "#3f6f5a" };

const SIKU = [     // el siku de dos filas: hace que la curva TOQUE la recta dos veces (16 × 14)
  "................",
  "................",
  ".cc.cc.cc.cc.cc.",
  ".kk.kk.kk.kk.kk.",
  ".rrrrrrrrrrrrrr.",
  ".kk.kk.kk.kk.kk.",
  ".kk.kk.kk.kk.kk.",
  ".wwwwwwwwwwwwww.",
  ".kk.kk.kk.kk.kk.",
  ".kk.kk.kk.kk....",
  ".kk.kk.kk.......",
  ".kk.kk..........",
  ".kk.............",
  "................",
];
const P_SIKU = { k: "#2e2438", c: "#f0c341", r: "#d8303c", w: "#f7efe0" };

const DIABLO = [   // el Diablo de la Candelaria, con los cuernos DISPAREJOS: iguala la TMgS con cualquier cosa (16 × 15)
  "..g.............",
  "..g.........g...",
  "..gg........g...",
  "...gg......gg...",
  "...pppppppppp...",
  "..pppppppppppp..",
  "..prrpppppprrp..",
  "..prrpppppprrp..",
  "..pppppppppppp..",
  "..pppkkkkkkppp..",
  "..pwkwkwkwkwkp..",
  "..pppppppppppp..",
  "...pppppppppp...",
  "....kkkkkkkk....",
  "................",
];
const P_DIABLO = { p: "#6b2f9e", g: "#f0c341", r: "#d8303c", w: "#f7efe0", k: "#1e1428" };

const CHULLO = [   // el chullo puneño: no sabe de cuál comprar más cuando la canasta no es óptima (14 × 13)
  "..............",
  "......rr......",
  ".....rrrr.....",
  "....rrrrrr....",
  "...rrwwwwrr...",
  "..rrrwwwwrrr..",
  "..rcccccccr...",
  "..rrrrrrrrrr..",
  "..rwwrrrrwwr..",
  "..rrrrrrrrrr..",
  ".rr..rrrr..rr.",
  ".rr..rrrr..rr.",
  "..............",
];
const P_CHULLO = { r: "#c2264a", w: "#f2ead8", c: "#1f7ac4" };

const TEJEDOR = [  // jefe de Puno: teje la canasta sin igualar nunca la felicidad por sol gastado (20 × 16)
  ".....rrrrrr.........",
  "....rrwwwwrr.rr.....",
  "....rrrrrrrr..rr....",
  "....rccccccr...ww...",
  "....rckccckr........",
  "....rcckkccr........",
  ".....wwwwww.........",
  "...kkwwwwwwkk.......",
  "..ckkwwwwwwkkc.yy...",
  "..ckkwwwwwwkkc.yy...",
  "...yryryryryr.......",
  "...kkkkkkkkkk.......",
  "...kkkk..kkkk.......",
  "...kkkk..kkkk.......",
  "...nnnn..nnnn.......",
  "....................",
];
const P_TEJEDOR = { r: "#c2264a", w: "#f7efe0", c: "#c9945c", k: "#1f1a24", y: "#f0c341", n: "#6b4a24" };


const RESORTE = [  // trampolín: se pisa y sale disparado mucho más alto (14 × 9)
  "..............",
  "..pppppppppp..",
  "..pppppppppp..",
  "..kkkkkkkkkk..",
  "...mmmmmmmm...",
  "....mmmmmm....",
  "...mmmmmmmm...",
  ".kkkkkkkkkkkk.",
  "..............",
];
const P_RESORTE = { p: "#e8504f", k: "#2a2438", m: "#cdd3da" };

/* =========================================================
   AYACUCHO — la danza de tijeras, los retablos y las iglesias
   blancas. El fondo es cal blanca, teja y piedra clara, así que
   acá todo va oscuro o muy saturado.
   ========================================================= */
const ARPA = [     // el arpa ayacuchana: sola no hace la danza, le falta el violín (16 × 15)
  "................",
  "............aaa.",
  "...........aaaa.",
  ".........aaaaaa.",
  ".......aaa..waa.",
  ".....aaa...wwaa.",
  "...aaa....wwwaa.",
  "..aa.....wwwwaa.",
  "..aa....wwwwwaa.",
  "..aa...wwwwwwaa.",
  "..aa..wwwwwwwaa.",
  "..aaaaaaaaaaaaa.",
  "..aaaaarraaaaaa.",
  "...aa.......aa..",
  "................",
];
const P_ARPA = { a: "#4a2e1c", w: "#f2ead8", r: "#c2264a" };

const RETABLO = [  // el retablo abierto: busca la tangencia donde la curva es una esquina (16 × 14)
  "................",
  "..bbbbbbbbbbbb..",
  "..bwwwbbbbwwwb..",
  "..bwyywbbwyywb..",
  "..bwwwwbbwwwwb..",
  "..bwrrwbbwrrwb..",
  "..bwwwwbbwwwwb..",
  "..bwyywbbwyywb..",
  "..bwwwwbbwwwwb..",
  "..bwrrwbbwrrwb..",
  "..bwwwwbbwwwwb..",
  "..bbbbbbbbbbbb..",
  "...bb......bb...",
  "................",
];
const P_RETABLO = { b: "#2f4f9e", w: "#f2ead8", y: "#e8c15a", r: "#d8303c" };

const HUAMANGA = [   // la piedra de Huamanga tallada: no cruza los números de la propiedad del infiel (14 × 12)
  "..............",
  "....pppppp....",
  "...pppppppp...",
  "..ppkppppkpp..",
  "..pppppppppp..",
  "..ppkkkkkkpp..",
  "..pppppppppp..",
  "...pppppppp...",
  "...pkkkkkkp...",
  "...pppppppp...",
  "....pppppp....",
  "..............",
];
const P_HUAMANGA = { p: "#d3808f", k: "#4a2a34" };

const ARCO = [     // el arco de piedra: en sustitutos se va por el más barato y no por el que rinde más (18 × 13)
  "..................",
  ".....aaaaaaaa.....",
  "...aaaaaaaaaaaa...",
  "..aaaayyyyaaaaaa..",
  "..aaaa......aaaa..",
  "..aaa........aaa..",
  "..aaa........aaa..",
  "..aaa........aaa..",
  "..aaa........aaa..",
  "..aaa........aaa..",
  ".aaaa........aaaa.",
  ".aaaa........aaaa.",
  "..................",
];
const P_ARCO = { a: "#5a4a3a", y: "#e8c15a" };

const CIRIO = [    // el cirio morado de la procesión: con curvas horizontales jura que se maximiza en el eje X (12 × 16)
  "............",
  ".....ff.....",
  "....ffff....",
  ".....ff.....",
  "......f.....",
  "....wwww....",
  "....mmmm....",
  "....mmmm....",
  "....mmmm....",
  "....mwwm....",
  "....mmmm....",
  "....mmmm....",
  "....mmmm....",
  "...kkkkkk...",
  "...kkkkkk...",
  "............",
];
const P_CIRIO = { f: "#f0a02c", w: "#f7efe0", m: "#6b2f9e", k: "#3b2a1a" };

const DANZANTE = [ // jefe de Ayacucho: baila con LAS DOS hojas, que es lo que hace que la tijera suene (20 × 17)
  "......mmmmmm........",
  ".....mmmmmmmm.......",
  ".....myyyyyym.......",
  "......ssssss........",
  "......skssks........",
  "......ssssss........",
  ".......srrs.........",
  "....rrrrrrrrrr..hh..",
  "...ryyrrrrrryyr.hh..",
  "...rrrrrrrrrrrrhh...",
  "...ryyrrrrrryyrh....",
  "....rrrrrrrrrr......",
  "....yyyyyyyyyy......",
  "....rrrr..rrrr......",
  "....rrrr..rrrr......",
  "...kkkkk..kkkkk.....",
  "....................",
];
const P_DANZANTE = { m: "#2f4f9e", y: "#e8c15a", s: "#c9945c", k: "#241a2e", r: "#c2264a", h: "#8a94a4" };

/* =========================================================
   HUANCAYO — la Feria Dominical de la Calle Real y el valle
   del Mantaro. El fondo son chacras verdes y ocres, eucaliptos
   y tejado, así que acá todo va oscuro o muy saturado.
   ========================================================= */
const MATE = [     // el mate burilado a medio grabar: no termina de identificar qué preferencia tiene el consumidor (14 × 14)
  "..............",
  ".....kkkk.....",
  ".....kkkk.....",
  "....mmmmmm....",
  "..mmmmmmmmmm..",
  ".mmmmmmmmmmmm.",
  ".mwwmwwmwwmwm.",
  ".mmmmmmmmmmmm.",
  ".mwmwwmwwmwwm.",
  ".mmmmmmmmmmmm.",
  ".mmmmmmmmmmmm.",
  "..mmmmmmmmmm..",
  "....mmmmmm....",
  "..............",
];
const P_MATE = { m: "#5a3a1c", w: "#f2e2c4", k: "#3b2a14" };

const PAPA = [     // la papa nativa: le aplica al caso típico la recetita de los atípicos, y al revés (14 × 11)
  "..............",
  "...pppppp.....",
  "..pppppppppp..",
  ".pppyppppyppp.",
  ".pppppppppppp.",
  "pppppppppppppp",
  "pppyppppppyppp",
  ".pppppppppppp.",
  "..pppppppppp..",
  "...pppppp.....",
  "..............",
];
const P_PAPA = { p: "#5a2f5e", y: "#e0b23c" };

const TREN = [     // el Tren Macho: ve que la TMgS no calza con el ratio y no sabe para qué lado moverse (20 × 12)
  "....................",
  "...kk...............",
  "...kk...............",
  "..kkkk..............",
  "..gggggggggggggg....",
  "..gwwgggwwgggggg....",
  "..gggggggggggggg....",
  ".rrrrrrrrrrrrrrrr...",
  ".rrrrrrrrrrrrrrrr...",
  "..kk..kk..kk..kk....",
  "..kk..kk..kk..kk....",
  "....................",
];
const P_TREN = { g: "#1f5a3a", w: "#f2ead8", r: "#b0202c", k: "#241a2e" };

const TORRE = [    // la torre de arcilla de Torre Torre: jura que dos canastas con distinta utilidad están en la misma curva (12 × 16)
  "............",
  "....tttt....",
  "....tttt....",
  "...tttttt...",
  "...dddddd...",
  "...tttttt...",
  "..tttttttt..",
  "..tttttttt..",
  "..dddddddd..",
  "..tttttttt..",
  ".tttttttttt.",
  ".tttttttttt.",
  ".dddddddddd.",
  "tttttttttttt",
  "tttttttttttt",
  "............",
];
const P_TORRE = { t: "#c4562e", d: "#8f3a20" };

const TRUCHA = [   // la trucha del Mantaro: cuando la TMgS empata con el ratio, jura que hay una sola canasta óptima (18 × 10)
  "..................",
  ".....ffffff.......",
  "...ffffffffff...t.",
  "..fflfffffffff.tt.",
  ".ffrrrrrrrrrffffft",
  ".fffffffffffffffft",
  "..ffffffffffff.tt.",
  "...ffffffffff...t.",
  ".....ffffff.......",
  "..................",
];
const P_TRUCHA = { f: "#6b8a9e", l: "#f7efe0", r: "#e0607a", t: "#4f6b7a" };

const CASERITA = [ // jefa de Huancayo: te arma la canasta a ojo y recién al final revisa si era la que más te convenía (18 × 17)
  "....kkkkkkkk......",
  "..kkkkkkkkkkkk....",
  "....ssssssss......",
  "...nsksssksn......",
  "...nssmmmmssn.....",
  "...nssssssssn.....",
  "....wwwwwwww......",
  "..mmwwwwwwwwmm....",
  "..mmmmmmmmmmmm....",
  "..mmyymmmmyymm....",
  "..mmmmmmmmmmmm....",
  "...wwwwwwwwww.....",
  "..pppppppppppp....",
  ".pppppppppppppp...",
  ".pppppppppppppp...",
  "...kkkk..kkkk.....",
  "..................",
];
const P_CASERITA = { k: "#241a2e", s: "#c9945c", n: "#3b2416", m: "#c2265e", y: "#e8c15a", w: "#f7efe0", p: "#2f3a5e" };

/* =========================================================
   PARÍS — la boulangerie del barrio, los techos de zinc y el
   Sena. El fondo es piedra clara, zinc gris y toldo, así que
   acá todo va oscuro o muy saturado.
   ========================================================= */
const HARINA = [   // el saco de harina: cree que los ingredientes son insumos, cuando son productos intermedios (14 × 14)
  "..............",
  ".....kkkk.....",
  "....kjjjjk....",
  "...kjjjjjjk...",
  "..kjjjjjjjjk..",
  ".kjjjjjjjjjjk.",
  ".kjrrrrrrrrjk.",
  ".kjrwwwwwwrjk.",
  ".kjrrrrrrrrjk.",
  ".kjjjjjjjjjjk.",
  ".kjjjjjjjjjjk.",
  ".kjjjjjjjjjjk.",
  "..kkjjjjjjkk..",
  "...kkkkkkkk...",
];
const P_HARINA = { j: "#cdae76", k: "#4a3a1e", r: "#c2264a", w: "#f2e8d2" };

const COFRE = [    // el cofre de monedas: cree que el capital es el dinero y no las máquinas (16 × 12)
  "................",
  "...mmmmmmmmmm...",
  "..mmmmmmmmmmmm..",
  "..mmyyyyyyyymm..",
  "..mmmmmmmmmmmm..",
  ".mmmmmmmmmmmmmm.",
  ".mmyymmmmmmyymm.",
  ".mmmmmmkkmmmmmm.",
  ".mmmmmmkkmmmmmm.",
  ".mmyymmmmmmyymm.",
  ".mmmmmmmmmmmmmm.",
  "................",
];
const P_COFRE = { m: "#7a4a24", y: "#e8c15a", k: "#2a1a10" };

const BOINA = [    // la boina del «más capacitado»: los insumos son homogéneos, no hay obrero mejor que otro (16 × 10)
  "................",
  "......rr........",
  ".....rrrr.......",
  "...rrrrrrrr.....",
  "..rrrrrrrrrrr...",
  ".rrrrrrrrrrrrr..",
  ".rrrrrrrrrrrrr..",
  "..kkkkkkkkkkk...",
  "................",
  "................",
];
const P_BOINA = { r: "#2f3f7a", k: "#1a2042" };

const CROISSANT = [ // el croissant del primer tramo: sigue produciendo con el horno a medio usar (18 × 12)
  "..................",
  ".....ccccccc......",
  "...ccccccccccc....",
  "..cccwwcccwwccc...",
  ".ccccccccccccccc..",
  "ccccccccccccccccc.",
  "cccc.........cccc.",
  "ccc...........ccc.",
  ".cc............cc.",
  "..c............c..",
  "..................",
  "..................",
];
const P_CROISSANT = { c: "#d9933c", w: "#f6e2bc" };

const GARGOLA = [  // la gárgola de la catedral: jura que siempre hay que producir en el Qmáx (18 × 13)
  "..................",
  "...dd........dd...",
  "..dggd......dggd..",
  "..dgggd....dgggd..",
  "...dggggggggggd...",
  "...dggyggggyggd...",
  "...dggggggggggd...",
  "....dgkkkkkkgd....",
  "....dggggggggd....",
  ".....dggggggd.....",
  "....dd......dd....",
  "...dd........dd...",
  "..................",
];
const P_GARGOLA = { g: "#9a9382", d: "#5f5a4c", y: "#f0a81e", k: "#2e2a23" };

const CHEF = [     // jefe de París: mete más panaderos de los que caben y la producción le empieza a bajar (18 × 17)
  ".....owwwwwwo.....",
  "....owwwwwwwwo....",
  "....owwwwwwwwo....",
  "....oowwwwwwoo....",
  "......ssssss......",
  "......sksskss.....",
  "......ssmmss......",
  ".......ssss.......",
  "....owwwwwwwwo....",
  "...owwwwwwwwwwo...",
  "..oswwwwwwwwwwso..",
  "..oswwwwkkwwwwso..",
  "...owwwwkkwwwwo...",
  "....owwwwwwwwo....",
  "....orrrrrrrro....",
  "....jjjj..jjjj....",
  "...kkkkk..kkkkk...",
];
const P_CHEF = { w: "#f4f1e8", s: "#d9a273", k: "#241a2e", m: "#8a3a2e", r: "#c2264a", j: "#3b3630", o: "#3a3028" };

const METRO = [    // el vagón del Métro de París, con su librea verde y su rótulo esmaltado (32 × 14)
  "...gggggggggggggggggggggggggg...",
  "..gggggggggggggggggggggggggggg..",
  ".gggwwwwwwwwwwwwwwwwwwwwwwwwggg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwwwwwwwwwwwwwwwwwwwwwwwwwwgg.",
  ".gggggggggggggggggggggggggggggg.",
  ".ggggyyyyyggggggggggggyyyyygggg.",
  ".gggggggggggggggggggggggggggggg.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  "...kkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "....kk..kk............kk..kk....",
  "................................",
];
const P_METRO = { g: "#2f6b4a", w: "#f2efe4", b: "#44586a", y: "#e8c15a", k: "#2a2620" };

/* =========================================================
   JAPÓN — el Fuji, el torii en el agua, la pagoda y los cerezos.
   El fondo es cielo rosado, nieve blanca, bermellón y sakura, así
   que acá los bichos van en ÍNDIGO, tinta negra y oro viejo. Ningún
   bicho puede ser bermellón ni rosa, que se perderían.
   ========================================================= */
const KOINOBORI = [    // la carpa de viento: no sabe cuándo la función pasa de largo a corto plazo (18 × 12)
  "..................",
  "....iiiiiiiiii....",
  "..iiiiiiiiiiiiii..",
  ".iikiiiiiiiiiiiii.",
  "iiokiiiiiiiiiiiiii",
  "iiiiiiiiiiiiiiiiii",
  "iiokiiiiiiiiiiiiii",
  ".iikiiiiiiiiiiiii.",
  "..iiiiiiiiiiiiii..",
  "....iiiiiiiiii....",
  "..................",
  "..................",
];
const P_KOINOBORI = { i: "#2b3f7a", k: "#141a2e", o: "#e0b24a" };

const ABANICO = [      // el abanico del exponente: no sabe qué rendimiento le toca a cada potencia de L (18 × 13)
  "..................",
  ".....oooooooo.....",
  "...oooooooooooo...",
  "..oookoookoookoo..",
  ".oookoookoookoooo.",
  "ooookoookoookooooo",
  "ooookoookoookooooo",
  ".oookoookoookoooo.",
  "..oookoookoookoo..",
  "...oooooooooooo...",
  ".....kkkkkkkk.....",
  ".......kkkk.......",
  "..................",
];
const P_ABANICO = { o: "#d9a93c", k: "#3a2a1c" };

const DARUMA = [       // el daruma de un solo ojo: solo ve una partecita de la curva y cree que es toda (14 × 15)
  "..............",
  "....iiiiii....",
  "..iiiiiiiiii..",
  ".iiiiiiiiiiii.",
  ".iiwwiiiiwwii.",
  ".iwwkwiiwwwwi.",
  ".iiwwiiiiwwii.",
  ".iiiiikkiiiii.",
  ".iiiikkkkiiii.",
  "iiiiiiiiiiiiii",
  "iiiiiiiiiiiiii",
  ".iiiiiiiiiiii.",
  "..iiiiiiiiii..",
  "....iiiiii....",
  "..............",
];
const P_DARUMA = { i: "#2b3f7a", w: "#f2efe4", k: "#141a2e" };

const LINTERNA = [     // el farol de piedra: cree que el rendimiento constante es un caso normal (14 x 15)
  "..............",
  "....kkkkkk....",
  "...kkkkkkkk...",
  "..kkkkkkkkkk..",
  ".kkkkkkkkkkkk.",
  "....kkkkkk....",
  "...kggggggk...",
  "..kkgyyyygkk..",
  "..kkgyyyygkk..",
  "...kggggggk...",
  "....kkkkkk....",
  "...kkkkkkkk...",
  "..kkkkkkkkkk..",
  ".kkkkkkkkkkkk.",
  "..............",
];
const P_LINTERNA = { k: "#4a4e48", g: "#2a2e2a", y: "#f0d08a" };

const ROBOT = [        // el robot de la fábrica: cree que la producción solo depende de K y L (16 × 16)
  "................",
  "......kkkk......",
  ".....kkkkkk.....",
  "....kkkkkkkk....",
  "....kooookoo....",
  "....kkkkkkkk....",
  "...kkkkkkkkkk...",
  "..kkkkkkkkkkkk..",
  "..kkkoookkkkkk..",
  "..kkkoookkkkkk..",
  "..kkkkkkkkkkkk..",
  "...kkkkkkkkkk...",
  "....kkk..kkk....",
  "....kkk..kkk....",
  "...kkkk..kkkk...",
  "................",
];
const P_ROBOT = { k: "#38424e", o: "#e0b24a" };

const GRABADOR = [     // jefe: tiene 36 láminas del mismo monte y cree que son montañas distintas (18 × 17)
  "......kkkkkk......",
  ".....kkkkkkkk.....",
  "......ssssss......",
  "......sksskss.....",
  "......ssmmss......",
  ".......ssss.......",
  "....iiiiiiiiii....",
  "...iiiiiiiiiiii...",
  "..siiiiiiiiiiiis..",
  "..siiwwwwwwiiiis..",
  "...iiwwwwwwiiii...",
  "....iiwwwwiiii....",
  "....iiiiiiiiii....",
  "....iiii..iiii....",
  "....jjjj..jjjj....",
  "...kkkkk..kkkkk...",
  "..................",
];
const P_GRABADOR = { k: "#141a2e", s: "#d9a273", i: "#2b3f7a", w: "#e8e2cc", m: "#8a3a2e", j: "#2a2d33" };

const SHINKANSEN = [   // el tren bala, que es la salida del distrito (32 × 12)
  "................................",
  "......wwwwwwwwwwwwwwwwwwwwwww...",
  "....wwwwwwwwwwwwwwwwwwwwwwwwww..",
  "..wwwwwwwwwwwwwwwwwwwwwwwwwwwww.",
  ".wwwbbbbwwwwbbbbwwwwbbbbwwwwwwww",
  "wwwwbbbbwwwwbbbbwwwwbbbbwwwwwwww",
  "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
  "wwwaaaaaaaaaaaaaaaaaaaaaaaaaawww",
  "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "...kk..kk............kk..kk.....",
  "................................",
];
const P_SHINKANSEN = { w: "#eef0f2", b: "#2b3f7a", a: "#2f6bb8", k: "#2a2e36" };

/* =========================================================
   CHINA — los picos de Guilin, la Gran Muralla, los arrozales en
   terraza y el río Li. El fondo es bruma azul-verde, terraza verde y
   teja gris con rojo, así que acá los bichos van en TERRACOTA, laca
   negra y bronce. Ninguno puede ser verde terraza ni gris teja.
   ========================================================= */
const ABACO = [        // el suanpan: no sabe que el exponente es la participación y la elasticidad (18 × 14)
  "..................",
  ".mmmmmmmmmmmmmmmm.",
  ".mkkkkkkkkkkkkkkm.",
  ".mkbbkbbkbbkbbkkm.",
  ".mkkkkkkkkkkkkkkm.",
  ".mkkkkkkkkkkkkkkm.",
  ".mmmmmmmmmmmmmmmm.",
  ".mkkbkkbkkbkkbkkm.",
  ".mkkbkkbkkbkkbkkm.",
  ".mkbbkbbkbbkbbkkm.",
  ".mkkkkkkkkkkkkkkm.",
  ".mkbbkbbkbbkbbkkm.",
  ".mmmmmmmmmmmmmmmm.",
  "..................",
];
const P_ABACO = { m: "#5a3a22", k: "#2a1c12", b: "#c9821f" };

const BALANZA = [      // la balanza del mercado: no suma los exponentes para sacar el retorno a escala (18 × 14)
  "..................",
  "........kk........",
  "........kk........",
  "..kkkkkkkkkkkkkk..",
  "..k.....kk.....k..",
  ".bbb....kk....bbb.",
  "bbbbb...kk...bbbbb",
  ".bbb....kk....bbb.",
  "........kk........",
  "........kk........",
  "......kkkkkk......",
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  "..................",
];
const P_BALANZA = { k: "#2a2420", b: "#c9821f" };

const GUERRERO = [     // el guerrero de terracota: no sabe leer la isocuanta ni interpretar la TTS (16 × 17)
  ".....tttttt.....",
  "....tttttttt....",
  "....ttttttttt...",
  "......tttt......",
  ".....tktktt.....",
  ".....ttmmtt.....",
  "......tttt......",
  "....tttttttt....",
  "...tttttttttt...",
  "..ttttttttttttt.",
  "..tttkkkkkttttt.",
  "...tttttttttt...",
  "....tttttttt....",
  "....tttt.tttt...",
  "....tttt.tttt...",
  "...kkkkk.kkkkk..",
  "................",
];
const P_GUERRERO = { t: "#b5693f", k: "#3a2418", m: "#7a3326" };

const MOLDE = [        // el molde del taller: confunde el isocosto con la isocuanta (18 × 12)
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  ".kaaaaaaaaaaaaaak.",
  ".kaakkaakkaakkaak.",
  ".kaakkaakkaakkaak.",
  ".kaaaaaaaaaaaaaak.",
  ".kaakkaakkaakkaak.",
  ".kaakkaakkaakkaak.",
  ".kaaaaaaaaaaaaaak.",
  ".kkkkkkkkkkkkkkkk.",
  "..kk..........kk..",
  "..................",
];
const P_MOLDE = { k: "#2a2420", a: "#8a8f7a" };

const SELLO = [        // el sello del artesano, puesto al revés: aplica la condición de optimización invertida (14 × 16)
  "..............",
  "....kkkkkk....",
  "....kkkkkk....",
  "...kkkkkkkk...",
  "..kkkkkkkkkk..",
  "..kkkkkkkkkk..",
  "..rrrrrrrrrr..",
  "..rrkkrrkkrr..",
  "..rrkkrrkkrr..",
  "..rrrrrrrrrr..",
  "..rrkkrrkkrr..",
  "..rrkkrrkkrr..",
  "..rrrrrrrrrr..",
  "..kkkkkkkkkk..",
  "..............",
  "..............",
];
const P_SELLO = { k: "#2a1c18", r: "#b5243a" };

const MAESTRO = [      // jefe: el maestro de los mil guerreros, que no sabe cuál de los tres modelos le toca (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  "......ssssss......",
  "......sksskss.....",
  "......ssmmss......",
  ".......ssss.......",
  "....nnnnnnnnnn....",
  "...nnnnnnnnnnnn...",
  "..snnnoooooonns...",
  "..snnoorrrroonns..",
  "...nnoooooooonn...",
  "....nnnnnnnnnn....",
  "....nnnnnnnnnn....",
  "....nnnn..nnnn....",
  "....jjjj..jjjj....",
  "...kkkkk..kkkkk...",
  "..................",
];
const P_MAESTRO = { k: "#1c1a16", s: "#d9a273", n: "#2a2a3e", o: "#c9821f", r: "#b5243a", m: "#7a3326", j: "#2a2620" };

const JUNCO = [        // el junco de vela, que es la salida del distrito (32 × 16)
  "..............k.................",
  "............kkrrrrrr............",
  "...........kkkrrrrrrrr..........",
  "..........kkkkrrrrrrrrr.........",
  ".........kkkkkrrrrrrrrrr........",
  "..........kkkkrrrrrrrrr.........",
  "...........kkkrrrrrrrr..........",
  "............kkrrrrrr............",
  "..............k.................",
  "..............k.................",
  "...mmmmmmmmmmmmmmmmmmmmmmmm.....",
  "..mmmmmmmmmmmmmmmmmmmmmmmmmm....",
  "...mmmmmmmmmmmmmmmmmmmmmmmm.....",
  "....mmmmmmmmmmmmmmmmmmmmmm......",
  ".....wwwwwwwwwwwwwwwwwwww.......",
  "................................",
];
const P_JUNCO = { k: "#3a2a1c", r: "#b5243a", m: "#6b4a30", w: "#3f6f7e" };

const ASPA = [      // el aspa que no lee la señal: no distingue el «SIEMPRE» del caso típico (18 × 14)
  ".kcc..........cck.",
  "..cc..........cc..",
  "....cc......cc....",
  "....cc......cc....",
  "......cc..cc......",
  "......ckkkkc......",
  ".......kook.......",
  ".......kook.......",
  "......ckkkkc......",
  "......cc..cc......",
  "....cc......cc....",
  "....cc......cc....",
  "..cc..........cc..",
  ".kcc..........cck.",
];
const P_ASPA = { k: "#241c14", c: "#e8dfc4", o: "#e07b1f" };

const BALDE = [     // el balde de Aalsmeer: confunde la unidad y el tiempo de producción (18 × 14)
  "..................",
  "....rr..rr..rr....",
  "...rrrrrrrrrrrr...",
  "....gg..gg..gg....",
  "....gg..gg..gg....",
  "..kkkkkkkkkkkkkk..",
  "..kcccccccccccck..",
  "...kcccccccccck...",
  "...kcccccccccck...",
  "...kkkkkkkkkkkk...",
  "...kcccccccccck...",
  "....kcccccccck....",
  "....kcccccccck....",
  "....kkkkkkkkkk....",
];
const P_BALDE = { k: "#241e18", c: "#cfc6a8", r: "#d8323f", g: "#4e7a3a" };

const ZUECO = [     // el zueco desparejado: mete la relación de complementariedad al revés (18 × 14)
  "..................",
  ".kkkk.............",
  ".kyyk.............",
  ".kyyk.............",
  ".kkkkkkkkkkkkkkk..",
  ".kyyyyooyyyyyyyk..",
  ".kyyyooooyyyyyyk..",
  ".kyyyooooyyyyyyk..",
  ".kyyyyyyyyyyyyyk..",
  ".kyyyyyyyyyyyyyk..",
  ".kyyyyyyyyyyyyyk..",
  ".kkkkkkkkkkkkkkk..",
  "..bbbbbbbbbbbbbb..",
  "..................",
];
const P_ZUECO = { k: "#2e2114", y: "#e2b765", b: "#4a3620", o: "#d8323f" };

const ESCLUSA = [   // la esclusa que despeja de más: despeja en la triple igualdad cuando no se debe (18 × 14)
  ".......kkkk.......",
  ".......kook.......",
  ".kkkk..kkkk..kkkk.",
  ".ksskkkkkkkkkkssk.",
  ".ksskkiiiiiikkssk.",
  ".ksskkiiiiiikkssk.",
  ".ksskkkkkkkkkkssk.",
  ".ksskkiiiiiikkssk.",
  ".ksskkiiiiiikkssk.",
  ".ksskkkkkkkkkkssk.",
  ".ksskkkkkkkkkkssk.",
  ".ksskaaaaaaaakssk.",
  ".kkkkaaaaaaaakkkk.",
  "..................",
];
const P_ESCLUSA = { k: "#241f18", s: "#cdc3a4", i: "#93a3a8", a: "#2f4a44", o: "#e07b1f" };

const SUBASTA = [   // el reloj de la subasta: aplica la propiedad del infiel cuando no toca (18 × 14)
  "..................",
  "......kkkkkk......",
  "....kcccccccck....",
  "...kcooccccccck...",
  "..kccoocccccccck..",
  "..kccccoccccccck..",
  "..kccccckkccccck..",
  "..kccccckkccccck..",
  "..kcccccccccccck..",
  "...kcccccccccck...",
  "....kcccccccck....",
  "......kkkkkk......",
  "........kk........",
  "......kkkkkk......",
];
const P_SUBASTA = { k: "#241f18", c: "#ece4c8", o: "#e07b1f" };

const BOMBA = [     // la bomba que mira solo el precio: elige el insumo por su precio y no por su rendimiento (18 × 14)
  "...........hhhh...",
  "...........kkkk...",
  "...........kmmk...",
  "...kkkkk...kmmk...",
  ".kk.....kk.kmmk...",
  ".kk.....kkkkkkkkkk",
  "kk..mmm..kmmmmmmmk",
  "kk..mmm..kvvvvvvvk",
  ".kk.....kkmmmmmmmk",
  ".kk.....kkmmmmmmmk",
  "...kkkkk.kkkkkkkkk",
  "..kkkkkkkkkkkkkkkk",
  "..kkkkkkkkkkkkkkkk",
  "..................",
];
const P_BOMBA = { k: "#241f18", m: "#a85c36", v: "#e8c868", h: "#b9c3c0" };

const MOLINERO = [  // jefe: el molinero mayor de Kinderdijk, que firma sin mirar si el caso es típico o atípico (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  ".....kkkkkkkk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  ".....kpkkkkpk.....",
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  "...kzzzzzzzzzzk...",
  "...kzoooooooozk...",
  "...kzzzmmmmzzzk...",
  "...kzzzmmmmzzzk...",
  "...kkkkkkkkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...kkkkk..kkkkk...",
];
const P_MOLINERO = { k: "#241f18", p: "#d9a273", z: "#ece4c8", o: "#e07b1f", m: "#9a7a44" };

const BICICLETA = [ // la bicicleta, que es la salida del distrito (32 × 16)
  ".kkkkkkkk.......................",
  ".kcrrccck.......................",
  ".kccccrck.......................",
  ".kkkkkkkk........kkkkkk.........",
  "........kkkkkkkk................",
  "............ffffffff............",
  "............ff....ff............",
  "....kkkkk...ff....ff...kkkkk....",
  "..kk.....kk.ff....ff.kk.....kk..",
  "..kk.....kk.ff....ff.kk.....kk..",
  ".kk..cffffffffffffffffffff...kk.",
  ".kk..cc...kk........kk..cc...kk.",
  "..kk.....kk..........kk.....kk..",
  "..kk.....kk..........kk.....kk..",
  "....kkkkk..............kkkkk....",
  "................................",
];
const P_BICICLETA = { k: "#241f18", f: "#3a4a52", c: "#cfc6a8", r: "#d8323f" };

const LLAVE = [     // la llave equivocada: aplica la recetita del caso típico cuando el enunciado era atípico (18 × 14)
  "..................",
  "..................",
  "..................",
  ".kkkkkkk..........",
  ".kbbbbbk..........",
  ".kbkkkbk..........",
  ".kbk.kbkkkkkkkkkk.",
  ".kbk.kbkbbbbbbbkk.",
  ".kbk.kbkkkkkkkkkk.",
  ".kbkkkbk....kk.kk.",
  ".kbbbbbk....kk.kk.",
  ".kkkkkkk....kk.kk.",
  "..................",
  "..................",
];
const P_LLAVE = { k: "#1e1a14", b: "#c9962c" };

const PESA = [      // la pesa del zoco: compara PMgL contra PMgK a secas, sin dividir cada uno entre su precio (18 × 14)
  ".......kkkk.......",
  ".......k..k.......",
  ".......k..k.......",
  ".....kkkkkkkk.....",
  ".....kkbbbbkk.....",
  ".....kbbbbbbk.....",
  ".....kbbbbbbk.....",
  "....kbbbbbbbbk....",
  "....kkkkkkkkkk....",
  "...kbbbbbbbbbbk...",
  "..kbbbbbbbbbbbbk..",
  "..kbbbbbbbbbbbbk..",
  "..kbbbbbbbbbbbbk..",
  "...kkkkkkkkkkkk...",
];
const P_PESA = { k: "#1e1a14", b: "#c9962c" };

const ALFORJA = [   // la alforja del burro: olvida que al ajustar la canasta se sube un factor y se BAJA el otro (18 × 14)
  "..................",
  ".......kkkk.......",
  ".......krrk.......",
  ".......krrk.......",
  "kkkkkkkkkkkkkkkkkk",
  "krrrrrrk..krrrrrrk",
  "krrrrrrk..krrrrrrk",
  "kuuuuuuk..kuuuuuuk",
  "kuvvvvuk..kuvvvvuk",
  "kuvvvvuk..kuvvvvuk",
  "kuuuuuuk..kuuuuuuk",
  "kuuuuuuk..kuuuuuuk",
  "kkkkkkkk..kkkkkkkk",
  "..................",
];
const P_ALFORJA = { k: "#1e1a14", u: "#9a6a3a", r: "#c0452c", v: "#3f7a6a" };

const BABUCHA = [   // la babucha al revés: invierte el sentido del ajuste y se corre hacia el factor que rinde menos (18 × 14)
  "..................",
  "..................",
  "kkkk..............",
  "kyyk..............",
  "kkkk..............",
  "kyy...............",
  "kkkkkkkkkkkkkkkk..",
  "kkyyyyyyyykyyyyk..",
  ".kyyrrrrryyyyyyk..",
  ".kyyrrrrryyyyyyk..",
  ".kyyyyryyyyyyyyk..",
  ".kyyyyyyyyyyyyyk..",
  ".kkkkkkkkkkkkkkk..",
  "..mmmmmmmmmmmmmm..",
];
const P_BABUCHA = { k: "#1e1a14", y: "#d8b24a", r: "#c0452c", m: "#6b4a28" };

const TETERA = [    // la tetera que sirve en el vaso equivocado: reemplaza en la isocosto cuando iba en la isocuanta (18 × 14)
  "........kk........",
  "........kk........",
  ".....kkkkkkkk.....",
  "....kppppppppk....",
  "kk.kkkkkkkkkkkk...",
  "kppkppppppppppkkkk",
  "kkkkppppppppppkkkk",
  "...kprrrrrrrrrk..k",
  "...kppppppppppk..k",
  "...kppppppppppkkkk",
  "...kppppppppppkkkk",
  "...kppppppppppk...",
  "...kkkkkkkkkkkk...",
  ".....kkkkkkkk.....",
];
const P_TETERA = { k: "#1e1a14", p: "#a9b2b6", r: "#3f7a6a" };

const FEZ = [       // el fez que no cierra la cuenta: despeja mal y no llega al valor que pide el problema (18 × 14)
  "..................",
  "........knnnnnnn..",
  "........knnnnnnn..",
  ".....krrkkrrk..n..",
  ".....krrrrrrk..n..",
  ".....krrrrrrk..n..",
  "....krrrrrrrrk.n..",
  "....krrrrrrrrk.n..",
  "...krrrrrrrrrrkn..",
  "...krrrrrrrrrrnnn.",
  "..krrrrrrrrrrrnnn.",
  "..krrrrrrrrrrrnnn.",
  ".krrrrrrrrrrrrnnn.",
  "....kkkkkkkkkk....",
];
const P_FEZ = { k: "#1e1a14", r: "#b5332a", n: "#2a2a2a" };

const CURTIDOR = [  // jefe: el curtidor de Chouara, que mete la piel en la cuba que no era y después no entiende el color (18 × 17)
  ".....kkkkkkkk.....",
  "....kcccccccck....",
  ".....kkkkkkkk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  ".....kpkkkkpk.....",
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  "...kuccccccccuk...",
  "...kuccccccccuk...",
  "...krrrrruuuuuk...",
  "...krrrrruuuuuk...",
  "...kkkkkkkkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...vvvvv..vvvvv...",
];
const P_CURTIDOR = { k: "#1e1a14", p: "#d9a273", u: "#9a6a3a", c: "#e0d8c0", r: "#b5332a", v: "#3f7a6a" };

const BURRO = [     // el burro de la medina, que es la salida del distrito (32 × 16)
  ".....kk.........................",
  "..kk.kk.........................",
  "..kk.kk.........................",
  "..kkkkkkk.......................",
  "..kgggggk.......................",
  "..kgkgkgk..kkkkkkkkkkkkkkkkk....",
  "..kggggggggkgmmmmmmmmmmmmgkk....",
  "..kggggggggkgmrrrrrrrrrrmgkk....",
  "..kkkkkggggkggggggggggggggkkk...",
  "..kkkk.ggggkggggggggggggggkkk...",
  "...........kggggggggggggggkkk...",
  "...........kkkkkkkkkkkkkkkkkk...",
  ".............kk..kk..kk.kk.kk...",
  ".............kk..kk..kk.kk......",
  ".............kk..kk..kk.kk......",
  ".............mm..mm..mm.mm......",
];
const P_BURRO = { k: "#1e1a14", g: "#9a9088", m: "#6b4a28", r: "#c0452c" };

const ESFINGE = [    // la esfinge que pide optimizar: para el dato faltante solo hay que reemplazar y despejar (18 × 14)
  ".kononononk.......",
  ".kononononk.......",
  ".konpppppnk.......",
  ".konpppppnk.......",
  ".konpkpkpnk.......",
  ".konpppppnk.......",
  ".konpkkkpnk...kkk.",
  ".konpppppnkkkkaaak",
  "..knpppppnaaaaaaak",
  "kkknonnnonaaaaaaak",
  "aaanonnnonaaaaaaak",
  "aaaaannnaaaaaaaaak",
  "aaaaaaaaaaaaaakkk.",
  "kkkkkkkkkkkkkk....",
];
const P_ESFINGE = { k: "#3a2a18", a: "#cf9238", n: "#2f5f8a", p: "#c98a4e", o: "#f0d878" };

const MOMIA = [    // la momia: se olvida de que en el corto plazo hay un insumo que no se mueve (18 × 14)
  ".....kvvvvvvk.....",
  ".....kssssssk.....",
  ".....kvbkkbvk.....",
  ".....kssssssk.....",
  "....kvvvvvvvvk....",
  "...kksssssssskk...",
  "..kvvvvvvvvvvvvk..",
  "..kssssssssssssk..",
  "..kvvvvvvvvvvvvk..",
  "..kssssssssssssk..",
  "..kvvvvvvvvvvvvk..",
  "...kksssssssskk...",
  "....kvvvvvvvvk....",
  "....kssssssssk....",
];
const P_MOMIA = { k: "#2e2418", v: "#ece4cc", s: "#c4b79a", b: "#8a3a2a" };

const PAPIRO = [    // el papiro: confunde el producto marginal, que es la pendiente, con el medio, que es el reparto (18 × 14)
  "..................",
  ".kkk..........kkk.",
  "krrrkkkkkkkkkkrrrk",
  "krrrhhhhhhhhhhrrrk",
  "krrrhhhhhhhhhhrrrk",
  "krorhhtttttthhrork",
  "krorhhhhhhhhhhrork",
  "krorhhtttttthhrork",
  "krorhhhhhhhhhhrork",
  "krorhhtttttthhrork",
  "krrrhhhhhhhhhhrrrk",
  "krrrhhhhhhhhhhrrrk",
  "krrrkkkkkkkkkkrrrk",
  ".kkk..........kkk.",
];
const P_PAPIRO = { k: "#4a3a1e", h: "#f6eed6", t: "#5f4420", r: "#9a7536", o: "#8a6c2e" };

const OJO = [    // el ojo de Horus: mira la función y no distingue el caso atípico del típico (18 × 14)
  "..................",
  "..................",
  "..kkkkkkkkkkkkk...",
  "..kkkkkkkkkkkkkk..",
  "....kkkkbkkkk.kk..",
  "..kkbbbbkbbbbkk...",
  ".kbbbbbkkkbbbbbk..",
  ".kbbbbkkkkkbbbbk..",
  ".kbbbbbkkkbbbbbk..",
  "..kkbbbbkbbbbkk...",
  "....kkkkkkkkk.k...",
  ".......kk..kkkk...",
  ".......kk..kkkk...",
  ".......kk.........",
];
const P_OJO = { k: "#1e2a3a", b: "#f2ead6" };

const ESCARABAJO = [    // el escarabajo que empuja para siempre: con K fijo y complementarios hay un tope (18 × 14)
  "......kk..kk......",
  ".....kookkook.....",
  ".....keeeeeek.....",
  ".....keeeeeek.....",
  ".k...keeeeeek...k.",
  "..kk.keeddeek.kk..",
  "....keeeddeeek....",
  ".k..keeeddeeek..k.",
  "..kkkeeeddeeekkk..",
  "....keeeddeeek....",
  ".k..keeeddeeek..k.",
  "..kk.keeddeek.kk..",
  "....kkeeddeekk....",
  "......kkddkk......",
];
const P_ESCARABAJO = { k: "#1e2a1e", e: "#3f8a74", d: "#27543f", o: "#c9a23c" };

const CAMELLO = [    // el camello: se olvida de que el insumo fijo se paga entero aunque sobre (18 × 14)
  "............k.....",
  "...........kckkk..",
  "..........kccccck.",
  ".....kkkkkkkcckck.",
  "....kccccccccccck.",
  "...kcccccccccckk..",
  "..kkcccccccccck...",
  ".koccccccccccck...",
  ".koccccccccccck...",
  ".kocccccccccck....",
  ".kocccccccccck....",
  "..kkckckkckck.....",
  "...kckckkckck.....",
  "...kokokkokok.....",
];
const P_CAMELLO = { k: "#3a2a18", c: "#b5833f", o: "#8a6a3a" };

const FARAON = [    // jefe: el faraón que quiere la pirámide para ayer y sigue mandando obreros a la misma rampa (18 × 16)
  "....kononononk....",
  "...knononononok...",
  "...knoppppppnok...",
  "...knoppppppnok...",
  "...knopkppkpnok...",
  "...knoppppppnok...",
  "...knopkkkkpnok...",
  "..kknoppppppnokk..",
  ".koonokknnkknoook.",
  ".koonooooooonoook.",
  ".kooppwwwwwwppook.",
  ".kooppwwwwwwppook.",
  ".kookkwwwwwwkkook.",
  "..kk.kwwwwwwk.kk..",
  ".....kwwwwwwk.....",
  ".....kwwwwwwk.....",
];
const P_FARAON = { k: "#2e2214", n: "#3f6f9a", p: "#c98a4e", o: "#d8b24a", w: "#f0e8d4" };

const FALUCA = [    // la faluca del Nilo, que es el vehículo de salida del distrito (32 × 16)
  "..............kk................",
  ".............kmvk...............",
  ".............kmvvkk.............",
  ".............kmvvvvk............",
  ".............kmvvvvvk...........",
  "............kvmvvvvvvkk.........",
  "..........kkvvmvvvvvvvvk........",
  ".........kvvvvmvvvvvvvvvkk......",
  ".......kkvvvvvmvvvvvvvvvvvk.....",
  "......kvvvvvvvmvvvvvvvvvvvvk....",
  "....kkvvvccccccccccccccvvvvvkk..",
  "..kkccccccccccccccccccccccccvvk.",
  ".kcoooooooooooooooooooooooooock.",
  ".kcccccccccccccccccccccccccccck.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  "................................",
];
const P_FALUCA = { k: "#3a2a18", v: "#f4eee2", m: "#6b4a2a", c: "#8a5a34", o: "#c9a23c" };

const SOMBRERO = [    // el sombrero: cree que el costo fijo sube cuando se produce más (18 × 14)
  "..................",
  "......kkkkkk......",
  ".....kssssssk.....",
  ".....kssssssk.....",
  "....kssssssssk....",
  "....kssssssssk....",
  "....kssssssssk....",
  "...kksssssssskk...",
  ".kkssbbbbbbbbsskk.",
  "kssssbbbbbbbbssssk",
  "kssssssssssssssssk",
  "ksossossossossossk",
  ".kksssssssssssskk.",
  "...kkkkkkkkkkkk...",
];
const P_SOMBRERO = { k: "#3a2410", s: "#d9a23c", b: "#9a3a2a", o: "#f0d878" };

const TACO = [    // el taco: no arma el costo total sumando el fijo y el variable (18 × 14)
  "..................",
  "..................",
  "...kkkkkkkkkkkk...",
  "..kvvvvvvvvvvvvk..",
  ".krrorrorrorrorrk.",
  ".krrrrrrrrrrrrrrk.",
  ".krrrrrrrrrrrrrrk.",
  "..kkkkkttttkkkkk..",
  "....kttttttttk....",
  "...kttttttttttk...",
  "...kttttttttttk...",
  "..kttttttttttttk..",
  ".kttttttttttttttk.",
  "..kkkkkkkkkkkkkk..",
];
const P_TACO = { k: "#3a2410", t: "#e0c070", r: "#9a4a2a", v: "#4a8a3a", o: "#f4eede" };

const PINATA = [    // la piñata: no ve que el costo medio es un reparto, CT entre Q (18 × 14)
  ".......kpk........",
  ".......kpk........",
  ".......kppk.......",
  ".....kkrrrrkk.....",
  "....kpvvvvvvpk....",
  "..kkpaaaaaaaapkk..",
  "kkppprrrrrrrrpppkk",
  "ppppvvvvvvvvvvpppp",
  "kkpppaaaaaaaapppkk",
  "..kkprrrrrrrrpkk..",
  "....kpvvvvvvpk....",
  ".....kkaaaakk.....",
  ".......kpkk.......",
  ".......kpk........",
];
const P_PINATA = { k: "#2e2014", a: "#e8c45a", r: "#c0392b", v: "#3f8a5a", p: "#3f6f9a" };

const CHILE = [    // el chile: cree que el costo fijo medio se queda quieto, cuando cae y cae (18 × 14)
  ".......kkvvvvk....",
  "......kvvvvvvk....",
  ".....kkvvvkkkk....",
  "....krrvvvrrrrk...",
  ".....kbrrrrrrk....",
  ".....kbrrrrrrrk...",
  ".....kbrrrrrrrk...",
  ".....kbkkrrrrrk...",
  ".....kbkkrrrrrk...",
  "......k.krrrrrk...",
  "........krrrrrk...",
  ".........krrrk....",
  ".........krrrk....",
  "..........kkk.....",
];
const P_CHILE = { k: "#3a1410", r: "#c0392b", v: "#4a8a3a", b: "#e8705a" };

const MARACA = [    // la maraca: no ve que el costo marginal es el espejo del producto marginal (18 × 14)
  ".......kkkkk......",
  "......kmmoomk.....",
  ".....kmmmmmmmk....",
  "....kmoommmoomk...",
  "....kmmmmmmmmmk...",
  "....kmmmmmmmmmk...",
  "....kmmmoommook...",
  ".....kmmmmmmmk....",
  "......kmmmmmk.....",
  "......kpppppk.....",
  ".......kpppk......",
  ".......kpppk......",
  ".......kpppk......",
  ".......kpppk......",
];
const P_MARACA = { k: "#3a2410", m: "#d9742c", p: "#8a5a2a", o: "#f4eede" };

const MASCARA = [    // la máscara: no sabe que el costo marginal corta a los medios en sus mínimos (18 × 14)
  ".......kkkk.......",
  ".....kkmoomkk.....",
  "...kkmmmoommmkk...",
  "..kokmmmoommmkok..",
  "...kmbbmoombbmk...",
  "..kobbbboobbbbok..",
  "..kmbbbboobbbbmk..",
  "..kombbmoombbmok..",
  "..kmmmmmoommmmmk..",
  "...kmmmmoommmmk...",
  "...kmmbboobbmmk...",
  "....kmbboobbmk....",
  "....kmmmoommmk....",
  ".....kkmoomkk.....",
];
const P_MASCARA = { k: "#201018", m: "#c0392b", b: "#f4eede", o: "#e8c45a" };

const CATRINA = [    // jefe: la catrina, que tiene la tabla entera y se le mezclan las columnas (18 × 16)
  "...kkhhhhhhhhkkk..",
  ".kkffhffhhhffhffk.",
  "khhffhffhhhffhffhk",
  "khhhhhhhhhhhhhhhhk",
  "khhhhhhhhhhhhhhhhk",
  ".kkkhhcccccchhkkk.",
  "....kkcccccckk....",
  "....kckkkkkkck....",
  "....kckkkkkkck....",
  "....kcccckccck....",
  ".....kkckckck.....",
  ".....kkkkkkkk.....",
  "....kffffffffk....",
  ".....kvvvvvvk.....",
  ".....kvvvvvvk.....",
  ".....kvvvvvvk.....",
];
const P_CATRINA = { k: "#1e1420", h: "#8a4a8a", c: "#f2ece0", f: "#e8c45a", v: "#4a3a6a" };

const TRAJINERA = [    // la trajinera de Xochimilco, que es el vehículo de salida del distrito (32 × 16)
  "................................",
  "................................",
  "......kk.kk.kk.kk.kk.kk.kk......",
  ".....kffkffkffkffkffkffkffk.....",
  "....kaaaaaaaaaaaaaaaaaaaaaak....",
  "....kaaaaaaaaaaaaaaaaaaaaaak....",
  "....kaaaaaaaaaaaaaaaaaaaaaak....",
  "....kffffffffffffffffffffffk....",
  ".....kaakkkkkkkkkkkkkkkkkaak....",
  ".....kaabbbbbbbbbbbbbbbbkaak....",
  "..kkkcaabbbbbbbbbbbbbbbbcaakkk..",
  ".kccccaacccccccccccccccccaaccck.",
  ".kcccccccccccccccccccccccccccck.",
  ".kcccccccccccccccccccccccccccck.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  "................................",
];
const P_TRAJINERA = { k: "#2e2014", c: "#3f8a9a", a: "#e8c45a", f: "#c0392b", b: "#8a5a2a" };

const BALON = [    // el balón: se saltea la receta y no despeja la L antes de meterla en la isocosto (18 × 14)
  "......kkkkkk......",
  "..kkkkbbbbbbkkkk..",
  ".knnnbbbbbbbbnnnk.",
  ".knnnbbbbbbbbnnnk.",
  ".knnnbbbbbbbbnnnk.",
  ".kbbbbbnnnnbbbbbk.",
  ".kbbbbbnnnnbbbbbk.",
  ".kbbbbbnnnnbbbbbk.",
  ".kbbbbbbbbbbbbbbk.",
  "knnnbbbbbbbbbbnnnk",
  "knnnbbbbbbbbbbnnnk",
  "knnnbbbbnnbbbbnnnk",
  ".kkkbbbnnnnbbbkkk.",
  "....kkbbnnbbkk....",
];
const P_BALON = { k: "#1a1a1a", b: "#f4f1e8", n: "#2a2a2e" };

const TUCAN = [    // el tucán: no distingue cuál término de la función de costos es el fijo y cuál el variable (18 × 14)
  "..................",
  ".........kkkkk....",
  ".kkkkkkkknnnnnk...",
  "koooopppppnwwnnk..",
  "koooopppppnnnnnk..",
  "kpppppppppnnnnnnk.",
  "kprrrrrrrpnnnnnnk.",
  ".kkkkkknnnnnnnnnk.",
  ".......knnnnnnnk..",
  ".......knnnnnnnnk.",
  "........knnnnnnnk.",
  "........knnnnnnnk.",
  "........knnnooonk.",
  "........knnnooonk.",
];
const P_TUCAN = { k: "#15150f", n: "#2a2a2e", p: "#e8a02c", o: "#f0d24a", r: "#c0392b", w: "#f4f1e8" };

const TAMBORIM = [    // el tamborim: quiere derivar cuando la función es lineal, o se traba cuando no lo es (18 × 14)
  "......kkkk...kkkk.",
  "....kkaaaakkkmmmmk",
  "...kaaaoaaaakmmmmk",
  "..koaappppaaokmmk.",
  ".kaappppppppaammk.",
  ".kappppppppppammk.",
  "kaappppppppppammk.",
  "kaoppppppppppommk.",
  "kaappppppppppammk.",
  ".kappppppppppammk.",
  ".kaappppppppaakk..",
  "..koaappppaaok....",
  "...kaaaaaaaak.....",
  "....kkaaoakk......",
];
const P_TAMBORIM = { k: "#2a1a10", a: "#c0392b", p: "#f0e8d4", o: "#e8c45a", m: "#a0703a" };

const CHANCLETA = [    // la chancleta: cree que atípico quiere decir raro, y quiere decir costo marginal constante (18 × 14)
  ".....kkkkkkkkk....",
  "....ksssssssssk...",
  "....kaaaaaaaaak...",
  "....kaaaaaaaaak...",
  ".....kssaaassk....",
  "....ksssaassssk...",
  "....ksssaassssk...",
  "....ksssssssssk...",
  "....ksssssssssk...",
  "....ksssssssssk...",
  "....ksssssssssk...",
  "....kbbbbbbbbk....",
  "....kbbbbbbbbk....",
  ".....kksssssk.....",
];
const P_CHANCLETA = { k: "#2a1a18", s: "#f0e8d4", a: "#2f6f4a", b: "#e8c45a" };

const PLUMA = [    // la pluma: dibuja las curvas en U cuando en el caso atípico no hay ninguna U (18 × 14)
  "........kvk.......",
  ".....k.kvvk.k.....",
  "..k.kokkvvkkak..k.",
  ".krkoookvvkaak.kpk",
  "krkkkookvvkaakkpk.",
  ".krrkkokvvkakkppk.",
  "..krkkokvvaakkpk..",
  "...krkoovvaakpk...",
  "...krrkovvakppk...",
  "....krrovaappk....",
  ".....krovappk.....",
  "......kmmmmk......",
  "......kmmmmk......",
  "......kmmmmk......",
];
const P_PLUMA = { k: "#2a1a28", r: "#c0392b", o: "#e8902c", v: "#3f9a5a", a: "#3f7fc0", p: "#c04a9a", m: "#8a5a2a" };

const CAPIVARA = [    // la capivara: con factores independientes se cree que el costo fijo es el intercepto (18 × 14)
  "..................",
  "..........kk.kk...",
  ".........kcckcck..",
  ".........kcckcck..",
  ".........kcccccck.",
  ".kkkkkkkkkcccccck.",
  "kccccccccccckcccck",
  "ooccccccccccccccnk",
  "ooccccccccccccccck",
  "oocccccccccccccck.",
  "kccccccccccckkkk..",
  "kccccccccccck.....",
  ".kookookookook....",
  ".kookookookook....",
];
const P_CAPIVARA = { k: "#2e2014", c: "#a87446", n: "#3a2a1e", o: "#8a5a34" };

const MOMO = [    // jefe: el Rei Momo, que manda producir sin fijarse en el tope que ponen las máquinas (18 × 17)
  "...kooooooooook...",
  "...koooooooooook..",
  "....kppppppppkk...",
  "....kppppppppk....",
  "....kppkppkppk....",
  "....kppppppppk....",
  "....kppkkkkppk....",
  "....kpnnnnnnpk....",
  "...kkkwwwwwwkkk...",
  "..kpvvwwwwwwpppk..",
  "..kppvvwwwwwpppk..",
  "..kpppvvwwwwpppk..",
  "..kpppwvvwwwpppk..",
  "..kwwwwwvvwwwwwk..",
  "..kwwwwwwvvwwwwk..",
  "...kwnnnwwnnnwk...",
  "....knnnwwnnnk....",
];
const P_MOMO = { k: "#2a1a24", o: "#e8c45a", p: "#c98a4e", n: "#3a2a28", w: "#f0e8d4", v: "#2f8a5a" };

const BONDINHO = [    // el bondinho del Pan de Azúcar, que es el vehículo de salida del distrito (32 × 16)
  "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk",
  "mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm",
  "kkkkkkkkkkkkkkmmmmkkkkkkkkkkkkkk",
  "...........kmmmmmmmmk...........",
  ".....kkkkkkkmmmmmmmmkkkkkkk.....",
  "....kooooooooooooooooooooook....",
  "....kooooooooooooooooooooook....",
  "...kcccccccccccccccccccccccck...",
  "...kccccvvvvvvccvvvvvvcccccck...",
  "...kccccvvvvvvccvvvvvvcccccck...",
  "...kccccvvvvvvccvvvvvvcccccck...",
  "...kccccvvvvvvccvvvvvvcccccck...",
  "...kcccccccccccccccccccccccck...",
  "....kooooooooooooooooooooook....",
  "....kooooooooooooooooooooook....",
  ".....kkkkkkkkkkkkkkkkkkkkkk.....",
];
const P_BONDINHO = { k: "#2a1a18", m: "#6b6358", c: "#d9542c", o: "#f0e8d4", v: "#9fc2cc" };

const COLUMNA = [    // la columna que afirma sin demostrar: en esta clase todo se demuestra (18 × 14)
  "..kkkkkkkkkkkkkk..",
  ".kmmmmmmmmmmmmmmk.",
  ".kmommmmmmmmmmomk.",
  "..kmmmmmmmmmmmmk..",
  "..kmmmmmmmmmmmmk..",
  "...kkmsmsmsmskk...",
  "....kmsmsmsmsk....",
  "....kmsmsmsmsk....",
  "....kmsmsmsmsk....",
  "....kmsmsmsmsk....",
  "....kmsmsmsmsk....",
  "...kkmsmsmsmskk...",
  "..kmmmmmmmmmmmmk..",
  "..kmmmmmmmmmmmmk..",
];
const P_COLUMNA = { k: "#6b6356", m: "#d8cdb2", s: "#9a9078", o: "#c4b99c" };

const LECHUZA = [    // la lechuza que cree lo que lee sin pedir la demostración (18 × 14)
  "..................",
  "...kkk......kkk...",
  "..kpppkkkkkkpppk..",
  "..kppppppppppppk..",
  "..kppbbbppbbbppk..",
  "...kbbkbbbbkbbk...",
  "..kpbkkkbbkkkbpk..",
  "..kpbbkboobkbbpk..",
  "..kppbbboobbbppk..",
  "..kpppppoopppppk..",
  "..kppdppdppdppdk..",
  "...kdppdppdppdk...",
  "....kpdppdppdk....",
  ".....koodpook.....",
];
const P_LECHUZA = { k: "#2a2418", p: "#a8894e", b: "#e8dcbc", o: "#d8a03c", d: "#8a6c3a" };

const ANFORA = [    // el ánfora: cree que el costo fijo medio y el producto medio del capital van juntos (18 × 14)
  ".....kaaaaaak.....",
  ".....kaaaaaak.....",
  "...kkkkaaaakkkk...",
  "..kaaakaaaakaaak..",
  "..kakaaaaaaaakak..",
  "..kakaaaaaaaakak..",
  "..kaaaaaaaaaaaak..",
  "...knnnnnnnnnnk...",
  "...kaaaaaaaaaak...",
  "...kaaaaaaaaaak...",
  "...knnnnnnnnnnk...",
  "....kaaaaaaaak....",
  ".....kaaaaaak.....",
  ".....kaaaaaak.....",
];
const P_ANFORA = { k: "#2e2014", a: "#c2762c", n: "#2a1a12" };

const CORINTIO = [    // el casco corintio: confunde en qué etapa de la producción está parado (18 × 14)
  "...krrrrrrrrrrk...",
  "...krrrrrrrrrrk...",
  "..krrrrrrrrrrrrk..",
  "..krrrrrrrrrrrrk..",
  "...kbbbbkkbbbbk...",
  "...kbkkbkkbkkbk...",
  "..kbbkkbkkbkkbbk..",
  "..kbbkkbkkbkkbbk..",
  "..kbbkkbkkbkkbbk..",
  "..kbbbbbkkbbbbbk..",
  "..kbbbbbkkbbbbbk..",
  "..kbbbbbkkbbbbbk..",
  "..kbbbbbkkbbbbbk..",
  "..kbbbbbkkbbbbbk..",
];
const P_CORINTIO = { k: "#201a14", b: "#b08a3c", r: "#a8302a" };

const RAYO = [    // el rayo: cree que el producto marginal y el costo marginal van en el mismo sentido (18 × 14)
  "..........koaook..",
  ".........koaoook..",
  "........koaokkk...",
  ".......koaok......",
  "......koaokkk.....",
  ".....koaoooaok....",
  "......kkkoaok.....",
  ".......koaok......",
  "......koaok.......",
  ".....koaok........",
  "....koaok.........",
  "...koaook.........",
  "...kaoook.........",
  "....kkkk..........",
];
const P_RAYO = { k: "#3a2e10", o: "#f0cc3c", a: "#fdf0a0" };

const OLIVO = [    // el olivo: cree que el costo total baja al producir más, cuando el que baja es el medio (18 × 14)
  "......kvvvvkkkmmk.",
  "......kvvvvnnnmk..",
  ".......kvvknnnk...",
  "........kvvnnnk...",
  ".......kkvvvvk....",
  ".kkkk.kvvvvvk.....",
  "kvvvvknnnvvk......",
  "kvvvvknnnvk.......",
  ".kvvkknnnk........",
  "..knnnmkk.........",
  "..knnnk...........",
  "..knnnk...........",
  ".kmmkk............",
  "..kk..............",
];
const P_OLIVO = { k: "#2a2a18", m: "#8a7a52", v: "#6f9a52", n: "#3f4a20" };

const ORACULO = [    // jefe: el oráculo, que responde sin demostrar y cada tanto responde cualquier cosa (18 × 17)
  ".....kkkkkkkk.....",
  "....kvvvvvvvvk....",
  "...kvvvvvvvvvvk...",
  "....kkppppppkk....",
  ".....kppppppk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  ".....kpkkkkpk.....",
  "....kkppppppkk....",
  "..kkwwwdwwwdwwkk..",
  ".kpppwdwwwdwwpppk.",
  ".kpppdwwwdwwwpppk.",
  "..kkdwwwdwwwdwkk..",
  "...kwwwdwwwdwwk...",
  "...kwwdwwwdwwwk...",
  "....kooooooook....",
  "....kookookook....",
];
const P_ORACULO = { k: "#2a2420", v: "#4a7a3a", p: "#d9b07a", w: "#e8dcbc", d: "#cfc6ac", o: "#a8893c" };

const TRIRREME = [    // el trirreme, que es el vehículo de salida del distrito (32 × 16)
  "........kkkkkkkkkkkkkkk.........",
  ".......kmmmmmmmmmmmmmmmk........",
  ".......krvvvrvvvrvvvrvvk........",
  ".......krvvvrvvvrvvvrvvk........",
  ".......krvvvrvvvrvvvrvvk........",
  ".......krvvvrvvvrvvvrvvk........",
  ".......krvvvrvvvrvvvrvvk........",
  ".......krvvvrvvvrvvvrvvk........",
  "........kkkkkkmmkkkkkkk.........",
  "...kkkkkkkkcccccccccckkkkkkkk...",
  "kkkooooooooooooooooooooooooook..",
  "ccccbbbccccccccccccccccccccccck.",
  "ccccbkbccccccccccccccccccccccck.",
  "kkccbbbccccccccccccccccccccccck.",
  "..kkkkkkmmkmmkmmkmmkmmkmmkmmkk..",
  ".......kmmkmmkmmkmmkmmkmmkmmk...",
];
const P_TRIRREME = { k: "#2a2014", m: "#8a6a3a", v: "#e8dcbc", r: "#a8302a", c: "#6b4a2a", o: "#c2a05a", b: "#e8dcbc" };

const PARAGUAS = [    // el paraguas: ve costos fijos en el largo plazo, donde todo es variable (18 × 14)
  "........kk........",
  ".....kkknnkkk.....",
  "...kknnnnnnnnkk...",
  "..knnnnnnnnnnnnk..",
  ".knnwwnnnnnnwwnnk.",
  ".knnwknnnnnnwknnk.",
  "knnnnnnkkkknnnnnnk",
  "knnnnnnnnnnnnnnnnk",
  "kkknnkkknnkkknnkkk",
  "........kh........",
  "........kh........",
  "........kh........",
  ".....kh.kh........",
  "......khhk........",
];
const P_PARAGUAS = { k: "#14161e", n: "#3a4466", w: "#ffffff", h: "#9a6a3a" };

const TETERAUK = [    // la tetera: cree que con retornos crecientes el CMg nunca deja de bajar (18 × 14)
  "........kk........",
  ".......kbbk.......",
  ".....kkkkkkkk.....",
  "....kwwwwwwwwk....",
  "...kwwbbwwbbwwk...",
  "...kwwkwwwwkwwkkk.",
  "kk.kwwwwwwwwwwk.k.",
  "kwkkwwwkkkkwwwk.k.",
  ".kwwwwwwwwwwwwkk..",
  "..kwbbwwbbwwbbk...",
  "...kwwwwwwwwwk....",
  "....kwwwwwwwk.....",
  "....kkkkkkkkk.....",
  ".....kbbbbbbk.....",
];
const P_TETERAUK = { k: "#1e2230", w: "#f2f0ea", b: "#3a6ab0" };

const CABINA = [    // la cabina roja: cree que en economías a escala el costo TOTAL baja (18 × 14)
  "......kkkkkk......",
  ".....krrrrrrk.....",
  "....krrrrrrrrk....",
  "....kkkkkkkkkk....",
  "....krwwwwwwrk....",
  "....kkkkkkkkkk....",
  "....krvvrrvvrk....",
  "....krvkrrvkrk....",
  "....krvvrrvvrk....",
  "....krrrrrrrrk....",
  "....krrkkkkrrk....",
  "....krrrrrrrrk....",
  "...kkkkkkkkkkkk...",
  "...kddddddddddk...",
];
const P_CABINA = { k: "#1e1414", r: "#c8262a", w: "#f4efe4", v: "#bfe0f0", d: "#5a3a3a" };

const BUZON = [    // el buzón: confunde el punto de tangencia con el mínimo del CMe de corto plazo (18 × 14)
  "......kkkkkk......",
  ".....kddddddk.....",
  "....kddddddddk....",
  "....kkkkkkkkkk....",
  ".....krrrrrrk.....",
  ".....kwkrrkwk.....",
  ".....krrrrrrk.....",
  ".....kkkkkkkk.....",
  ".....krrrrrrk.....",
  ".....kryyyyrk.....",
  ".....krrrrrrk.....",
  ".....krrrrrrk.....",
  "....kkkkkkkkkk....",
  "....kddddddddk....",
];
const P_BUZON = { k: "#1e1414", d: "#8a1a1e", r: "#d0302c", w: "#ffffff", y: "#e8b43c" };

const TAXINEGRO = [    // el taxi negro: cree que el CMg de largo plazo envuelve a los de corto (18 × 14)
  "..................",
  "..................",
  "..................",
  "......kkkkkk......",
  ".....knnyynnk.....",
  "....knvvnnvvnk....",
  "...knnvvnnvvnnk...",
  ".kknnnnnnnnnnnnkk.",
  "kfnnwknnnnnnwknnnk",
  "knnnnnkkkknnnnnnrk",
  "kgggnnnnnnnnnngggk",
  ".knnk........knnk.",
  ".kggk........kggk.",
  "..kk..........kk..",
];
const P_TAXINEGRO = { k: "#0c0c10", n: "#2e2e3a", v: "#9fc4d8", y: "#f2d24a", f: "#fff2b0", w: "#ffffff", g: "#9a9a92", r: "#c0392b" };

const GUARDIA = [    // el guardia: mueve todas las curvas cuando en el corto plazo solo sube r (18 × 14)
  ".......kkkk.......",
  "......knnnnk......",
  ".....knnnnnnk.....",
  ".....knnnnnnk.....",
  ".....knnnnnnk.....",
  ".....kppppppk.....",
  ".....kpkppkpk.....",
  ".....kppkkppk.....",
  "....kkrrrrrrkk....",
  "...krrryyyyrrrk...",
  "...krrrryyrrrrk...",
  "....kwwwwwwwwk....",
  "....knnnkknnnk....",
  "....kkkk..kkkk....",
];
const P_GUARDIA = { k: "#141418", n: "#2a2a36", p: "#e8b896", r: "#c8262a", y: "#e8b43c", w: "#f4f2ea" };

const RELOJTORRE = [    // jefe: el reloj de la torre, que pregunta cuántas máquinas conviene tener (18 × 17)
  "........kk........",
  ".......kook.......",
  "......kooook......",
  ".....kssssssk.....",
  "....kssssssssk....",
  "...kkkkkkkkkkkk...",
  "...kowwwwwwwwok...",
  "..kowbwwwwwwrwok..",
  "..kowwbwwwwrwwok..",
  "..kowwwbwwrwwwok..",
  "..kowwwwkkwwwwok..",
  "..kowwwrwwbwwwok..",
  "..kowwrwwwwbwwok..",
  "...kowwwwwwwwok...",
  "...kkkkkkkkkkkk...",
  "...kssksssskssk...",
  "..kssssssssssssk..",
];
const P_RELOJTORRE = { k: "#1a1612", o: "#d8a43c", s: "#b8a07a", w: "#f4ecd8", b: "#2f6ab8", r: "#c8262a" };

const DOSPISOS = [    // el bus rojo de dos pisos, que es el vehículo de salida del distrito (32 × 16)
  "................................",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".kvvvrvvvrvvvrvvvrvvvrvvvrvvvrk.",
  ".kvvvrvvvrvvvrvvvrvvvrvvvrvvvrk.",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".kyyyyyyyyyyyyyyyyyyyyyyyyyyyyk.",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".kvvvrvvvrvvvrvvvrvvvrvvvrvvvrk.",
  ".kvvvrvvvrvvvrvvvrvvvrvvvrvvvrk.",
  ".kfrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrrk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "...knnnk...............knnnk....",
  "...kngnk...............kngnk....",
  "....kkk.................kkk.....",
];
const P_DOSPISOS = { k: "#1a1210", r: "#d02a26", v: "#bfe0f0", y: "#e8c84a", f: "#fff2b0", n: "#2a2620", g: "#9a9a92" };

const HAMBURGUESA = [    // la hamburguesa: no suma los exponentes para leer los retornos a escala (18 × 14)
  ".....kkkkkkkk.....",
  "...kkppppspppkk...",
  "..kppspppppppppk..",
  ".kpppppsppppspppk.",
  "kppppppppppppppppk",
  "kppppppppppppppppk",
  "kvvvvvvvvvvvvvvvvk",
  "kvvvvvvvvvvvvvvvvk",
  "kcccccccccccccccck",
  "kcccccccccccccccck",
  "kcccccccccccccccck",
  ".kqqqqqqqqqqqqqqk.",
  "kppppppppppppppppk",
  "kppppppppppppppppk",
];
const P_HAMBURGUESA = { k: "#2e1a0e", p: "#d9a24a", s: "#f2e4c0", v: "#5f9a3a", c: "#7a4426", q: "#e8b43c" };

const CARRITO = [    // el carrito: arma mal la línea de montaje y no iguala los insumos (18 × 14)
  "rrrk..............",
  "rrrk..............",
  "krrkkkkkkkkkkkkk..",
  ".kkrmmmmmmmmmmmmk.",
  "..kmmmmmmmmmmmmmk.",
  "..kmmmmmmmmmmmmmk.",
  "..kmkkmkkmkkmkkmk.",
  "..kmmmmmmmmmmmmmk.",
  "..kmkkmkkmkkmkkmk.",
  "..kmmmmmmmmmmmmmk.",
  "...kmmmmmmmmmmmk..",
  "...kmmmmmmmmmmmk..",
  "....knnnkkkknnnk..",
  "....knnnk..knnnk..",
];
const P_CARRITO = { k: "#1e2a34", m: "#c6d2dc", n: "#2e3a44", r: "#c0392b" };

const BEISBOL = [    // la pelota: no sabe leer si el CMe es constante, creciente o decreciente (18 × 14)
  ".......kkkk.......",
  "...kkkkbbbbkkkk...",
  "..krrbbbbbbbbrrk..",
  "...krbbbbbbbbrk...",
  "..kbbrrbbbbrrbbk..",
  "..kbbbrbbbbrbbbk..",
  ".kbbbbrrbbrrbbbbk.",
  ".kbbbbrbbbbrbbbbk.",
  ".kbbbbrrbbrrbbbbk.",
  "..kbbbrbbbbrbbbk..",
  "..kbbrrbbbbrrbbk..",
  "...krbbbbbbbbrk...",
  "..krrbbbbbbbbrrk..",
  "...kkkkbbbbkkkk...",
];
const P_BEISBOL = { k: "#2a2420", b: "#f4f1e8", r: "#c0392b" };

const COHETE = [    // el cohete: saca mal la raíz cuando la producción viene elevada (18 × 14)
  "........kk........",
  ".......krrk.......",
  "......krrrrk......",
  ".....krrrrrrk.....",
  "....krwwaawwrk....",
  ".....kwwaawwk.....",
  ".....kaaaaaak.....",
  ".....kaaaaaak.....",
  ".....krwwwwrk.....",
  "....krrwwwwrrk....",
  "...krrrwwwwrrrk...",
  "..krrrrnnnnrrrrk..",
  ".krrrrrkffkrrrrrk.",
  "..kkkkkffffkkkkk..",
];
const P_COHETE = { k: "#1e1a24", r: "#c0392b", w: "#f0ece0", a: "#3f7fc0", n: "#4a4a52", f: "#f0a83c" };

const DOLAR = [    // el dólar: compra de los dos insumos cuando son sustitutos perfectos (18 × 14)
  "..................",
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  "kggggggggggggggggk",
  "kgddddddwwddddddgk",
  "kgdgdwwwwwwwddgdgk",
  "kgdddwddwwddddddgk",
  "kgdddwwwwwwwddddgk",
  "kgddddddwwdwddddgk",
  "kgdgdwwwwwwwddgdgk",
  "kgddddddwwddddddgk",
  "kggggggggggggggggk",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
];
const P_DOLAR = { k: "#1e2a1e", g: "#5f9a6a", d: "#2e5a3a", w: "#e2f0dc" };

const FICHADOR = [    // el fichador: cree que el CMg de corto plazo nunca es menor que el de largo (18 × 14)
  "..kkkkkkkkkkkkkk..",
  ".kmmmmmmmmmmmmmmk.",
  ".kmmmmooeeoommmmk.",
  ".kmmmoeekeeeommmk.",
  ".kmmmoeekeeeommmk.",
  ".kmmmoeekkkkommmk.",
  ".kmmmoeeeeeeommmk.",
  ".kmmmoeeeeeeommmk.",
  ".kmmmmooeeoommmmk.",
  ".kmmmnnnnnnnnmmmk.",
  ".kmmmnwwwwwwnmmmk.",
  ".kmmmnnnnnnnnmmmk.",
  ".kmmmmmmmmmmmmmmk.",
  "..kkkkkkkkkkkkkk..",
];
const P_FICHADOR = { k: "#231a14", m: "#8a6a4a", e: "#f0ece0", o: "#c2a05a", n: "#3a2e24", w: "#e8e2d2" };

const AGUILA = [    // jefe: el águila, que arma el costo de largo plazo desde la función de producción (18 × 17)
  "..................",
  "......kkkkkk......",
  ".....kwwwwwwk.....",
  ".....kwkwwkwk.....",
  "kkkkkkwwwwwwkkkkkk",
  "ndnndnwwoowwndnndn",
  "dnndnnwoooowdnndnn",
  "nndnndknoonknndnnd",
  "kdnndnnnnnnnndnndk",
  "knndnnnnnnnnnnndnk",
  ".kkkknnnnnnnnkkkk.",
  "....knnnnnnnnk....",
  "....knnnnnnnnk....",
  "....knnnnnnnnk....",
  ".....knnnnnnk.....",
  ".....koonnook.....",
  ".....kookkook.....",
];
const P_AGUILA = { k: "#1a1612", n: "#5a4430", d: "#44321f", w: "#f2ece0", o: "#e8b43c" };

const BUSAMARILLO = [    // el bus escolar amarillo, que es el vehículo de salida del distrito (32 × 16)
  "................................",
  "................................",
  "...kkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "..kaaaaaaaaaaaaaaaaaaaaaaaaaak..",
  "kkaaavvvvvavvvvvavvvvvavvvvvvvk.",
  "rraaavvvvvavvvvvavvvvvavvvvvvvk.",
  "rraaavvvvvavvvvvavvvvvavvvvvvvk.",
  "kknnnnnnnnnnnnnnnnnnnnnnnnnnnnk.",
  ".knnnnnnnnnnnnnnnnnnnnnnnnnnnnkk",
  "kknnnnngnnnnnnnnnnnnnnnngnnnnnrr",
  "aaaaagnnngaaaaaaaaaaaagnnngaaarr",
  "aaaaannnnnaaaaaaaaaaaannnnnaaakk",
  "aaaagnnnnngaaaaaaaaaagnnnnngaak.",
  "kkkkknnnnnkkkkkkkkkkkknnnnnkkk..",
  "....kgnnngk..........kgnnngk....",
  ".....kkgkk............kkgkk.....",
];
const P_BUSAMARILLO = { k: "#1e1a10", a: "#e8b41c", n: "#2a2620", v: "#9fc2cc", r: "#c0392b", g: "#9a9aa2" };

const AEROSTATO = [    // el aerostato: cree que con beneficio económico cero no se gana nada (18 × 14)
  ".....kkaaaakk.....",
  "....kaaaaaaaak....",
  "...krrrrrrrrrrk...",
  "..kaaaaaaaaaaaak..",
  "..kvvvvvvvvvvvvk..",
  "..kaaaaaaaaaaaak..",
  "..krrrrrrrrrrrrk..",
  "..kaaaaaaaaaaaak..",
  "...kvvvvvvvvvvk...",
  "....kaaaaaaaak....",
  ".....knnnnnnk.....",
  ".....knkkkknk.....",
  ".....kcccccck.....",
  ".....kcccccck.....",
];
const P_AEROSTATO = { k: "#2a1a1a", a: "#e8c45a", r: "#c0392b", v: "#2f7fb5", n: "#5a4a3a", c: "#8a6a3a" };

const ALFOMBRA = [    // la alfombra: quiere vender más caro que el precio del mercado (18 × 14)
  "..k.k.k.k.k.k.k...",
  ".kfkfkfkfkfkfkfk..",
  ".kfkfkfkfkfkfkfk..",
  ".krrrrrrrrrrrrrrk.",
  ".kraaaaaaaaaaaark.",
  ".kraaaaaaaaaaaark.",
  ".kraarrrvrrrraark.",
  ".kraarvrvvrrvaark.",
  ".kraarrrrrvrraark.",
  ".kraaaaaaaaaaaark.",
  ".krrrrrrrrrrrrrrk.",
  ".kfkfkfkfkfkfkfk..",
  ".kfkfkfkfkfkfkfk..",
  "..k.k.k.k.k.k.k...",
];
const P_ALFOMBRA = { k: "#2a1414", r: "#a8302a", a: "#2f6f8a", v: "#e8c45a", f: "#d9c8a0" };

const LAMPARA = [    // la lámpara: se asusta con la caída del ingreso aunque venda un bien inferior (18 × 14)
  "..................",
  "..................",
  ".......kk.......k.",
  "......kook.....kfk",
  "..kk.kooook...kfkk",
  ".kookkoooomkkkkkmm",
  "kookmmmmmmmmmmmmmm",
  "koomdmdmdmdmdmdmdm",
  "koommmmmmmmmmmkkkk",
  "koommmmmmmmmmmk...",
  ".kkmmmmmmmmmmmk...",
  "..kmmmmmmmmmmmk...",
  "...kkoooooookk....",
  ".....kkkkkkk......",
];
const P_LAMPARA = { k: "#2a2014", m: "#c9a23c", o: "#8a6a24", d: "#a8872c", f: "#f0a83c" };

const ROMANA = [    // la romana: no ve que el ingreso marginal es el precio (18 × 14)
  "......kmmmmk......",
  ".......kmmk.......",
  ".kkkkkkkmmkkkkkkk.",
  "kmmmmmmmmmmmmmmmmk",
  "kmmmmmmmmmmmmmmmmk",
  ".kkmkkmkkmkkmkmmk.",
  "..kmk.k..k.koooook",
  "..kmk......koooook",
  ".kkmkk......kkmkk.",
  "kpppppk....kpppppk",
  "pppppppk..kppppppp",
  "kpppppk....kpppppk",
  ".kkkkk......kkkkk.",
  "..................",
];
const P_ROMANA = { k: "#231a14", m: "#9a8a6a", p: "#c9a23c", o: "#6b5a3a" };

const DERVICHE = [    // el derviche: cree que quien maximiza nunca pierde (18 × 14)
  "......kffffk......",
  "......kffffk......",
  "......kffffk......",
  "......kffffk......",
  ".....kffffffk.....",
  "......kppppk......",
  "......kpkkpk......",
  "..kkkkkppppkkkkk..",
  ".kppppwwwwwwppppk.",
  "..kkkkwwwwwwkkkk..",
  "...kkwwwwwwwwkk...",
  ".kkwdwwwdwwwdwwkk.",
  "kwwwdwwwdwwwdwwwdk",
  "dwwwdwwwdwwwdwwwdw",
];
const P_DERVICHE = { k: "#2a2420", f: "#8a6a4a", p: "#d9a273", w: "#f2ece0", d: "#cfc6b4" };

const VASO = [    // el vaso: cree que subir el alquiler de las máquinas cambia la producción (18 × 14)
  "....kkkkkkkkkk....",
  "...kvvvvvvvvvvk...",
  "...kvvvvvvvvvvk...",
  "....kvvvvvvvvkkk..",
  "....kttttttttkook.",
  "....kttttttttkook.",
  ".....kttttttkkook.",
  "....kttttttttkook.",
  "....kttttttttkook.",
  "....kttttttttkkk..",
  "...kttttttttttk...",
  "..kppppppppppppk..",
  ".kppppppppppppppk.",
  ".kppppppppppppppk.",
];
const P_VASO = { k: "#2a1a14", v: "#dfe6ea", t: "#a8502a", p: "#c9a23c", o: "#9aa4ae" };

const SULTAN = [    // jefe: el sultán del bazar, que quiere ponerle precio al mercado (18 × 17)
  "....kkdwwdwrok....",
  "...kwwdwwdwrrwk...",
  "...kwwdwwdwrrwk...",
  "...kwwdwwdwwdwk...",
  "....kwdwwdwwdk....",
  ".....kppppppk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  "....kkppppppkk....",
  "..kkrrrnnnnrrrkk..",
  ".kppprrnnnnrrpppk.",
  ".kpppornnnnrrpppk.",
  ".kpppornnnnrrpppk.",
  "..kkrornnnnrrokk..",
  "...krorrrorrrok...",
  "...krorrrorrrok...",
  "...krorrrorrrok...",
];
const P_SULTAN = { k: "#1e1612", w: "#f2ece0", d: "#cfc6b4", p: "#d9a273", n: "#3a2e28", r: "#2f6f5a", o: "#e8c45a" };

const FERRY = [    // el ferry del Bósforo, que es el vehículo de salida del distrito (32 × 16)
  "..........kkkhhhhhkkkk..........",
  ".........knnnhhhhhhhhhkkkk......",
  ".........krrrrkkkhhhhhhhhhk.....",
  ".........krrrrk..kkkkhhhhhk.....",
  ".....kkkkkrrrrkkkkkkkkkkkk......",
  "....kwwwwwrrrrwwwwwwwwwwwwkk....",
  "....kwwvvvwvvvwvvvwvvvwvvvwwk...",
  "....kwwvvvwvvvwvvvwvvvwvvvwwk...",
  "....kwwwwwwwwwwwwwwwwwwwwwwwk...",
  "..kkkwwwwwwwwwwwwwwwwwwwwwwwkk..",
  ".kooooooooooooooooooooooooooook.",
  "kcccccccccccccccccccccccccccccck",
  "kcccccccccccccccccccccccccccccck",
  "kcccccccccccccccccccccccccccccck",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  "................................",
];
const P_FERRY = { k: "#1e1a18", c: "#2f5a74", o: "#e8c45a", w: "#f2ece0", v: "#7fb0c4", r: "#a8302a", n: "#2a2420", h: "#c6ccd2" };



const MULA = [    // la mula terca: mezcla la regla de cierre del corto plazo con la del largo (18 × 14)
  "..................",
  "..................",
  "..kkkkkkkkk..kkkk.",
  ".kssssssssskkmmmmk",
  ".kstsstsstskkmmmmk",
  ".kyryryryryrmmmmmk",
  ".kmmmmmmmmmmmmkmmk",
  ".knmmmmmmmmmmmmmhh",
  ".knmmmmmmmmmmmmmhh",
  "knmmmmmmmmmmmmmmhh",
  "knmmmmmmmmmmkkkkkk",
  "nkkmmkkkkmmk......",
  "k.kmmk..kmmk......",
  "...kk....kk.......",
];
const P_MULA = { k: "#2a2018", m: "#8a6a4a", n: "#5a4030", h: "#c0a088", s: "#e0d2b0", t: "#a89060", r: "#c0392b", y: "#e8b43c" };

const VUELTIAO = [    // el sombrero vueltiao: no sabe que en el largo plazo el beneficio es CERO (18 × 14)
  "........kkk.......",
  "......kkwwwkk.....",
  ".....knwnwnwnk....",
  "....knwnwnwnwnk...",
  "....kwwwwwwwwwk...",
  "....kwwnwwwnwwk...",
  "....kwnwnwnwnwk...",
  "...kknwnwnwnwnkk..",
  ".kkwwwwwwwwwwwwwkk",
  "kwwwwwwwwwwwwwwwww",
  "kwnwnwnwnwnwnwnwnw",
  "knwnwnwnwnwnwnwnwn",
  ".kkwwwwwwwwwwwwwkk",
  "...kkkkkkkkkkkkk..",
];
const P_VUELTIAO = { k: "#201c18", w: "#efe6d2", n: "#2e2822" };

const AREPA = [    // la arepa: cree que no entran empresas nuevas aunque el beneficio sea positivo (18 × 14)
  ".........k........",
  ".....kkkkokkkk....",
  "....koooooooook...",
  "...kooaaaaaaaook..",
  "..kooaaaaaaaaaook.",
  ".kooaataaaaaaaaook",
  ".kooaaaqqfqqaaaook",
  ".koaaaaqfqqfaaaaok",
  ".kooaaafqqfqaaaook",
  ".kooataataaaaaaook",
  "..kooaaaaaaataook.",
  "...kooaaaaaaaook..",
  "....koooooooook...",
  ".....kkkkokkkk....",
];
const P_AREPA = { k: "#3a2a14", a: "#f0dc9a", o: "#c89a4a", t: "#8a6428", q: "#fdf6e0", f: "#e8d48a" };

const ACORDEON = [    // el acordeón: cree que nadie se va del mercado aunque esté perdiendo (18 × 14)
  "..................",
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  "kooooonnnnnnoooook",
  "krrrrrgfgfgfrrrrrk",
  "krwrwrgfgfgfrwrwrk",
  "krrrrrgfgfgfrrrrrk",
  "krwrwrgfgfgfrwrwrk",
  "krrrrrgfgfgfrrrrrk",
  "krwrwrgfgfgfrwrwrk",
  "krrrrrgfgfgfrrrrrk",
  "krrrrrgfgfgfrrrrrk",
  "krrrrrnnnnnnrrrrrk",
  ".kkkkkkkkkkkkkkkk.",
];
const P_ACORDEON = { k: "#201814", r: "#a8302a", f: "#e8d8b8", g: "#b09868", n: "#4a3a28", w: "#f4ece0", o: "#e8b43c" };

const GRANO = [    // el grano de café: se cree capaz de ponerle precio al mercado entero (18 × 14)
  ".......kvvvk......",
  "......kgvvvvk.....",
  ".....kgggsgddk....",
  "....kggggsgdddk...",
  "...kggggssggdddk..",
  "...kgggggsggdddk..",
  "..kggggggsggddddk.",
  "..kggggggsgggdddk.",
  "..kgggggsggggdddk.",
  "...kggggsggggddk..",
  "...kggggssgggddk..",
  "....kgggsgggggk...",
  ".....kggsggggk....",
  "......kgsgggk.....",
];
const P_GRANO = { k: "#2a1a0e", g: "#9a5a2a", d: "#7a4420", s: "#e8c89a", v: "#4a8a3a" };

const ORQUIDEA = [    // la orquídea: no ve que un insumo más caro sube el CMe Y el CMg en el largo plazo (18 × 14)
  ".......kpppk......",
  "......kpppppk.....",
  "..kkkkkpppppkkkkk.",
  ".kqqqqkpppppkqqqqk",
  "kqqqqqqplllpqqqqqq",
  "kqqqqqqlllllqqqqqq",
  ".kqqqqlllylllqqqqk",
  "..kpppllyyyllpppk.",
  "..kppplllylllpppk.",
  ".kppppplllllpppppk",
  "..kppppklllkppppk.",
  "..kpppk.kvvvvpppk.",
  "...kkk..kvvvvvkk..",
  "........kvvkkk....",
];
const P_ORQUIDEA = { k: "#2a1830", p: "#c86aa8", q: "#e892c8", l: "#7a2a6a", y: "#f0d050", v: "#3a7a3a" };

const ELDORADO = [    // jefe: El Dorado, convencido de que el beneficio extraordinario dura para siempre (18 × 17)
  "..kokkoooooookkok.",
  "..koooooooooooook.",
  "..koooooooooooook.",
  "...kooggggggoook..",
  "....kkggggggokk...",
  ".....kgkggkgk.....",
  "....koggggggok....",
  "....kogddddgok....",
  "....kkggggggkk....",
  "..kkgodoodoodgkk..",
  ".kgggdoodoodogggk.",
  ".kgggggfefegggggk.",
  ".kgggggefefgggggk.",
  "..kkgggfefegggkk..",
  "...kgggefefgggk...",
  "...kgdddggdddgk...",
  "...kgdddggdddgk...",
];
const P_ELDORADO = { k: "#2a200a", o: "#f0c838", g: "#d8a428", d: "#9a6a14", e: "#2a8a5a", f: "#4ab07a" };

const CHIVA = [    // la chiva, el bus escalera que es el vehículo de salida del distrito (32 × 16)
  "...kk....kk....kk....kk.........",
  "..kbbk..kbbk..kbbk..kbbk........",
  "..kbbkkkkbbkkkkbbkkkkbbkkkkk....",
  ".krbbrrrrbbrrrrbbrrrrbbrrrrrk...",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrkkk.",
  ".kyyyyyyyyyyyyyyyyyyyyyyyyyyaaak",
  ".kyyyyyyyyyyyyyyyyyyyyyyyyyyaaak",
  ".kaavvvvavvvvavvvvavvvvaaaaawwwk",
  ".kaavvvvavvvvavvvvavvvvaaaaawwwk",
  ".kaavvvvavvvvavvvvavvvvaaaaaaffk",
  ".kyyyyyyyyyyyyyyyyyyyyyyyyyyaffk",
  ".kaaaaaaaaaaaaaaaaaaaaaaaaaaaaak",
  "knnnngggnnnnngggnnnnnnngggnnnnnn",
  ".kkkgnnngkkkgnnngkkkkkgnnngkkkkk",
  "...kgnnngk.kgnnngk...kgnnngk....",
  "....kgngk...kgngk.....kgngk.....",
];
const P_CHIVA = { k: "#201a10", a: "#e8d44a", r: "#c0392b", y: "#3f7fc0", v: "#f4ecd8", w: "#cfe4ee", f: "#f8e05a", n: "#2a2418", g: "#9a9a92", b: "#6b8a3a" };

const RICKSHAW = [    // el rickshaw: no despeja la q al armar la oferta de la empresa (18 × 14)
  ".....kkkkkkkkkk...",
  "....knnnnnnnnnnk..",
  "...kknnnnnnnnnnk..",
  "..knnnaaaaaaaaak..",
  "..knnnavvvvvvaak..",
  ".kaaaaavvvvvvaak..",
  ".kfaaaavvvvvvaak..",
  ".kaaaaaaaaaaaaak..",
  ".kaaaaaaaaaaaaak..",
  ".kaaaaaaaaaaaaak..",
  "..kgngnnnnnngngnk.",
  ".kgnnngkkkkgnnngk.",
  ".kgnnngk..kgnnngk.",
  "..kgngk....kgngk..",
];
const P_RICKSHAW = { k: "#1e2014", a: "#3f8a4a", n: "#2a2a24", v: "#e8e2cc", f: "#f2d24a", g: "#9a9a92" };

const ELEFANTE = [    // el elefante: se olvida de multiplicar por todas las empresas (18 × 14)
  "..................",
  ".............kkkk.",
  "............kyyyyk",
  "...........koeyyek",
  "..........koooeeee",
  "..kkkkkkkkkoooekee",
  ".keyrryrryroooeeee",
  ".keyrryrryroooeeee",
  ".keeeeeeeeeeoeeddk",
  ".keeeeeeeeeeekkddk",
  ".keeeeeeeeeeekkddk",
  ".keeeeeeeeeeekkddk",
  "..kddkddkddkk.kddk",
  "..kddkddkddk..kddd",
];
const P_ELEFANTE = { k: "#241e1c", e: "#a09aa6", d: "#726c7c", o: "#c45a7a", r: "#c0392b", y: "#e8b43c" };

const VACA = [    // la vaca: multiplica la demanda sin haber despejado la q (18 × 14)
  "..................",
  "..................",
  "..................",
  "............kk.kk.",
  "..kkkkkkkkkkookook",
  ".kwwwwwwwwwoookook",
  ".knwnnwwwwwowwwwwk",
  ".knwnnwnnnwowwkwwk",
  "knwwwwwnnnwowwwppp",
  "knwwwwwwwwwowwwppp",
  "nkwwwwwwwwwowwwppp",
  "k.kwwkkkwwkkkkkkkk",
  "..kwwk.kwwk.......",
  "..knnk.knnk.......",
];
const P_VACA = { k: "#2a2420", w: "#f0ece0", n: "#8a6a4a", o: "#e8923c", p: "#d8a090" };

const BARRILETE = [    // el barrilete: se queda con el ingreso y no le resta el costo (18 × 14)
  "........kkk.......",
  "......kkrkakk.....",
  ".....krrrkaaak....",
  "....krrrrkaaaak...",
  "...krrrrrkaaaaak..",
  "..kkkkkkkkkkkkkkk.",
  "..krrrrrrkaaaaaak.",
  "...kkrrrrkaaaakk..",
  ".....krrrkaaak....",
  "......krrkaak.....",
  ".......krkak......",
  ".......kkkk.......",
  "....kkkyyk........",
  "...kvvkkk.........",
];
const P_BARRILETE = { k: "#2a1a24", r: "#c0392b", a: "#3f7fc0", y: "#e8b43c", v: "#4a9a5a" };

const SAMOSA = [    // la samosa: elige la q menor, donde el CMg todavía baja (18 × 14)
  ".........k........",
  "........kok.......",
  ".......komk.......",
  ".......kommk......",
  "......kommmmk.....",
  "......kommmbk.....",
  ".....kommmmmmk....",
  "....kmombmmmmmk...",
  "....kommmmmmbmk...",
  "...kmommmmmmmmmk..",
  "..kmombmmmmmmmmmk.",
  "..kmommmmmmmmbmmk.",
  ".kmommommommommomk",
  ".kmommommommommomk",
];
const P_SAMOSA = { k: "#3a2410", m: "#d9a24a", o: "#a8702a", b: "#f0c878" };

const COLADOR = [    // el colador: cierra apenas ve una pérdida, sin mirar el costo fijo (18 × 14)
  "..................",
  "..................",
  ".............kkkkk",
  ".kkkkkkkkkkkkwwwww",
  "ksssssssssssswwwww",
  "khmmhmmhmmhmmhkkkk",
  ".kmmjmmhjmhmmk....",
  ".kmmhmjhmmjmmk....",
  "..kmhmmhmmhmk.....",
  "...khmmhmmhk......",
  "....kkmhmkk.......",
  "...kttkttkkk......",
  "....kkkttkttk.....",
  "......kttkkk......",
];
const P_COLADOR = { k: "#231a14", m: "#c4ccd4", h: "#707880", s: "#e4eaf0", w: "#8a5a2a", j: "#3f5a2a", t: "#c8641e" };

const MAHARAJA = [    // jefe: el marajá de los telares, que pide el problema completo (18 × 17)
  ".....kkorrokk.....",
  "....kttorrottk....",
  "...kottottottok...",
  "...kottottottok...",
  "....kttottottk....",
  "....kttottottk....",
  ".....kppppppk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  ".....knnnnnnk.....",
  "....kkppppppkk....",
  "..kkrrrwwwwrrrkk..",
  ".kppprrwwwwrrpppk.",
  ".kppprrwwwwropppk.",
  ".kppprowwwworpppk.",
  "..kkrorwwwwrrrkk..",
  "...korrwwwwrrrk...",
];
const P_MAHARAJA = { k: "#1e1612", t: "#f0e8d4", o: "#e8b43c", p: "#c98a4e", n: "#3a2e28", r: "#8a2a6a", w: "#f4eee2" };

const ALIEN = [    // el marciano: cree que el monopolio es precio aceptante (18 × 14)
  "....k........k....",
  ".....k......k.....",
  "......kggggggk....",
  "....kggggggggggk..",
  "...kgggwwggwwgggk.",
  "...kggwkkggkkwggk.",
  "...kgggwwggwwgggk.",
  "....kggggggggggk..",
  ".....kgggkkgggk...",
  "......kggggggk....",
  "....kkgggggggkk...",
  "...kgk.kgggk.kgk..",
  "...kk..kg.gk..kk..",
  ".......kk.kk......",
];
const P_ALIEN = { k: "#14201a", g: "#6ad06a", w: "#f4f8f0" };

const OVNI = [    // el ovni: cree que el monopolio puede cobrar lo que quiera (18 × 14)
  "..................",
  "......kkkkkk......",
  ".....kccccccck....",
  "....kcwccccccck...",
  "....kccccccccck...",
  "..kkkkkkkkkkkkkkk.",
  ".kmmmmmmmmmmmmmmmk",
  "kmmymmmymmmymmmymk",
  ".kmmmmmmmmmmmmmmk.",
  "..kkkkkkkkkkkkkk..",
  "....k..k..k..k....",
  "...yy.yy..yy.yy...",
  "..................",
  "..................",
];
const P_OVNI = { k: "#141420", c: "#9fe0f0", w: "#ffffff", m: "#8a92a6", y: "#f2d24a" };

const ASTRONAUTA = [    // el astronauta: no duplica la pendiente para sacar el IMg (18 × 14)
  "......kkkkkk......",
  ".....kwwwwwwk.....",
  "....kwwkkkkwwk....",
  "....kwkoooobkk....",
  "....kwkoooobwk....",
  "....kwwkkkkwwk....",
  ".....kwwwwwwk.....",
  "...kkwwwrrwwwkk...",
  "..kwwkwwrrwwkwwk..",
  "..kwk.kwwwwwk.kwk.",
  "..kk..kwwwwwk..kk.",
  "......kwwkwwk.....",
  "......kwwkwwk.....",
  ".....kkkk.kkkk....",
];
const P_ASTRONAUTA = { k: "#1a1a22", w: "#eef0f4", o: "#f0a83c", b: "#ffe2a8", r: "#c0392b" };

const SATELITE = [    // el satélite: produce donde el ingreso total es máximo (18 × 14)
  "..................",
  "kkkkk........kkkkk",
  "kbbbk........kbbbk",
  "kbbbk...kk...kbbbk",
  "kbbbkkkkmmkkkkbbbk",
  "kbbbk..kmmk..kbbbk",
  "kbbbk..kmmk..kbbbk",
  "kkkkk..kmmk..kkkkk",
  "........kk........",
  ".......k..k.......",
  "......k....k......",
  ".....ky....yk.....",
  "..................",
  "..................",
];
const P_SATELITE = { k: "#141420", b: "#3a6ab0", m: "#c6ccd6", y: "#f2d24a" };

const METEORITO = [    // el meteorito: cree que en el largo plazo el monopolio queda en cero (18 × 14)
  "..................",
  "..o...............",
  "...oo....kkkkk....",
  "....ooo.kmmmmmk...",
  ".....oookmdmmmmk..",
  "......okmmmmdmmmk.",
  ".......kmwkmmwkmk.",
  ".......kmmmmmmmmk.",
  ".......kmdmkkmmdk.",
  "........kmmmmmmk..",
  ".........kmmdmk...",
  "..........kkkk....",
  "..................",
  "..................",
];
const P_METEORITO = { k: "#1a1410", m: "#8a5a3a", d: "#5a3a26", o: "#f0a83c", w: "#ffffff" };

const ROBOTIN = [    // el robotín: produce en el tramo inelástico (18 × 14)
  "........kk........",
  "........kr........",
  "....kkkkkkkkkk....",
  "....kmmmmmmmmk....",
  "....kmcckmcckk....",
  "....kmmmmmmmmk....",
  "....kmkkkkkkmk....",
  "....kkkkkkkkkk....",
  "..kkkmmmmmmmmkkk..",
  "..kmkmyymmyymkmk..",
  "..kmkmmmmmmmmkmk..",
  "....kmmmmmmmmk....",
  "....kmk....kmk....",
  "...kkkk....kkkk...",
];
const P_ROBOTIN = { k: "#141420", m: "#a8b2c2", c: "#5ae0f0", r: "#e83a3a", y: "#f2d24a" };

const EMPERADOR = [    // jefe: el dueño del oxígeno, la única empresa del planeta (18 × 17)
  "....y..y..y..y....",
  "....yyyyyyyyyy....",
  "....yryyyryyyy....",
  "....kkkkkkkkkk....",
  "...kppppppppppk...",
  "...kpkkppppkkpk...",
  "...kpwkppppwkpk...",
  "...kppppppppppk...",
  "....kpppkkpppk....",
  ".....kppppppk.....",
  "...kkvvvvvvvvkk...",
  "..kvvvvyyyyvvvvk..",
  ".kvvvvvyyyyvvvvvk.",
  ".kpvvvvvyyvvvvvpk.",
  ".kpkvvvvvvvvvvkpk.",
  "..kkvvvvvvvvvvkk..",
  "...kvvvvkkvvvvk...",
];
const P_EMPERADOR = { k: "#14101a", y: "#f2c84a", r: "#e83a5a", p: "#8ad0a0", w: "#ffffff", v: "#6a3ab0" };

const NAVE = [    // la nave, que es el vehículo de salida del planeta (32 × 16)
  "................................",
  "................................",
  "..........kkkkkk................",
  ".........kccccccck..............",
  "........kcwccccccck.............",
  ".kkkkkkkkkkkkkkkkkkkkkkkkk......",
  "kmmmmmmmmmmmmmmmmmmmmmmmmmkk....",
  "kmrrmmmmmmmmmmmmmmmmmmmmmmmmkk..",
  "kmmmmmyymmmyymmmyymmmyymmmmmmmk.",
  "kmmmmmmmmmmmmmmmmmmmmmmmmmmmmkk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "....kmmk..........kmmk..........",
  "...kmmmmk........kmmmmk.........",
  "..oooooooo......oooooooo........",
  "...oyyyyo........oyyyyo.........",
  "....oooo..........oooo..........",
];
const P_NAVE = { k: "#141420", m: "#c6ccd6", c: "#9fe0f0", w: "#ffffff", r: "#c0392b", y: "#f2d24a", o: "#f0a83c" };

const ANILLO = [    // el anillo: cree que en el monopolio el IMg es igual al precio (18 × 14)
  "..................",
  "......kkkkkk......",
  "....kkooooookk....",
  "...kooywwooyook...",
  ".kkkooykkooykookkk",
  "kppkoooooooookpppk",
  "kpppkkkkkkkkkkpppk",
  ".kkppppppppppppkk.",
  "...kkkooooooookk..",
  "....kooookkoook...",
  ".....kooooooook...",
  "......kkkkkkkk....",
  "..................",
  "..................",
];
const P_ANILLO = { k: "#1a1420", o: "#e8b86a", y: "#fff2c0", w: "#ffffff", p: "#c49a5a" };

const SONDA = [    // la sonda: no ve que el monopolio produce menos que la competencia (18 × 14)
  "........kk........",
  "........kr........",
  ".......kkkk.......",
  "......kmmmmk......",
  "..kkkkmmccmmkkkk..",
  "..kbbkmmccmmkbbk..",
  "..kbbkmmmmmmkbbk..",
  "..kkkkmmmmmmkkkk..",
  "......kmmmmk......",
  ".......kmmk.......",
  "......kk..kk......",
  ".....ky....yk.....",
  "..................",
  "..................",
];
const P_SONDA = { k: "#141420", r: "#ff4a4a", m: "#c6ccd6", c: "#5ae0f0", b: "#e8a83a", y: "#f2d24a" };

const ASTEROIDE = [    // el asteroide: cree que el monopolio no le quita nada a la sociedad (18 × 14)
  "..................",
  ".......kkkkk......",
  ".....kkgggggkk....",
  "....kgggdggggk....",
  "...kggwkggwkggk...",
  "...kgggggggggdk...",
  "..kgdgggkkgggggk..",
  "..kggggggggdgggk..",
  "...kgggdgggggggk..",
  "...kgggggggdggk...",
  "....kkgggggggk....",
  "......kkkkkkk.....",
  "..................",
  "..................",
];
const P_ASTEROIDE = { k: "#141418", g: "#8a8a96", d: "#5a5a66", w: "#ffffff" };

const CRISTAL = [    // el cristal: confunde el excedente del consumidor con el del productor (18 × 14)
  "........kk........",
  ".......kcck.......",
  "......kcwcck......",
  ".....kccwccck.....",
  "....kcccccccck....",
  "...kccwkcckwcck...",
  "...kcccccccccck...",
  "....kcccckkccck...",
  ".....kcccccccck...",
  "......kcccccck....",
  ".......kcccck.....",
  "........kcck......",
  ".........kk.......",
  "..................",
];
const P_CRISTAL = { k: "#142030", c: "#9ad8f0", w: "#ffffff" };

const GUSANO = [    // el gusano: cree que el costo fijo cambia la producción óptima (18 × 14)
  "..................",
  "..................",
  "............kkkk..",
  "...........kvvvvk.",
  "..........kvwkvwk.",
  "..........kvvvvvk.",
  "..kkkk...kvvvvvk..",
  ".kvvvvk.kvvvvvk...",
  "kvvvvvvkvvvvvk....",
  "kvvkvvvvvvvvk.....",
  ".kvvvvvvvvvk......",
  "..kkvvvvvkk.......",
  "....kkkkk.........",
  "..................",
];
const P_GUSANO = { k: "#14201a", v: "#b06ad0", w: "#ffffff" };

const MEDUSA = [    // la medusa: no sabe qué insumos usar para producir lo óptimo (18 × 14)
  "......kkkkkk......",
  "....kkppppppkk....",
  "...kppwppppwppk...",
  "..kppwkppppwkppk..",
  "..kppppppppppppk..",
  "..kppppkkkkppppk..",
  "...kkkkkkkkkkkk...",
  "...k.p.k.p.k.p.k..",
  "...p.k.p.k.p.k.p..",
  "...k.p.k.p.k.p.k..",
  "...p...p...p...p..",
  "..................",
  "..................",
  "..................",
];
const P_MEDUSA = { k: "#201428", p: "#e870b0", w: "#ffffff" };

const REYSATURNO = [    // jefe: el rey de los anillos, dueño del único oxígeno de Titán (18 × 17)
  "....y..y..y..y....",
  "....yyyyyyyyyy....",
  "....ycyyyyyycy....",
  "....kkkkkkkkkk....",
  "...koooooooooook..",
  "...kokkoooookkok..",
  "...kowkoooooowkk..",
  "...koooooooooook..",
  "kkkkkooookkoookkkk",
  "kppppkoooooookpppk",
  ".kkkpppkkkkkpppkk.",
  "...kvvvvvvvvvvk...",
  "..kvvvyyyyyyvvvk..",
  ".kvvvvvyyyyvvvvvk.",
  ".kvvvvvvyyvvvvvvk.",
  "..kkvvvvvvvvvvkk..",
  "...kvvvvkkvvvvk...",
];
const P_REYSATURNO = { k: "#1a1420", y: "#f2c84a", c: "#5ae0f0", o: "#e8b86a", w: "#ffffff", p: "#c49a5a", v: "#3a5ab0" };

const LENTES = [    // los lentes inteligentes: no ven que en primer grado no queda excedente del consumidor (18 × 14)
  "..................",
  "..................",
  "..................",
  "kkkkkkkkkkkkkkkkkk",
  "kccccck....kccccck",
  "kcwccckkkkkkcwccck",
  "kccccck....kccccck",
  "kcccrck....kcccrck",
  ".kkkkk......kkkkk.",
  "..................",
  "..................",
  "..................",
  "..................",
  "..................",
];
const P_LENTES = { k: "#141420", c: "#5ae0f0", w: "#ffffff", r: "#e83a5a" };

const BOLETO = [    // el boleto: cree que con discriminación perfecta sigue habiendo PES (18 × 14)
  "..................",
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  ".kyyyyyyyyyyyyyyk.",
  "kyykyyyyyyyyyykyyk",
  "kyyyyrrrrrrrryyyyk",
  ".kyyyyyyyyyyyyyyk.",
  ".kyyyrryyyyrryyyk.",
  "kyyyyyyyyyyyyyyyyk",
  "kyykyyyyyyyyyykyyk",
  ".kyyyyyyyyyyyyyyk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
  "..................",
];
const P_BOLETO = { k: "#201a10", y: "#f2d24a", r: "#c0392b" };

const CAJOTA = [    // la cajota: no reconoce el descuento por mayor, el segundo grado (18 × 14)
  "..................",
  "...kkkkkkkkkkkk...",
  "..kmmmmmmmmmmmmk..",
  ".kmmmmmmmmmmmmmmk.",
  ".kkkkkkkkkkkkkkkk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kbbwkbbbbbbwkbbk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kbbbbbkkkkbbbbbk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kbbrrrrrrrrrrbbk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
];
const P_CAJOTA = { k: "#1e140c", m: "#d8a860", b: "#b07a40", w: "#ffffff", r: "#c0392b" };

const ESCALERA = [    // la escalera: cree que se discrimina aunque los dos grupos tengan la misma elasticidad (18 × 14)
  "..................",
  "............kkkkk.",
  "............kgggk.",
  "........kkkkkgggk.",
  "........kgggggggk.",
  "....kkkkkgggggggk.",
  "....kgwkgggwkggk..",
  "kkkkkgggggggggggk.",
  "kgggggggggggggggk.",
  "kgggggggggggggggk.",
  "kggggggkkkkggggk..",
  "kgggggggggggggggk.",
  "kkkkkkkkkkkkkkkkk.",
  "..................",
];
const P_ESCALERA = { k: "#141c14", g: "#7ac07a", w: "#ffffff" };

const DNI = [    // el DNI: no sabe qué grupo paga más en el tercer grado (18 × 14)
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kbkkkkbbbbbbbbbk.",
  ".kbkppkbmmmmmmbbk.",
  ".kbkpwkbbbbbbbbbk.",
  ".kbkppkbmmmmbbbbk.",
  ".kbkkkkbbbbbbbbbk.",
  ".kbbbbbbmmmmmmmbk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kbmmmmmmmmmmmbbk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
  "..................",
];
const P_DNI = { k: "#141420", b: "#bfe0f0", p: "#e8b896", w: "#ffffff", m: "#5a6a8a" };

const LUNITA = [    // la lunita de Ío: cree que el ingreso de primer grado es precio por cantidad (18 × 14)
  "......kkkkkk......",
  "....kkyyyyyykk....",
  "...kyyoyyyyyyyk...",
  "..kyyyyyyyoyyyyk..",
  "..kyywkyyyywkyyk..",
  ".kyyyyyyyyyyyyyyk.",
  ".kyoyyyyyyyyyoyyk.",
  ".kyyyykkkkkkyyyyk.",
  "..kyyyyyyyyyyyyk..",
  "..kyyyyyoyyyyyyk..",
  "...kyyyyyyyyyyk...",
  "....kkyyyyyykk....",
  "......kkkkkk......",
  "..................",
];
const P_LUNITA = { k: "#2a1a08", y: "#f2d24a", o: "#e8763a", w: "#ffffff" };

const JUPITERINO = [    // jefe: el señor de Júpiter, que le cobra distinto a cada luna (18 × 17)
  "....r..r..r..r....",
  "....rrrrrrrrrr....",
  "....ryrrrrrryr....",
  "....kkkkkkkkkk....",
  "...koooooooooook..",
  "...kccccccccccck..",
  "...kowkoooooowkk..",
  "...koooooooooook..",
  "...kccckkkkcccck..",
  "....koooooooook...",
  "...kkrrrrrrrrrkk..",
  "..krrrrryyrrrrrk..",
  ".krrrrryyyyrrrrrk.",
  ".kcrrrrryyrrrrrck.",
  ".kckrrrrrrrrrrkck.",
  "..kkrrrrrrrrrrkk..",
  "...krrrrkkrrrrk...",
];
const P_JUPITERINO = { k: "#1a1010", r: "#c0502a", y: "#f2d24a", o: "#e8c08a", c: "#c08a5a", w: "#ffffff" };

const BOTELLA = [    // la botella: cree que todas las bebidas de la estación son idénticas (18 × 14)
  "........kk........",
  ".......kwwk.......",
  ".......kkkk.......",
  "......kbbbbk......",
  ".....kbbbbbbk.....",
  ".....kbwbbbbk.....",
  ".....krrrrrrk.....",
  ".....kryykyrk.....",
  ".....krrrrrrk.....",
  ".....kbbbbbbk.....",
  ".....kbkbbkbk.....",
  ".....kbbbbbbk.....",
  "......kkkkkk......",
  "..................",
];
const P_BOTELLA = { k: "#101828", w: "#ffffff", b: "#5ac8e8", r: "#e8503a", y: "#f2d24a" };

const LETRERO = [    // el letrero de neón: cree que con tantas tiendas nadie puede poner su precio (18 × 14)
  "kkkkkkkkkkkkkkkkkk",
  "kppppppppppppppppk",
  "kpwppwppwppwppwppk",
  "kppppppppppppppppk",
  "kpkkpkkpkkpkkpkkpk",
  "kppppppppppppppppk",
  "kkkkkkkkkkkkkkkkkk",
  "......kk..kk......",
  "......kk..kk......",
  "......kk..kk......",
  "......kk..kk......",
  "....kkkkkkkkkk....",
  "..................",
  "..................",
];
const P_LETRERO = { k: "#140a20", p: "#e85ac8", w: "#ffffff" };

const CAJERO = [    // el robocajero: cree que el beneficio positivo dura para siempre (18 × 14)
  "......kkkkkk......",
  ".....kmmmmmmk.....",
  ".....kmcckcck.....",
  ".....kmmmmmmk.....",
  ".....kmkkkkmk.....",
  "......kkkkkk......",
  "..kkkkkkkkkkkkkk..",
  "..kggggggggggggk..",
  "..kgyykgggykyygk..",
  "..kggggggggggggk..",
  "..kgkkkkkkkkkkgk..",
  "..kggggggggggggk..",
  "..kkkkkkkkkkkkkk..",
  "..................",
];
const P_CAJERO = { k: "#101420", m: "#a8b2c2", c: "#5ae0f0", g: "#4a8a6a", y: "#f2d24a" };

const BURBUJA = [    // la burbuja: cree que en competencia monopolística no hay pérdida social (18 × 14)
  "......kkkkkk......",
  "....kkcccccckk....",
  "...kcwwcccccccck..",
  "..kcwwccccccccck..",
  "..kcwccckcckcccck.",
  ".kcccccccccccccck.",
  ".kcccccccccccccck.",
  ".kcccckcccccccck..",
  "..kccccckkkcccck..",
  "..kcccccccccccck..",
  "...kccccccccccck..",
  "....kkcccccckk....",
  "......kkkkkk......",
  "..................",
];
const P_BURBUJA = { k: "#102030", c: "#9ad8f0", w: "#ffffff" };

const CALAMAR = [    // el calamar: cree que la empresa produce en su escala mínima eficiente (18 × 14)
  "......kkkkkk......",
  ".....kppppppk.....",
  "....kppppppppk....",
  "....kpwkppwkpk....",
  "....kppppppppk....",
  "....kppppppppk....",
  ".....kkkkkkkk.....",
  "....kp.kp.kp.k....",
  "...kp.kp..kp.kp...",
  "...kp..kp.kp..kp..",
  "..kp...kp..kp..kp.",
  "..k....k....k...k.",
  "..................",
  "..................",
];
const P_CALAMAR = { k: "#201018", p: "#c05ab0", w: "#ffffff" };

const TRITONCITO = [    // el tritoncito: confunde P = CMe > CMg con P = CMg (18 × 14)
  "..................",
  "......kkkkkk......",
  ".....kppppppk.....",
  "....kppwkpwkpk....",
  "....kppppppppk....",
  ".....kppkkppk.....",
  "......kppppk......",
  "....kkkbbbbkkk....",
  "...kbbbbbbbbbbk...",
  "...kbkbbbbbbkbk...",
  "....kbbbbbbbbk....",
  ".....kbbkkbbk.....",
  ".....kkk..kkk.....",
  "..................",
];
const P_TRITONCITO = { k: "#10141e", p: "#e8b0c0", w: "#ffffff", b: "#3a6ac0" };

const NEPTUNIO = [    // jefe: el administrador de la estación, que reparte los puestos del mercado (18 × 17)
  ".....b..b..b......",
  ".....bbbbbbb......",
  ".....bcbbbcb......",
  "....kkkkkkkkk.....",
  "...kpppppppppk....",
  "...kpkkpppkkpk....",
  "...kpwkpppwkpk....",
  "...kpppppppppk....",
  "...kppkkkkkppk....",
  "....kpppppppk.....",
  "...kkbbbbbbbkk....",
  "..kbbbbcccbbbbk...",
  ".kbbbbbcccbbbbbk..",
  ".kpbbbbbcbbbbbpk..",
  ".kpkbbbbbbbbbkpk..",
  "..kkbbbbbbbbbkk...",
  "...kbbbbkbbbbk....",
];
const P_NEPTUNIO = { k: "#0a1020", b: "#2a5ab0", c: "#5ae0f0", p: "#b0c8e0", w: "#ffffff" };

const NUBEACIDA = [    // la nube ácida: cree que la contaminación de la fábrica hace producir de menos (18 × 14)
  "..................",
  "......kkkkk.......",
  "....kkgggggkk.....",
  "...kgggggggggkk...",
  "..kggwkggggwkggk..",
  ".kgggggggggggggk..",
  "kggggggkkkkgggggk.",
  ".kkggggggggggggkk.",
  "...kkkkkkkkkkkk...",
  "....g...g...g.....",
  "...g...g...g......",
  "..g...g...g.......",
  "..................",
  "..................",
];
const P_NUBEACIDA = { k: "#1a2010", g: "#c8d84a", w: "#ffffff" };

const CHIMENEA = [    // la chimenea: cree que se arregla la contaminación con un subsidio (18 × 14)
  "....ggg...........",
  "...ggggg..........",
  "....ggg...........",
  "...kkkkk..........",
  "...krrrk..........",
  "...krrrk..........",
  "...krrrkkkkkkkkkk.",
  "...krrrrrrrrrrrrk.",
  "...krwkrrrrrwkrrk.",
  "...krrrrrrrrrrrrk.",
  "...krrrkkkkkkrrrk.",
  "...krrrrrrrrrrrrk.",
  "...kkkkkkkkkkkkkk.",
  "..................",
];
const P_CHIMENEA = { k: "#1a1010", r: "#a84a3a", w: "#ffffff", g: "#9a9a8a" };

const CIGARRO = [    // el cigarro: no ve que fumar molesta a un tercero que no compró nada (18 × 14)
  "..................",
  "............g.....",
  "...........g.g....",
  "............g.....",
  "...........g......",
  "..................",
  "kkkkkkkkkkkkkkkk..",
  "kwwwwwwwwwwwooork.",
  "kwwkwwwwwwkwoooyk.",
  "kwwwwwwwwwwwooork.",
  "kkkkkkkkkkkkkkkk..",
  "..................",
  "..................",
  "..................",
];
const P_CIGARRO = { k: "#201410", w: "#f4f0e8", o: "#d88a3a", r: "#e8503a", y: "#f2d24a", g: "#a0a0a0" };

const FUEGOS = [    // los fuegos artificiales: no reconocen un bien público (18 × 14)
  "....y.....p.......",
  "..y.y.y.p.p.p.....",
  "...yyy...ppp......",
  "..yyyyy.ppppp.....",
  "...yyy...ppp......",
  "..y.y.y.p.p.p.....",
  "....y..k..p.......",
  "......kwk.........",
  ".....kwkwk........",
  ".....kwwwk........",
  ".....kwkwk........",
  ".....kwwwk........",
  ".....kkkkk........",
  "..................",
];
const P_FUEGOS = { k: "#1a1020", y: "#f2d24a", p: "#e85ac8", w: "#5ae0f0" };

const FAROLA = [    // la farola: no sabe por qué ninguna empresa privada alumbra las calles (18 × 14)
  "......kkkkkk......",
  ".....kyyyyyyk.....",
  ".....kywkywyk.....",
  ".....kyyyyyyk.....",
  "......kkkkkk......",
  "........kk........",
  "........kk........",
  "........kk........",
  "........kk........",
  "........kk........",
  "........kk........",
  "......kkkkkk......",
  ".....kkkkkkkk.....",
  "..................",
];
const P_FAROLA = { k: "#1a1a20", y: "#f8e88a", w: "#ffffff" };

const MANGO = [    // el mango del vecino: no sabe cuándo funciona el teorema de Coase (18 × 14)
  "......kkkk........",
  ".....kgggk........",
  "......kkk.........",
  "....kkkoookk......",
  "...koooooooook....",
  "..kooowkooowkok...",
  "..koooooooooook...",
  "..koooookkooook...",
  "..koooooooooook...",
  "...kooooooooook...",
  "....kooooooook....",
  ".....kkkkkkkk.....",
  "..................",
  "..................",
];
const P_MANGO = { k: "#201408", g: "#4a8a3a", o: "#f0a83a", w: "#ffffff" };

const PIGOU = [    // jefe: el gobernador de la colonia, que cobra impuestos y reparte subsidios (18 × 17)
  ".....kkkkkkkk.....",
  "....kssssssssk....",
  "....ksyssssysk....",
  "....kkkkkkkkkk....",
  "...kppppppppppk...",
  "...kpkkppppkkpk...",
  "...kpwkppppwkpk...",
  "...kppppppppppk...",
  "...kppkkkkkkppk...",
  "....kppppppppk....",
  "...kkvvvvvvvvkk...",
  "..kvvvvvyyvvvvvk..",
  ".kvvvvvyyyyvvvvvk.",
  ".kpvvvvvyyvvvvvpk.",
  ".kpkvvvvvvvvvvkpk.",
  "..kkvvvvvvvvvvkk..",
  "...kvvvvkkvvvvk...",
];
const P_PIGOU = { k: "#1a1410", s: "#2a2a30", y: "#f2d24a", p: "#e8b896", w: "#ffffff", v: "#4a6a3a" };


const BRUJULA = [    // la brújula: usa la definición 2 y señala la segunda mejor, no la mejor dejada de lado (14 × 12)
  "...kkkkkkkk...",
  "..kooooooook..",
  ".kooowrrwoook.",
  "koowwwrrwwwook",
  "koowwwrrwwwook",
  "kowkwwkkwwkwok",
  "kowwwwsswwwwok",
  "koowwwsswwwook",
  "koowwwsswwwook",
  ".kooowwwwoook.",
  "..kttttttttk..",
  "...kkkkkkkk...",
];
const P_BRUJULA = { k: "#241c10", o: "#c8922e", t: "#8a6218", w: "#e0cfa4", r: "#d03a2a", s: "#6a7280" };

const BARRIL = [    // el barril: mira el ingreso y se olvida del costo contable (14 × 12)
  "....kkbbkk....",
  "...kbcbbcbk...",
  "..kiiiiiiiik..",
  ".kcbbcbbcbbck.",
  ".kcbbcbbcbbck.",
  ".kcbkcbbckbck.",
  ".kcbbcbbcbbck.",
  ".kcbbttttbbck.",
  ".kcbbcbbcbbck.",
  "..kiiiiiiiik..",
  "..kbbcbbcbbk..",
  "...kbcbbcbk...",
];
const P_BARRIL = { k: "#1e1812", b: "#6e4420", c: "#8a5a30", i: "#38333a", t: "#3a2410" };

const SUBMARINO = [    // el submarino (el Abtao): suma los empates en vez de tomar una sola alternativa (14 × 12)
  ".......kkk....",
  "......kyyyk...",
  ".....kkykk....",
  "....kyyyyyk...",
  "....kykykyk...",
  "....kyyyyyk...",
  "kkkkhyyyyyhkk.",
  "yyhhhhhhhhhhhk",
  "yyhwwhhhhhhwhk",
  "yydddddddddddk",
  "kkkkdddddddkk.",
  "....kkkkkkk...",
];
const P_SUBMARINO = { k: "#14161c", h: "#2e333c", d: "#1c2026", y: "#d8e04a", w: "#9fd8e8" };

const CHALECO = [    // el chaleco: cree que ganar plata y decidir bien son lo mismo (14 × 12)
  ".koook..koook.",
  ".koook..koook.",
  "kooook..kooook",
  "koooookkoooook",
  "kooooooooooook",
  "kookooooookook",
  "kooooooooooook",
  "kssssssssssssk",
  "kooooooooooook",
  "koooooppoooook",
  "kppppppppppppk",
  ".kkkkkkkkkkkk.",
];
const P_CHALECO = { k: "#20240e", o: "#b4d62e", p: "#7a9418", s: "#3c4a20" };

/* ---------------------------------------------------------------
   LOS QUE LE FALTABAN AL PARQUE (14 × 12)
   San Miguel tenía tres bichos para siete preguntas, así que tres
   errores distintos compartían cara. Los colores no se eligieron a ojo:
   este escenario es el más cargado de los cuatro juegos y `camuflaje_
   parque.js barrer` recorre el círculo de tono para encontrar el aire
   que queda, que resultó ser violeta, azul profundo, magenta y turquesa.
   --------------------------------------------------------------- */
const BOLETA = [    // lo ya pagado que no se devuelve (14 × 12)
  "..kbbbbbbbbk..",
  "..kbbbbbbbbk..",
  "..kbllllllbk..",
  "..kbbbbbbbbk..",
  "..kbllllllbk..",
  "..kbbbbbbbbk..",
  "..kbllllbbbk..",
  "..kbbbbbbbbk..",
  "..kbbbbpppbk..",
  "..kbbbbbbbbk..",
  "..kbkbkbkbk...",
  "...k.k.k.k....",
];
const P_BOLETA = { k: "#1b0b2e", b: "#8c25f4", l: "#c9a0ff", p: "#f2e9ff" };

const CANDADO = [    // el local propio, que igual cuesta (14 × 12)
  "...kaaaaaak...",
  "..kaaaaaaaak..",
  "..kaakkkkaak..",
  "..kaakkkkaak..",
  ".kbbbbbbbbbbk.",
  ".kbbbbdbbbbbk.",
  ".kbbbdddbbbbk.",
  ".kbbdddddbbbk.",
  ".kbbbdddbbbbk.",
  ".kbbbbddbbbbk.",
  ".kbbbbddbbbbk.",
  ".kbbbbbbbbbbk.",
];
const P_CANDADO = { k: "#070f2e", b: "#2b4fd8", a: "#9fb4ff", d: "#0a1f6b" };

const CRONOMETRO = [    // tu hora vale (14 × 12)
  "....kkaakk....",
  "...kaaaaaak...",
  "...kkkakkk....",
  "..kaaaaaaak...",
  ".kabbbdbbbak..",
  "kabbbbdbbbbak.",
  "kabbbbdbbbbak.",
  "aabbbbddddbaak",
  "kabbbbbbbbbak.",
  "kabbbbbbbbbak.",
  ".kabbbbbbbak..",
  "..kaaaaaaak...",
];
const P_CRONOMETRO = { k: "#2e0a28", b: "#d925c4", a: "#ffb8f2", d: "#4d0f42" };

const ALMOHADA = [    // el costo de oportunidad nunca es nulo (14 × 12)
  "..kkkkkkkkkk..",
  ".kbbbbbbbbbbk.",
  "kbbbbbbbbbbbbk",
  "kbbvvvvvvvvbbk",
  "kbbvvvvvvvvbbk",
  "kbbbbbbbbbbbbk",
  "kbbbbddddbbbbk",
  "kbbbddddddbbbk",
  "kbbbbbbbbbbbbk",
  "kbbbbbbbbbbbbk",
  ".kbbbbbbbbbbk.",
  "..kkkkkkkkkk..",
];
const P_ALMOHADA = { k: "#042a28", b: "#17d1c0", d: "#07554f", v: "#5ce8d6" };

/* ---------------------------------------------------------------
   REGISTRO Y COCINADO
   --------------------------------------------------------------- */

const P_CACHETADA = { k: "#2e0a28", b: "#d925c4", a: "#ffb8f2", d: "#4d0f42" };
const CACHETADA = [    // lo que baja es la cantidad, no la demanda (14 × 12)
  "....kkbbkk....",
  "...kbbbbbbkk..",
  "...kbbbbbbbbk.",
  "...kbbbbbbbbk.",
  "..kbbbbbbbbbk.",
  ".kkbbbbbbbbbk.",
  "kbbbbaaaabbk..",
  "kbbbbaaaabbk..",
  "kbbbbbbbbbbk..",
  ".kkbbddddbbk..",
  "..kbbbbbbbbk..",
  "...kkkkkkkk...",
];

const P_RAMPA = { k: "#042a28", b: "#17d1c0", a: "#5ce8d6", d: "#07554f" };
const RAMPA = [    // la oferta sube: pendiente positiva (14 × 12)
  "..........kbbb",
  ".........kaaab",
  "........kbaaab",
  ".......kkbbbbb",
  "......kbbbbbbb",
  ".....kkbbbbbbb",
  "....kbbbbbbbbb",
  "...kkbbbbbbbbb",
  "..kbbbbbbbbbbb",
  ".kkbbbbbbbbbbb",
  "kddddddddddddd",
  "kddddddddddddd",
];

const P_ESPEJO = { k: "#070f2e", b: "#2b4fd8", a: "#6f8aff", d: "#0a1f6b" };
const ESPEJO = [    // la inversa y la normal son la misma recta (14 × 12)
  "kbbbbbbbbbbbbk",
  "kbbbbbbbbbbbbk",
  "kbbddddddddbbk",
  "kbbdaadddddbbk",
  "kbbdaadddddbbk",
  "bbbdaaaadddbbb",
  "bbbdaaaadddbbb",
  "kbbdaaaadddbbk",
  "kbbdaaaadddbbk",
  "kbbddddddddbbk",
  "kbbbbbbbbbbbbk",
  "kbbbbbbbbbbbbk",
];

const P_QUEBRADO = { k: "#1b0b2e", b: "#8c25f4", a: "#c9a0ff", d: "#4a0e8f" };
const QUEBRADO = [    // lo despejado arriba, lo pegado abajo (14 × 12)
  "...kkkkkkkk...",
  "..kbbbbbbbbk..",
  "..kbbkkkkbbk..",
  "..kbbkkkkbbk..",
  ".kkbbbbbbbbkk.",
  "kaaaaaaaaaaaak",
  "kaaaaaaaaaaaak",
  ".kkddddddddkk.",
  "..kddkkkkddk..",
  "..kddkkkkddk..",
  "..kddddddddk..",
  "...kkkkkkkk...",
];
const DEFINICIONES = {
  jose_quieto:  [JOSE_QUIETO, P_JOSE],
  jose_paso_a:  [JOSE_PASO_A, P_JOSE],
  jose_paso_b:  [JOSE_PASO_B, P_JOSE],
  jose_salta:   [JOSE_SALTA, P_JOSE],
  gaviota:      [GAVIOTA, P_GAVIOTA],
  ancla:        [ANCLA, P_ANCLA],
  contenedor:   [CONTENEDOR, P_CONTE],
  pulpo:        [PULPO, P_PULPO],
  brujula:      [BRUJULA, P_BRUJULA],
  barril:       [BARRIL, P_BARRIL],
  submarino:    [SUBMARINO, P_SUBMARINO],
  chaleco:      [CHALECO, P_CHALECO],
  paloma:       [PALOMA, P_PALOMA],
  cometa:       [COMETA, P_COMETA],
  cono:         [CONO, P_CONO],
  cachetada:    [CACHETADA, P_CACHETADA],
  rampa:        [RAMPA, P_RAMPA],
  espejo:       [ESPEJO, P_ESPEJO],
  quebrado:     [QUEBRADO, P_QUEBRADO],
  boleta:       [BOLETA, P_BOLETA],
  candado:      [CANDADO, P_CANDADO],
  cronometro:   [CRONOMETRO, P_CRONOMETRO],
  almohada:     [ALMOHADA, P_ALMOHADA],
  combi:        [COMBI, P_COMBI],
  moneda_a:     [MONEDA_A, P_OBJ],
  moneda_b:     [MONEDA_B, P_OBJ],
  bloque:       [BLOQUE, P_OBJ],
  bloque_usado: [BLOQUE_USADO, P_OBJ],
  resorte:      [RESORTE, P_RESORTE],
  arpa:         [ARPA, P_ARPA],
  retablo:      [RETABLO, P_RETABLO],
  huamanga:     [HUAMANGA, P_HUAMANGA],
  arco:         [ARCO, P_ARCO],
  cirio:        [CIRIO, P_CIRIO],
  danzante:     [DANZANTE, P_DANZANTE],
  mate:         [MATE, P_MATE],
  papa:         [PAPA, P_PAPA],
  tren:         [TREN, P_TREN],
  torre:        [TORRE, P_TORRE],
  trucha:       [TRUCHA, P_TRUCHA],
  caserita:     [CASERITA, P_CASERITA],
  harina:       [HARINA, P_HARINA],
  cofre:        [COFRE, P_COFRE],
  boina:        [BOINA, P_BOINA],
  croissant:    [CROISSANT, P_CROISSANT],
  gargola:      [GARGOLA, P_GARGOLA],
  chef:         [CHEF, P_CHEF],
  pua:          [PUA, P_OBJ],
  bandera:      [BANDERA, P_OBJ],
  meta:         [META, P_OBJ],
  item_vida:    [ITEM_VIDA, P_OBJ],
  item_estrella:[ITEM_ESTRELLA, P_OBJ],
  item_ceviche: [ITEM_CEVICHE, P_OBJ],
  item_rayo:    [ITEM_RAYO, P_OBJ],
  item_foco:    [ITEM_FOCO, P_OBJ],
  bus:          [BUS, P_BUS],
  mototaxi:     [MOTOTAXI, P_MOTO],
  limosina:     [LIMOSINA, P_LIMO],
  taxi:         [TAXI, P_TAXI],
  metro:        [METRO, P_METRO],
  cuy:          [CUY, P_CUY],
  farol:        [FAROL, P_FAROL],
  torito:       [TORITO, P_TORITO],
  flor:         [FLOR, P_FLOR],
  banca:        [BANCA, P_BANCA],
  ardilla:      [ARDILLA, P_ARDILLA],
  monumento:    [MONUMENTO, P_MONUMENTO],
  globo:        [GLOBO, P_GLOBO],
  diana:        [DIANA, P_DIANA],
  algodon:      [ALGODON, P_ALGODON],
  payaso:       [PAYASO, P_PAYASO],
  maletin:      [MALETIN, P_MALETIN],
  corbata:      [CORBATA, P_CORBATA],
  cafe:         [CAFE, P_CAFE],
  ejecutivo:    [EJECUTIVO, P_EJECUTIVO],
  parapente:    [PARAPENTE, P_PARAPENTE],
  tabla:        [TABLA, P_TABLA],
  cangrejo:     [CANGREJO, P_CANGREJO],
  gato:         [GATO, P_GATO],
  guitarra:     [GUITARRA, P_GUITARRA],
  aerosol:      [AEROSOL, P_AEROSOL],
  cajon:        [CAJON, P_CAJON],
  bohemio:      [BOHEMIO, P_BOHEMIO],
  bote:         [BOTE, P_BOTE],
  red:          [RED, P_RED],
  pelicano:     [PELICANO, P_PELICANO],
  pescador:     [PESCADOR, P_PESCADOR],
  carretilla:   [CARRETILLA, P_CARRETILLA],
  ladrillo:     [LADRILLO, P_LADRILLO],
  casco:        [CASCO, P_CASCO],
  capataz:      [CAPATAZ, P_CAPATAZ],
  huaco:        [HUACO, P_HUACO],
  cantaro:      [CANTARO, P_CANTARO],
  zorro:        [ZORRO, P_ZORRO],
  sacerdote:    [SACERDOTE, P_SACERDOTE],
  ola:          [OLA, P_OLA],
  boya:         [BOYA, P_BOYA],
  lobo:         [LOBO, P_LOBO],
  surfista:     [SURFISTA, P_SURFISTA],
  lancha:       [LANCHA, P_LANCHA],
  yate:         [YATE, P_YATE],
  chita:        [CHITA, P_CHITA],
  patron:       [PATRON, P_PATRON],
  maniqui:      [MANIQUI, P_MANIQUI],
  carrete:      [CARRETE, P_CARRETE],
  tijera:       [TIJERA, P_TIJERA],
  jalador:      [JALADOR, P_JALADOR],
  percha:       [PERCHA, P_PERCHA],
  caja:         [CAJA, P_CAJA],
  etiqueta:     [ETIQUETA, P_ETIQUETA],
  regateador:   [REGATEADOR, P_REGATEADOR],
  garita:       [GARITA, P_GARITA],
  barrera:      [BARRERA, P_BARRERA],
  ticket:       [TICKET, P_TICKET],
  cobrador:     [COBRADOR, P_COBRADOR],
  vale:         [VALE, P_VALE],
  cucharon:     [CUCHARON, P_CUCHARON],
  plato:        [PLATO, P_PLATO],
  cocinera:     [COCINERA, P_COCINERA],
  manta:        [MANTA, P_MANTA],
  estante:      [ESTANTE, P_ESTANTE],
  cartel:       [CARTEL, P_CARTEL],
  revendedor:   [REVENDEDOR, P_REVENDEDOR],
  reloj:        [RELOJ, P_RELOJ],
  telar:        [TELAR, P_TELAR],
  planilla:     [PLANILLA, P_PLANILLA],
  ministro:     [MINISTRO, P_MINISTRO],
  hito:         [HITO, P_HITO],
  vagon:        [VAGON, P_VAGON],
  aceituna:     [ACEITUNA, P_ACEITUNA],
  aduanero:     [ADUANERO, P_ADUANERO],
  rocoto:       [ROCOTO, P_ROCOTO],
  sillar:       [SILLAR, P_SILLAR],
  camaron:      [CAMARON, P_CAMARON],
  picantera:    [PICANTERA, P_PICANTERA],
  siku:         [SIKU, P_SIKU],
  diablo:       [DIABLO, P_DIABLO],
  chullo:       [CHULLO, P_CHULLO],
  tejedor:      [TEJEDOR, P_TEJEDOR],
  koinobori:    [KOINOBORI, P_KOINOBORI],
  abanico:      [ABANICO, P_ABANICO],
  daruma:       [DARUMA, P_DARUMA],
  linterna:     [LINTERNA, P_LINTERNA],
  robot:        [ROBOT, P_ROBOT],
  grabador:     [GRABADOR, P_GRABADOR],
  shinkansen:   [SHINKANSEN, P_SHINKANSEN],
  abaco:        [ABACO, P_ABACO],
  balanza:      [BALANZA, P_BALANZA],
  guerrero:     [GUERRERO, P_GUERRERO],
  molde:        [MOLDE, P_MOLDE],
  sello:        [SELLO, P_SELLO],
  maestro:      [MAESTRO, P_MAESTRO],
  junco:        [JUNCO, P_JUNCO],
  aspa:         [ASPA, P_ASPA],
  balde:        [BALDE, P_BALDE],
  zueco:        [ZUECO, P_ZUECO],
  esclusa:      [ESCLUSA, P_ESCLUSA],
  subasta:      [SUBASTA, P_SUBASTA],
  bomba:        [BOMBA, P_BOMBA],
  molinero:     [MOLINERO, P_MOLINERO],
  bicicleta:    [BICICLETA, P_BICICLETA],
  llave:        [LLAVE, P_LLAVE],
  pesa:         [PESA, P_PESA],
  alforja:      [ALFORJA, P_ALFORJA],
  babucha:      [BABUCHA, P_BABUCHA],
  tetera:       [TETERA, P_TETERA],
  fez:          [FEZ, P_FEZ],
  curtidor:     [CURTIDOR, P_CURTIDOR],
  burro:        [BURRO, P_BURRO],
  esfinge:      [ESFINGE, P_ESFINGE],
  momia:        [MOMIA, P_MOMIA],
  papiro:       [PAPIRO, P_PAPIRO],
  ojo:          [OJO, P_OJO],
  escarabajo:   [ESCARABAJO, P_ESCARABAJO],
  camello:      [CAMELLO, P_CAMELLO],
  faraon:       [FARAON, P_FARAON],
  faluca:       [FALUCA, P_FALUCA],
  sombrero:     [SOMBRERO, P_SOMBRERO],
  taco:         [TACO, P_TACO],
  pinata:       [PINATA, P_PINATA],
  chile:        [CHILE, P_CHILE],
  maraca:       [MARACA, P_MARACA],
  mascara:      [MASCARA, P_MASCARA],
  catrina:      [CATRINA, P_CATRINA],
  trajinera:    [TRAJINERA, P_TRAJINERA],
  balon:        [BALON, P_BALON],
  tucan:        [TUCAN, P_TUCAN],
  tamborim:     [TAMBORIM, P_TAMBORIM],
  chancleta:    [CHANCLETA, P_CHANCLETA],
  pluma:        [PLUMA, P_PLUMA],
  capivara:     [CAPIVARA, P_CAPIVARA],
  momo:         [MOMO, P_MOMO],
  bondinho:     [BONDINHO, P_BONDINHO],
  columna:      [COLUMNA, P_COLUMNA],
  lechuza:      [LECHUZA, P_LECHUZA],
  anfora:       [ANFORA, P_ANFORA],
  corintio:     [CORINTIO, P_CORINTIO],
  rayo:         [RAYO, P_RAYO],
  olivo:        [OLIVO, P_OLIVO],
  oraculo:      [ORACULO, P_ORACULO],
  trirreme:     [TRIRREME, P_TRIRREME],
  paraguas:     [PARAGUAS, P_PARAGUAS],
  teterauk:     [TETERAUK, P_TETERAUK],
  cabina:       [CABINA, P_CABINA],
  buzon:        [BUZON, P_BUZON],
  taxinegro:    [TAXINEGRO, P_TAXINEGRO],
  guardia:      [GUARDIA, P_GUARDIA],
  relojtorre:   [RELOJTORRE, P_RELOJTORRE],
  dospisos:     [DOSPISOS, P_DOSPISOS],
  hamburguesa:  [HAMBURGUESA, P_HAMBURGUESA],
  carrito:      [CARRITO, P_CARRITO],
  beisbol:      [BEISBOL, P_BEISBOL],
  cohete:       [COHETE, P_COHETE],
  dolar:        [DOLAR, P_DOLAR],
  fichador:     [FICHADOR, P_FICHADOR],
  aguila:       [AGUILA, P_AGUILA],
  busamarillo:  [BUSAMARILLO, P_BUSAMARILLO],
  aerostato:    [AEROSTATO, P_AEROSTATO],
  alfombra:     [ALFOMBRA, P_ALFOMBRA],
  lampara:      [LAMPARA, P_LAMPARA],
  romana:       [ROMANA, P_ROMANA],
  derviche:     [DERVICHE, P_DERVICHE],
  vaso:         [VASO, P_VASO],
  sultan:       [SULTAN, P_SULTAN],
  ferry:        [FERRY, P_FERRY],
  mula:         [MULA, P_MULA],
  vueltiao:     [VUELTIAO, P_VUELTIAO],
  arepa:        [AREPA, P_AREPA],
  acordeon:     [ACORDEON, P_ACORDEON],
  grano:        [GRANO, P_GRANO],
  orquidea:     [ORQUIDEA, P_ORQUIDEA],
  eldorado:     [ELDORADO, P_ELDORADO],
  chiva:        [CHIVA, P_CHIVA],
  rickshaw:     [RICKSHAW, P_RICKSHAW],
  elefante:     [ELEFANTE, P_ELEFANTE],
  vaca:         [VACA, P_VACA],
  barrilete:    [BARRILETE, P_BARRILETE],
  samosa:       [SAMOSA, P_SAMOSA],
  colador:      [COLADOR, P_COLADOR],
  maharaja:     [MAHARAJA, P_MAHARAJA],
  alien:        [ALIEN, P_ALIEN],
  ovni:         [OVNI, P_OVNI],
  astronauta:   [ASTRONAUTA, P_ASTRONAUTA],
  satelite:     [SATELITE, P_SATELITE],
  meteorito:    [METEORITO, P_METEORITO],
  robotin:      [ROBOTIN, P_ROBOTIN],
  emperador:    [EMPERADOR, P_EMPERADOR],
  nave:         [NAVE, P_NAVE],
  anillo:       [ANILLO, P_ANILLO],
  sonda:        [SONDA, P_SONDA],
  asteroide:    [ASTEROIDE, P_ASTEROIDE],
  cristal:      [CRISTAL, P_CRISTAL],
  gusano:       [GUSANO, P_GUSANO],
  medusa:       [MEDUSA, P_MEDUSA],
  reysaturno:   [REYSATURNO, P_REYSATURNO],
  lentes:       [LENTES, P_LENTES],
  boleto:       [BOLETO, P_BOLETO],
  cajota:       [CAJOTA, P_CAJOTA],
  escalera:     [ESCALERA, P_ESCALERA],
  dni:          [DNI, P_DNI],
  lunita:       [LUNITA, P_LUNITA],
  jupiterino:   [JUPITERINO, P_JUPITERINO],
  botella:      [BOTELLA, P_BOTELLA],
  letrero:      [LETRERO, P_LETRERO],
  cajero:       [CAJERO, P_CAJERO],
  burbuja:      [BURBUJA, P_BURBUJA],
  calamar:      [CALAMAR, P_CALAMAR],
  tritoncito:   [TRITONCITO, P_TRITONCITO],
  neptunio:     [NEPTUNIO, P_NEPTUNIO],
  nubeacida:    [NUBEACIDA, P_NUBEACIDA],
  chimenea:     [CHIMENEA, P_CHIMENEA],
  cigarro:      [CIGARRO, P_CIGARRO],
  fuegos:       [FUEGOS, P_FUEGOS],
  farola:       [FAROLA, P_FAROLA],
  mango:        [MANGO, P_MANGO],
  pigou:        [PIGOU, P_PIGOU],
};

const cocidos = {};   // nombre -> { canvas, ancho, alto } (ya escalados)
const espejos = {};   // versiones volteadas horizontalmente

/** Pinta una definición en un lienzo fuera de pantalla. */
function cocinar(filas, paleta, escala) {
  const ancho = filas[0].length, alto = filas.length;
  const c = document.createElement("canvas");
  c.width = ancho * escala; c.height = alto * escala;
  const g = c.getContext("2d");
  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < filas[y].length; x++) {
      const color = paleta[filas[y][x]];
      if (!color) continue;                    // "." o letra no definida = transparente
      g.fillStyle = color;
      g.fillRect(x * escala, y * escala, escala, escala);
    }
  }
  return { canvas: c, ancho: c.width, alto: c.height };
}

function voltear(sprite) {
  const c = document.createElement("canvas");
  c.width = sprite.ancho; c.height = sprite.alto;
  const g = c.getContext("2d");
  g.translate(sprite.ancho, 0); g.scale(-1, 1);
  g.drawImage(sprite.canvas, 0, 0);
  return { canvas: c, ancho: c.width, alto: c.height };
}

/** Cocina todos los sprites. Devuelve la lista de problemas encontrados (vacía si todo bien). */
export function prepararSprites(escala = 2) {
  const problemas = [];
  for (const [nombre, [filas, paleta]] of Object.entries(DEFINICIONES)) {
    const ancho = filas[0].length;
    filas.forEach((f, i) => {
      if (f.length !== ancho) problemas.push(`${nombre}: la fila ${i} mide ${f.length} y debería medir ${ancho}`);
    });
    cocidos[nombre] = cocinar(filas, paleta, escala);
    espejos[nombre] = voltear(cocidos[nombre]);
  }
  return problemas;
}

/**
 * Dibuja un sprite con su esquina superior izquierda en (x, y).
 * Con `escala` se puede agrandar (por ejemplo, José en modo grande).
 */
export function pintar(ctx, nombre, x, y, mirandoIzquierda = false, escala = 1) {
  const s = (mirandoIzquierda ? espejos : cocidos)[nombre];
  if (!s) return;
  if (escala === 1) {
    ctx.drawImage(s.canvas, Math.round(x), Math.round(y));
  } else {
    ctx.drawImage(s.canvas, Math.round(x), Math.round(y),
      Math.round(s.ancho * escala), Math.round(s.alto * escala));
  }
}

/** Tamaño ya escalado de un sprite, útil para centrarlo sobre una caja. */
export function medida(nombre) {
  const s = cocidos[nombre];
  return s ? { ancho: s.ancho, alto: s.alto } : { ancho: 0, alto: 0 };
}

/** Copia de un sprite en un canvas suelto (para mostrarlo dentro del HTML). */
export function miniatura(nombre, escala = 3) {
  const [filas, paleta] = DEFINICIONES[nombre] || DEFINICIONES.gaviota;
  return cocinar(filas, paleta, escala).canvas;
}
