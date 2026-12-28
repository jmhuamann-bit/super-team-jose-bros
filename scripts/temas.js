/**
 * temas.js — la identidad visual de cada distrito.
 *
 * Un tema decide TODO lo que hace que un distrito se sienta distinto:
 * cielo, arquitectura de fondo, vegetación, clima, colores del suelo,
 * qué bichos aparecen y cómo se llaman.
 *
 * Para crear un distrito nuevo: agrega una entrada acá y apunta a ella
 * desde el JSON del nivel con "tema": "nombreDelTema".
 */
import { CFG } from "./config.js";

const T = CFG.TILE;

/* Utilidad: repite un elemento de fondo a lo largo del nivel con parallax. */
function repetir(ctx, cam, paso, factor, dibujo) {
  const desfase = (cam * factor) % paso;
  for (let i = -1; i < Math.ceil(CFG.ANCHO_VISTA / paso) + 2; i++) {
    dibujo(i * paso - desfase, i);
  }
}

export const TEMAS = {
  /* =========================================================
     CALLAO — puerto al amanecer, garúa fina, grúas y contenedores
     ========================================================= */
  puerto: {
    nombre: "Puerto",
    // Los dos primeros tramos son el atardecer del Callao de siempre y NO se
    // tocaron. Lo que cambia es de 0.79 para abajo: eso queda tapado por la
    // franja del mar (y 300-384) y por el muelle, así que solo se ve POR LOS
    // HUECOS del piso. Antes ahí asomaba el naranja del final del degradado y
    // un pozo se leía como un bloque de arena macizo en vez de un vacío.
    cielo: [[0, "#1b2b52"], [0.45, "#3f5f8f"], [0.75, "#c98a5e"], [0.79, "#2a3346"], [1, "#101826"]],
    suelo: { cara: "#5d6b78", borde: "#8fa3b0", tierra: "#3b4650", plataforma: "#c96a3c", plataformaBorde: "#e89a63" },
    acento: "#38bdf8",
    bichos: ["gaviota", "brujula", "contenedor", "barril", "ancla", "chaleco", "submarino"],
    nombresBichos: [
      "La Gaviota que Cree que Economizar es Ahorrar",
      "La Brújula que Apunta a la Segunda Mejor",
      "El Contenedor que Suma lo que No Se Suma",
      "El Barril que Solo Mira lo que Entra",
      "El Ancla que No Resta el Costo de Oportunidad",
      "El Chaleco que Cree que Ganar Plata es Decidir Bien",
      "El Submarino que Suma los Empates",
    ],
    // el puerto no tenía `andares` y por eso sus siete bichos caminaban
    // todos igual. La gaviota va de patrulla a propósito: es el primer
    // bicho de todo el juego y no conviene que el alumno estrene el
    // curso persiguiendo algo que vuela.
    andares: ["patrulla", "guardia", "patrulla", "salta", "guardia", "vuela", "veloz"],
    jefe: "pulpo",
    nombreJefe: "El Pulpo que Cree que lo Gratis No Cuesta",

    fondo(ctx, cam, t) {
      // mar al fondo
      ctx.fillStyle = "#20406b";
      ctx.fillRect(0, 300, CFG.ANCHO_VISTA, 84);
      for (let i = 0; i < 26; i++) {
        const x = (i * 63 - (cam * 0.12) % 63 + 800) % 860 - 30;
        const y = 312 + ((i * 17) % 60);
        ctx.fillStyle = "rgba(255,255,255,.18)";
        ctx.fillRect(x, y, 16, 2);
      }
      // barcos lejanos
      repetir(ctx, cam, 420, 0.18, (x) => {
        ctx.fillStyle = "#16233d";
        ctx.fillRect(x + 40, 292, 78, 14);
        ctx.fillRect(x + 62, 274, 10, 18);
        ctx.fillRect(x + 82, 280, 6, 12);
      });
      // grúas del puerto
      repetir(ctx, cam, 260, 0.42, (x) => {
        ctx.fillStyle = "#243b56";
        ctx.fillRect(x + 30, 232, 9, 152);
        ctx.fillRect(x + 30, 226, 104, 8);
        ctx.fillRect(x + 124, 234, 6, 30);
        ctx.fillStyle = "#ff9f45";
        ctx.fillRect(x + 26, 220, 17, 8);
      });
      // faro (queda al fondo, sobre la línea del horizonte)
      repetir(ctx, cam, 900, 0.3, (x) => {
        ctx.fillStyle = "#f2f6ff"; ctx.fillRect(x + 700, 244, 16, 92);
        ctx.fillStyle = "#ff5470";
        ctx.fillRect(x + 700, 262, 16, 9); ctx.fillRect(x + 700, 286, 16, 9);
        ctx.fillStyle = "#ffd166"; ctx.fillRect(x + 702, 234, 12, 10);
      });
      // pila de contenedores
      repetir(ctx, cam, 190, 0.62, (x, i) => {
        const cols = ["#2f6b8f", "#c14a22", "#3f7d5c", "#8f5da8"];
        for (let k = 0; k < 4; k++) {
          const cx = x + 20 + (k % 2) * 52, cy = 336 - Math.floor(k / 2) * 26;
          ctx.fillStyle = cols[(i + k) % cols.length];
          ctx.fillRect(cx, cy, 48, 24);
          ctx.fillStyle = "rgba(0,0,0,.25)";
          ctx.fillRect(cx, cy + 20, 48, 4);
        }
      });
    },

    clima(ctx, t) {
      // garúa chalaca: líneas finas y diagonales
      ctx.strokeStyle = "rgba(200,225,255,.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 70; i++) {
        const x = (i * 137 + t * 2.2) % 860 - 30;
        const y = (i * 71 + t * 6.5) % 500;
        ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 9);
      }
      ctx.stroke();
      // banda de neblina
      ctx.fillStyle = "rgba(226,236,255,.10)";
      ctx.fillRect(0, 250 + Math.sin(t / 90) * 6, CFG.ANCHO_VISTA, 60);
    },
  },

  /* =========================================================
     SAN MIGUEL — parque frente al mar, sol, cometas y áreas verdes
     ========================================================= */
  parque: {
    nombre: "Parque",
    cielo: [[0, "#2f8fd6"], [0.5, "#6cc4ec"], [0.82, "#bfe8f7"], [1, "#e8f6c9"]],
    suelo: { cara: "#8a6a48", borde: "#5ec46a", tierra: "#5f452e", plataforma: "#9aa7c7", plataformaBorde: "#d8e2ff" },
    acento: "#4ade80",
    bichos: ["paloma", "boleta", "candado", "cronometro", "cometa", "cono", "almohada"],
    nombresBichos: [
      "La Paloma que Cree que lo Regalado no Cuesta",
      "La Boleta que Pesa Aunque ya Esté Pagada",
      "El Candado que Cree que lo Propio Sale Gratis",
      "El Cronómetro que Regala sus Horas",
      "La Cometa que Solo Cuenta lo que es Plata",
      "El Cono que se Olvida de Restar el Malestar",
      "La Almohada que Cree que Dormir no Cuesta Nada",
    ],
    andares: ["vuela", "guardia", "patrulla", "veloz", "salta", "guardia", "patrulla"],
    jefe: "combi",
    nombreJefe: "La Combi Indecisa",

    fondo(ctx, cam, t) {
      // sol
      ctx.fillStyle = "rgba(255,231,150,.95)";
      ctx.beginPath(); ctx.arc(690, 92, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,231,150,.18)";
      ctx.beginPath(); ctx.arc(690, 92, 54, 0, Math.PI * 2); ctx.fill();
      // mar al fondo
      ctx.fillStyle = "#2f8fd6";
      ctx.fillRect(0, 296, CFG.ANCHO_VISTA, 30);
      // cometas en el cielo
      repetir(ctx, cam, 340, 0.15, (x, i) => {
        const cy = 70 + ((i * 53) % 90) + Math.sin(t / 40 + i) * 8;
        const cx = x + 120;
        ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80"][i % 3];
        ctx.beginPath();
        ctx.moveTo(cx, cy - 10); ctx.lineTo(cx + 10, cy); ctx.lineTo(cx, cy + 12); ctx.lineTo(cx - 10, cy);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cx, cy + 12); ctx.quadraticCurveTo(cx - 14, cy + 34, cx + 4, cy + 52); ctx.stroke();
      });
      // edificios del malecón
      repetir(ctx, cam, 200, 0.45, (x, i) => {
        const alto = 90 + ((i * 37) % 60);
        ctx.fillStyle = ["#e8e2d2", "#f4d9c0", "#dce6ef"][i % 3];
        ctx.fillRect(x + 24, 326 - alto, 96, alto);
        ctx.fillStyle = "rgba(90,110,130,.55)";
        for (let fy = 326 - alto + 12; fy < 316; fy += 20)
          for (let fx = x + 34; fx < x + 112; fx += 20) ctx.fillRect(fx, fy, 10, 12);
        ctx.fillStyle = "#c9553f";
        ctx.fillRect(x + 20, 326 - alto - 8, 104, 8);
      });
      // arboleda del parque
      repetir(ctx, cam, 150, 0.68, (x, i) => {
        const bx = x + 40, by = 350 - (i % 2) * 8;
        ctx.fillStyle = "#6b4a2c"; ctx.fillRect(bx + 12, by, 8, 34);
        ctx.fillStyle = i % 2 ? "#3f9d55" : "#4fbb63";
        ctx.beginPath(); ctx.arc(bx + 16, by - 6, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.15)";
        ctx.beginPath(); ctx.arc(bx + 9, by - 13, 9, 0, Math.PI * 2); ctx.fill();
      });
    },

    clima(ctx, t) {
      // hojitas y destellos que cruzan la pantalla
      for (let i = 0; i < 22; i++) {
        const x = (i * 191 - t * 1.4) % 860 - 30;
        const y = 60 + ((i * 83) % 300) + Math.sin(t / 30 + i) * 14;
        ctx.fillStyle = i % 3 ? "rgba(120,220,140,.55)" : "rgba(255,240,170,.65)";
        ctx.fillRect(x, y, 5, 4);
      }
    },
  },

  /* =========================================================
     PUEBLO LIBRE — plaza colonial al mediodía, casonas y palmeras
     ========================================================= */
  plaza: {
    nombre: "Plaza",
    cielo: [[0, "#5fb2e8"], [0.55, "#9ad6f2"], [0.85, "#ffe9c2"], [1, "#f7d9a0"]],
    suelo: { cara: "#c9a877", borde: "#e8cfa0", tierra: "#8f7448", plataforma: "#b8543f", plataformaBorde: "#e08f74" },
    acento: "#ff9f45",
    bichos: ["paloma", "cachetada", "cuy", "rampa", "espejo", "quebrado", "farol"],
    nombresBichos: [
      "La Paloma que Vuela al Revés de la Demanda",
      "La Cachetada de Decir Demanda por Cantidad",
      "El Cuy Regateador que Vende Más si le Pagan Más",
      "La Rampa que Sube porque la Oferta Sube",
      "El Espejo donde la Inversa se Ve Normal",
      "El Quebrado que no Sabe qué Va Arriba",
      "El Farol que Lee Mal la Pendiente",
    ],
    andares: ["vuela", "salta", "patrulla", "guardia", "guardia", "veloz", "patrulla"],
    jefe: "torito",
    nombreJefe: "El Torito del Equilibrio",

    fondo(ctx, cam, t) {
      // sol de mediodía bien alto
      ctx.fillStyle = "rgba(255,244,200,.95)";
      ctx.beginPath(); ctx.arc(120, 62, 30, 0, Math.PI * 2); ctx.fill();
      // cerros secos al fondo
      for (let i = 0; i < 10; i++) {
        const hx = i * 300 - (cam * 0.2) % 3000;
        ctx.fillStyle = "#c2a882";
        ctx.beginPath();
        ctx.moveTo(hx, 330); ctx.lineTo(hx + 130, 214); ctx.lineTo(hx + 260, 330);
        ctx.closePath(); ctx.fill();
      }
      // casonas coloniales con balcones y teja
      repetir(ctx, cam, 210, 0.45, (x, i) => {
        const alto = 110 + ((i * 41) % 46);
        const cuerpo = ["#f4e7d2", "#f2d6b8", "#e8dcc0"][i % 3];
        ctx.fillStyle = cuerpo;
        ctx.fillRect(x + 20, 330 - alto, 118, alto);
        ctx.fillStyle = "#a8452c";                       // techo de teja
        ctx.fillRect(x + 12, 330 - alto - 12, 134, 12);
        ctx.fillStyle = "#7a5c3a";                       // balcón de madera
        ctx.fillRect(x + 36, 330 - alto + 30, 86, 26);
        ctx.fillStyle = "#3d2c1a";
        for (let bx = x + 40; bx < x + 118; bx += 10) ctx.fillRect(bx, 330 - alto + 34, 4, 18);
        ctx.fillStyle = "#5b7d99";                       // portón
        ctx.fillRect(x + 62, 330 - 42, 34, 42);
      });
      // palmeras de la plaza
      repetir(ctx, cam, 160, 0.66, (x, i) => {
        const px = x + 50, py = 352 - (i % 2) * 6;
        ctx.fillStyle = "#8a6a3f";
        ctx.fillRect(px + 8, py - 46, 7, 46);
        ctx.fillStyle = i % 2 ? "#3f9d55" : "#4fbb63";
        for (let k = -2; k <= 2; k++) {
          ctx.beginPath();
          ctx.ellipse(px + 11 + k * 13, py - 50, 15, 6, k * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      // banderitas de fiesta cruzando la plaza
      repetir(ctx, cam, 240, 0.55, (x) => {
        ctx.strokeStyle = "rgba(60,40,20,.5)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 150); ctx.quadraticCurveTo(x + 120, 178, x + 240, 150); ctx.stroke();
        for (let k = 1; k < 8; k++) {
          const bx = x + k * 30, by = 150 + Math.sin((k / 8) * Math.PI) * 26;
          ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80", "#38bdf8"][k % 4];
          ctx.beginPath();
          ctx.moveTo(bx, by); ctx.lineTo(bx + 9, by); ctx.lineTo(bx + 4, by + 12);
          ctx.closePath(); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // polvillo dorado flotando en el aire caliente
      for (let i = 0; i < 26; i++) {
        const x = (i * 173 + t * 0.6) % 860 - 30;
        const y = 90 + ((i * 97) % 280) + Math.sin(t / 40 + i) * 10;
        ctx.fillStyle = "rgba(255,226,160,.55)";
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },

  /* =========================================================
     JESÚS MARÍA — Campo de Marte por la tarde: jacarandás en flor,
     las torres de la Residencial San Felipe y jardines geométricos
     ========================================================= */
  campo: {
    nombre: "Campo",
    cielo: [[0, "#3d5a9e"], [0.42, "#7f8fd0"], [0.78, "#e2a6c8"], [1, "#ffd9b0"]],
    suelo: { cara: "#6f8f4a", borde: "#9ed46b", tierra: "#4a5b30", plataforma: "#8f7bbd", plataformaBorde: "#c9b6ef" },
    acento: "#c084fc",
    bichos: ["flor", "banca", "ardilla"],
    nombresBichos: ["La Flor Paradita", "La Banca Echada", "La Ardilla Curvilínea"],
    jefe: "monumento",
    nombreJefe: "El Monumento Inamovible",

    fondo(ctx, cam, t) {
      // sol bajo de la tarde
      ctx.fillStyle = "rgba(255,214,170,.95)";
      ctx.beginPath(); ctx.arc(610, 150, 38, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,196,150,.16)";
      ctx.beginPath(); ctx.arc(610, 150, 66, 0, Math.PI * 2); ctx.fill();

      // torres de la Residencial San Felipe: bloques altos y parejos
      repetir(ctx, cam, 260, 0.32, (x, i) => {
        const alto = 150 + ((i * 53) % 70);
        ctx.fillStyle = ["#b9b0a4", "#a8a396", "#c6bcae"][i % 3];
        ctx.fillRect(x + 30, 330 - alto, 78, alto);
        // ventanas en rejilla, algunas ya encendidas
        for (let fy = 330 - alto + 14; fy < 318; fy += 18) {
          for (let fx = x + 38; fx < x + 102; fx += 16) {
            const encendida = ((fx + fy + i * 7) % 5) === 0;
            ctx.fillStyle = encendida ? "rgba(255,214,140,.9)" : "rgba(70,80,96,.6)";
            ctx.fillRect(fx, fy, 9, 11);
          }
        }
      });

      // jacarandás en flor: copa morada y tronco delgado
      repetir(ctx, cam, 145, 0.66, (x, i) => {
        const bx = x + 36, by = 352 - (i % 2) * 10;
        ctx.fillStyle = "#5b4630"; ctx.fillRect(bx + 13, by - 34, 6, 34);
        ctx.fillStyle = i % 2 ? "#8b5cf6" : "#a678f0";
        ctx.beginPath(); ctx.arc(bx + 16, by - 42, 20, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 3, by - 34, 13, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 29, by - 34, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.16)";
        ctx.beginPath(); ctx.arc(bx + 9, by - 50, 8, 0, Math.PI * 2); ctx.fill();
      });

      // jardines geométricos del parque, en franjas horizontales
      repetir(ctx, cam, 96, 0.82, (x, i) => {
        ctx.fillStyle = ["#e05f8f", "#ffd166", "#f2f6ff"][i % 3];
        for (let k = 0; k < 4; k++) ctx.fillRect(x + 10 + k * 18, 362 - (i % 2) * 4, 9, 5);
        ctx.fillStyle = "#4c6b33";
        ctx.fillRect(x + 6, 368 - (i % 2) * 4, 82, 4);
      });
    },

    clima(ctx, t) {
      // pétalos de jacarandá cayendo en diagonal
      for (let i = 0; i < 24; i++) {
        const x = (i * 167 - t * 0.9) % 860 - 30;
        const y = (50 + i * 89 + t * 0.7) % 380;
        ctx.fillStyle = i % 4 ? "rgba(168,120,240,.6)" : "rgba(255,214,180,.65)";
        ctx.fillRect(x, y, 4, 6);
      }
    },
  },

  /* =========================================================
     LINCE — feria de noche: carpa de circo, rueda de la fortuna,
     guirnaldas de focos y confeti en el aire
     ========================================================= */
  feria: {
    nombre: "Feria",
    cielo: [[0, "#140d2e"], [0.45, "#2b1b58"], [0.8, "#5b2a72"], [1, "#a3486b"]],
    suelo: { cara: "#7a4a8f", borde: "#c98adf", tierra: "#3f2455", plataforma: "#e0b23c", plataformaBorde: "#ffe28a" },
    acento: "#ffd166",
    bichos: ["globo", "diana", "algodon"],
    nombresBichos: ["El Globo Invertido", "La Diana sin Punto", "El Algodón Volteado"],
    jefe: "payaso",
    nombreJefe: "El Payaso de las Máximas",

    fondo(ctx, cam, t) {
      // luna y estrellas
      ctx.fillStyle = "rgba(255,247,214,.95)";
      ctx.beginPath(); ctx.arc(690, 74, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1b1240";
      ctx.beginPath(); ctx.arc(700, 66, 22, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 40; i++) {
        const x = (i * 197 - (cam * 0.05)) % 900 - 20;
        const y = 20 + ((i * 71) % 200);
        const brillo = 0.35 + 0.45 * Math.abs(Math.sin(t / 30 + i));
        ctx.fillStyle = `rgba(255,255,255,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }

      // rueda de la fortuna al fondo
      repetir(ctx, cam, 520, 0.22, (x) => {
        const cx = x + 150, cy = 208, r = 72;
        ctx.strokeStyle = "rgba(255,209,102,.75)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2 + t / 120;
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke();
          ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80", "#38bdf8"][k % 4];
          ctx.fillRect(cx + Math.cos(a) * r - 5, cy + Math.sin(a) * r - 5, 10, 10);
        }
        ctx.strokeStyle = "rgba(200,160,90,.6)";
        ctx.beginPath(); ctx.moveTo(cx - 26, 330); ctx.lineTo(cx, cy);
        ctx.lineTo(cx + 26, 330); ctx.stroke();
      });

      // carpas de circo a rayas
      repetir(ctx, cam, 230, 0.48, (x, i) => {
        const bx = x + 30, base = 330, alto = 96 + ((i * 29) % 26);
        ctx.fillStyle = i % 2 ? "#d94f6b" : "#e0396b";
        ctx.beginPath();
        ctx.moveTo(bx + 62, base - alto - 26);
        ctx.lineTo(bx + 124, base); ctx.lineTo(bx, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,245,225,.85)";
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(bx + 62, base - alto - 26);
          ctx.lineTo(bx + 20 + k * 34, base); ctx.lineTo(bx + 32 + k * 34, base);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#ffd166";
        ctx.beginPath(); ctx.arc(bx + 62, base - alto - 30, 5, 0, Math.PI * 2); ctx.fill();
      });

      // guirnaldas de focos cruzando la feria
      repetir(ctx, cam, 250, 0.7, (x) => {
        ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 172); ctx.quadraticCurveTo(x + 125, 214, x + 250, 172); ctx.stroke();
        for (let k = 1; k < 9; k++) {
          const p = k / 9;
          const fx = x + 250 * p;
          const fy = 172 + Math.sin(p * Math.PI) * 40;
          const on = ((k + Math.floor(t / 18)) % 3) !== 0;
          ctx.fillStyle = on ? ["#ffd166", "#ff8fab", "#8ef2c0"][k % 3] : "rgba(120,110,150,.5)";
          ctx.beginPath(); ctx.arc(fx, fy, 3.5, 0, Math.PI * 2); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // confeti cayendo y girando
      for (let i = 0; i < 30; i++) {
        const x = (i * 149 + Math.sin(t / 40 + i) * 22) % 860 - 20;
        const y = (i * 73 + t * 1.1) % 400;
        ctx.fillStyle = ["rgba(255,209,102,.75)", "rgba(255,143,171,.75)", "rgba(142,242,192,.7)", "rgba(139,180,255,.7)"][i % 4];
        const ancho = 3 + (i % 2) * 2;
        ctx.fillRect(x, y, ancho, 5);
      }
    },
  },

  /* =========================================================
     SAN ISIDRO — el distrito financiero al mediodía: torres de
     vidrio, los olivos del Olivar y garúa fina de Lima
     ========================================================= */
  torres: {
    nombre: "Torres",
    cielo: [[0, "#8fa8c4"], [0.45, "#b6c8db"], [0.8, "#d8e3ec"], [1, "#eef3f7"]],
    suelo: { cara: "#8d99a6", borde: "#5f8f52", tierra: "#5b6470", plataforma: "#3f6f9e", plataformaBorde: "#8fc4ea" },
    acento: "#2f7fc4",
    bichos: ["maletin", "corbata", "cafe"],
    nombresBichos: ["El Maletín Deslizado", "La Corbata Sustituta", "El Café Inferior"],
    jefe: "ejecutivo",
    nombreJefe: "El Ejecutivo de las Expectativas",

    fondo(ctx, cam, t) {
      // sol tapado por la garúa limeña
      ctx.fillStyle = "rgba(255,255,240,.45)";
      ctx.beginPath(); ctx.arc(560, 88, 40, 0, Math.PI * 2); ctx.fill();

      // torres de vidrio, altas y de distinto tono
      repetir(ctx, cam, 190, 0.3, (x, i) => {
        const alto = 170 + ((i * 61) % 90);
        const tono = ["#6f8ba8", "#7e99b4", "#607d9b"][i % 3];
        ctx.fillStyle = tono;
        ctx.fillRect(x + 24, 330 - alto, 92, alto);
        // franjas de vidrio con reflejo
        for (let fy = 330 - alto + 10; fy < 322; fy += 14) {
          ctx.fillStyle = "rgba(200,226,245,.55)";
          ctx.fillRect(x + 30, fy, 80, 7);
        }
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.fillRect(x + 30, 330 - alto, 18, alto);
        // antena
        ctx.fillStyle = "#4a5b6b";
        ctx.fillRect(x + 68, 330 - alto - 18, 3, 18);
      });

      // torres bajas de segunda fila
      repetir(ctx, cam, 120, 0.5, (x, i) => {
        const alto = 70 + ((i * 37) % 40);
        ctx.fillStyle = ["#93a7ba", "#a4b5c5"][i % 2];
        ctx.fillRect(x + 14, 330 - alto, 62, alto);
        ctx.fillStyle = "rgba(70,90,110,.45)";
        for (let fy = 330 - alto + 8; fy < 324; fy += 12)
          for (let fx = x + 20; fx < x + 70; fx += 12) ctx.fillRect(fx, fy, 7, 7);
      });

      // los olivos del Olivar
      repetir(ctx, cam, 132, 0.7, (x, i) => {
        const bx = x + 40, by = 354 - (i % 2) * 8;
        ctx.fillStyle = "#6b5a3f"; ctx.fillRect(bx + 12, by - 30, 7, 30);
        ctx.fillStyle = i % 2 ? "#6f9a5c" : "#7fae6a";
        ctx.beginPath(); ctx.ellipse(bx + 15, by - 38, 22, 15, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.18)";
        ctx.beginPath(); ctx.ellipse(bx + 8, by - 43, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
      });
    },

    clima(ctx, t) {
      // garúa fina: hilitos verticales muy tenues
      for (let i = 0; i < 34; i++) {
        const x = (i * 131 - t * 0.5) % 860 - 20;
        const y = (i * 97 + t * 2.6) % 400;
        ctx.fillStyle = "rgba(226,238,248,.35)";
        ctx.fillRect(x, y, 1, 9);
      }
    },
  },

  /* =========================================================
     MIRAFLORES — el malecón al atardecer: acantilado sobre el
     Pacífico, parapentes en el cielo y el sol metiéndose al mar
     ========================================================= */
  acantilado: {
    nombre: "Acantilado",
    cielo: [[0, "#1f3a6e"], [0.4, "#5a6fae"], [0.72, "#e8896b"], [1, "#ffd39b"]],
    suelo: { cara: "#9a7f5e", borde: "#7fae5c", tierra: "#6b563c", plataforma: "#2f7fc4", plataformaBorde: "#93cdf2" },
    acento: "#ff9f45",
    bichos: ["parapente", "tabla", "cangrejo"],
    nombresBichos: ["El Parapente sin Ajuste", "La Tabla Escasa", "El Cangrejo Legalista"],
    jefe: "gato",
    nombreJefe: "El Gato del Desequilibrio",

    fondo(ctx, cam, t) {
      // sol metiéndose al mar
      ctx.fillStyle = "rgba(255,214,140,.95)";
      ctx.beginPath(); ctx.arc(600, 240, 44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,180,120,.20)";
      ctx.beginPath(); ctx.arc(600, 240, 74, 0, Math.PI * 2); ctx.fill();

      // el Pacífico, con el reflejo del sol
      ctx.fillStyle = "#274a80";
      ctx.fillRect(0, 258, CFG.ANCHO_VISTA, 76);
      for (let i = 0; i < 30; i++) {
        const x = (i * 61 - (cam * 0.08)) % 880 - 30;
        const y = 268 + ((i * 23) % 56);
        const cerca = Math.abs(x - 600) < 110;
        ctx.fillStyle = cerca ? "rgba(255,214,150,.45)" : "rgba(255,255,255,.16)";
        ctx.fillRect(x, y, 18, 2);
      }

      // parapentes cruzando el cielo
      repetir(ctx, cam, 300, 0.12, (x, i) => {
        const px = x + 90;
        const py = 80 + ((i * 47) % 70) + Math.sin(t / 50 + i) * 10;
        ctx.fillStyle = ["#e0562f", "#ffd166", "#4ade80"][i % 3];
        ctx.beginPath();
        ctx.moveTo(px - 22, py); ctx.quadraticCurveTo(px, py - 14, px + 22, py);
        ctx.quadraticCurveTo(px, py + 5, px - 22, py);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - 14, py + 2); ctx.lineTo(px, py + 18);
        ctx.moveTo(px + 14, py + 2); ctx.lineTo(px, py + 18); ctx.stroke();
        ctx.fillStyle = "#2f3a56";
        ctx.fillRect(px - 3, py + 18, 6, 8);
      });

      // edificios del malecón, en el borde del acantilado
      repetir(ctx, cam, 165, 0.42, (x, i) => {
        const alto = 96 + ((i * 43) % 54);
        ctx.fillStyle = ["#e6ddd0", "#d8cfc2", "#efe6da"][i % 3];
        ctx.fillRect(x + 18, 334 - alto, 74, alto);
        ctx.fillStyle = "rgba(90,110,140,.5)";
        for (let fy = 334 - alto + 10; fy < 328; fy += 15)
          for (let fx = x + 24; fx < x + 86; fx += 14) ctx.fillRect(fx, fy, 8, 9);
        ctx.fillStyle = "rgba(255,200,150,.5)";
        ctx.fillRect(x + 18, 334 - alto, 74, 4);
      });

      // la baranda del malecón y el pasto del borde
      repetir(ctx, cam, 64, 0.72, (x) => {
        ctx.fillStyle = "#5f7a4a";
        ctx.fillRect(x, 356, 64, 8);
        ctx.strokeStyle = "rgba(240,240,235,.55)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, 348); ctx.lineTo(x + 64, 348); ctx.stroke();
        ctx.fillStyle = "rgba(240,240,235,.55)";
        ctx.fillRect(x + 8, 348, 3, 10);
        ctx.fillRect(x + 44, 348, 3, 10);
      });
    },

    clima(ctx, t) {
      // brisa del mar: motitas claras cruzando en horizontal
      for (let i = 0; i < 22; i++) {
        const x = (i * 179 - t * 2.2) % 900 - 30;
        const y = 70 + ((i * 89) % 260) + Math.sin(t / 26 + i) * 6;
        ctx.fillStyle = "rgba(255,236,210,.4)";
        ctx.fillRect(x, y, 9, 1);
      }
    },
  },

  /* =========================================================
     BARRANCO — la bohemia de noche: casonas de colores, murales,
     el Puente de los Suspiros y guirnaldas sobre la bajada
     ========================================================= */
  barranco: {
    nombre: "Barranco",
    cielo: [[0, "#160f33"], [0.4, "#33205c"], [0.75, "#7a3f76"], [1, "#c9705f"]],
    suelo: { cara: "#7b6b8f", borde: "#c9a4d6", tierra: "#3d3350", plataforma: "#e07a3f", plataformaBorde: "#ffbc82" },
    acento: "#ff8fab",
    bichos: ["guitarra", "aerosol", "cajon"],
    nombresBichos: ["La Guitarra Multiplicada", "El Aerosol Individual", "El Cajón Partido"],
    jefe: "bohemio",
    nombreJefe: "El Bohemio de los Suspiros",

    fondo(ctx, cam, t) {
      // luna llena sobre el mar
      ctx.fillStyle = "rgba(255,246,222,.92)";
      ctx.beginPath(); ctx.arc(650, 84, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,230,190,.14)";
      ctx.beginPath(); ctx.arc(650, 84, 52, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 34; i++) {
        const x = (i * 173 - (cam * 0.04)) % 900 - 20;
        const y = 18 + ((i * 67) % 170);
        ctx.fillStyle = `rgba(255,255,255,${(0.3 + 0.4 * Math.abs(Math.sin(t / 34 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }

      // el mar al fondo, con el reflejo de la luna
      ctx.fillStyle = "#1d2b52";
      ctx.fillRect(0, 250, CFG.ANCHO_VISTA, 52);
      for (let i = 0; i < 24; i++) {
        const x = (i * 71 - (cam * 0.07)) % 880 - 30;
        const y = 258 + ((i * 19) % 38);
        ctx.fillStyle = Math.abs(x - 650) < 90 ? "rgba(255,240,200,.4)" : "rgba(255,255,255,.12)";
        ctx.fillRect(x, y, 14, 2);
      }

      // el Puente de los Suspiros, en silueta
      repetir(ctx, cam, 430, 0.26, (x) => {
        const bx = x + 60, base = 302;
        ctx.fillStyle = "#2c2140";
        ctx.fillRect(bx, base - 8, 150, 10);
        // arco
        ctx.beginPath();
        ctx.moveTo(bx + 30, base + 2);
        ctx.quadraticCurveTo(bx + 75, base - 34, bx + 120, base + 2);
        ctx.lineTo(bx + 120, base + 26); ctx.lineTo(bx + 30, base + 26);
        ctx.closePath(); ctx.fill();
        // barandas
        ctx.fillStyle = "#3d2f56";
        for (let k = 0; k < 10; k++) ctx.fillRect(bx + 6 + k * 15, base - 22, 3, 14);
        ctx.fillRect(bx, base - 24, 150, 3);
        // farolitos
        ctx.fillStyle = "rgba(255,209,120,.9)";
        ctx.beginPath(); ctx.arc(bx + 8, base - 30, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 142, base - 30, 3.5, 0, Math.PI * 2); ctx.fill();
      });

      // casonas de colores con murales
      repetir(ctx, cam, 158, 0.48, (x, i) => {
        const alto = 104 + ((i * 47) % 44);
        const cuerpo = ["#e0568f", "#f0a03c", "#4fb0a8", "#8f6fd0"][i % 4];
        ctx.fillStyle = cuerpo;
        ctx.fillRect(x + 16, 334 - alto, 78, alto);
        // teja
        ctx.fillStyle = "#8f3b2c";
        ctx.fillRect(x + 10, 334 - alto - 9, 90, 9);
        // ventanas encendidas
        ctx.fillStyle = "rgba(255,220,150,.85)";
        for (let fy = 334 - alto + 16; fy < 322; fy += 22)
          for (let fx = x + 24; fx < x + 86; fx += 22) ctx.fillRect(fx, fy, 11, 13);
        // mural en la pared
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.beginPath(); ctx.arc(x + 55, 334 - 30, 13, 0, Math.PI * 2); ctx.fill();
      });

      // guirnaldas de foquitos sobre la bajada
      repetir(ctx, cam, 220, 0.72, (x) => {
        ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 190); ctx.quadraticCurveTo(x + 110, 228, x + 220, 190); ctx.stroke();
        for (let k = 1; k < 8; k++) {
          const p = k / 8;
          const fx = x + 220 * p, fy = 190 + Math.sin(p * Math.PI) * 36;
          ctx.fillStyle = ["#ffd166", "#ff8fab", "#8ef2c0", "#9fc4ff"][k % 4];
          ctx.beginPath(); ctx.arc(fx, fy, 3, 0, Math.PI * 2); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // luciérnagas tibias flotando entre las casonas
      for (let i = 0; i < 20; i++) {
        const x = (i * 157 + Math.sin(t / 50 + i) * 30) % 880 - 20;
        const y = 120 + ((i * 83) % 230) + Math.cos(t / 38 + i) * 12;
        const brillo = 0.25 + 0.5 * Math.abs(Math.sin(t / 22 + i * 1.7));
        ctx.fillStyle = `rgba(255,214,140,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },

  /* =========================================================
     CHORRILLOS — el muelle de pescadores al amanecer: el Morro
     Solar atrás, los botes amarrados y los pelícanos en fila
     ========================================================= */
  muelle: {
    nombre: "Chorrillos",
    cielo: [[0, "#1d3a5c"], [0.34, "#4a6c96"], [0.7, "#e8a06a"], [1, "#ffd9a0"]],
    suelo: { cara: "#8a6a48", borde: "#c49a68", tierra: "#4a3826", plataforma: "#5b4630", plataformaBorde: "#e0a03c" },
    acento: "#ffb04a",
    bichos: ["bote", "red", "pelicano"],
    nombresBichos: ["El Bote Multiplicado", "La Red sin Tramos", "El Pelícano Madrugador"],
    jefe: "pescador",
    nombreJefe: "El Pescador de los Tramos",

    fondo(ctx, cam, t) {
      // el sol saliendo, todavía bajo y anaranjado
      ctx.fillStyle = "rgba(255,214,140,.16)";
      ctx.beginPath(); ctx.arc(178, 206, 76, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,196,110,.95)";
      ctx.beginPath(); ctx.arc(178, 206, 38, 0, Math.PI * 2); ctx.fill();

      // el Morro Solar en silueta, con la cruz en la cumbre
      repetir(ctx, cam, 620, 0.16, (x) => {
        const bx = x + 380;
        ctx.fillStyle = "#3b4d6b";
        ctx.beginPath();
        ctx.moveTo(bx - 160, 262);
        ctx.lineTo(bx - 44, 148);
        ctx.lineTo(bx + 12, 170);
        ctx.lineTo(bx + 126, 262);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#2c3a52";
        ctx.fillRect(bx - 46, 126, 5, 24);
        ctx.fillRect(bx - 54, 134, 21, 4);
      });

      // el mar, con el camino del sol encima
      ctx.fillStyle = "#2f5b78";
      ctx.fillRect(0, 258, CFG.ANCHO_VISTA, 48);
      for (let i = 0; i < 28; i++) {
        const x = (i * 63 - (cam * 0.08)) % 880 - 30;
        const y = 264 + ((i * 23) % 38);
        ctx.fillStyle = Math.abs(x - 178) < 100 ? "rgba(255,206,140,.5)" : "rgba(255,255,255,.13)";
        ctx.fillRect(x, y, 13, 2);
      }

      // botes amarrados, meciéndose con el oleaje
      repetir(ctx, cam, 196, 0.4, (x, i) => {
        const bx = x + 28, mece = Math.sin(t / 26 + i) * 2.5;
        ctx.fillStyle = "#5b4630";
        ctx.fillRect(bx + 20, 246 + mece, 3, 26);
        ctx.fillStyle = "rgba(255,250,240,.9)";
        ctx.beginPath();
        ctx.moveTo(bx + 23, 246 + mece);
        ctx.lineTo(bx + 44, 262 + mece);
        ctx.lineTo(bx + 23, 268 + mece);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = ["#c9553f", "#e0a03c", "#4f8fa8", "#d8d2c4"][i % 4];
        ctx.beginPath();
        ctx.moveTo(bx, 270 + mece);
        ctx.lineTo(bx + 54, 270 + mece);
        ctx.lineTo(bx + 44, 282 + mece);
        ctx.lineTo(bx + 10, 282 + mece);
        ctx.closePath(); ctx.fill();
      });

      // el muelle de madera, adelante, con las cajas de pescado apiladas encima
      repetir(ctx, cam, 132, 0.66, (x) => {
        ctx.fillStyle = "#6b5236";
        ctx.fillRect(x + 12, 336, 108, 7);
        ctx.fillStyle = "#5a4229";
        for (let k = 0; k < 4; k++) ctx.fillRect(x + 20 + k * 30, 343, 6, 41);
        ctx.fillStyle = "#a8b8c4"; ctx.fillRect(x + 70, 320, 24, 16);
        ctx.fillStyle = "#8a9aa8"; ctx.fillRect(x + 75, 306, 20, 14);
      });

      // pelícanos cruzando en fila, esperando su turno
      repetir(ctx, cam, 340, 0.9, (x, i) => {
        const y = 94 + ((i * 37) % 46) + Math.sin(t / 30 + i) * 5;
        ctx.strokeStyle = "rgba(40,52,70,.55)"; ctx.lineWidth = 2;
        for (let k = 0; k < 3; k++) {
          const px = x + k * 28, py = y + k * 9;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.quadraticCurveTo(px + 7, py - 6, px + 14, py);
          ctx.stroke();
        }
      });
    },

    clima(ctx, t) {
      // salpicadura salada: la reventazón levanta gotitas contra el muelle
      for (let i = 0; i < 22; i++) {
        const ciclo = (t / 2 + i * 17) % 120;
        const x = (i * 137) % 880 - 20;
        const y = 300 - ciclo * 0.9;
        const alfa = Math.max(0, 0.42 - ciclo / 290);
        ctx.fillStyle = `rgba(226,240,250,${alfa.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 3);
      }
    },
  },

  /* =========================================================
     VILLA EL SALVADOR — mediodía en los arenales: las dunas del
     Lomo de Corvina, las torres de alta tensión y los talleres
     del parque industrial con sus techos de calamina
     ========================================================= */
  arenal: {
    nombre: "Villa El Salvador",
    cielo: [[0, "#4a8fc4"], [0.42, "#8fc0dd"], [0.78, "#e8d3a8"], [1, "#f0dcb4"]],
    suelo: { cara: "#c9a86a", borde: "#e8d09a", tierra: "#8a6f42", plataforma: "#5f5348", plataformaBorde: "#e8823c" },
    acento: "#e8823c",
    bichos: ["carretilla", "ladrillo", "casco"],
    nombresBichos: ["La Carretilla Amontonada", "El Ladrillo de un Solo Tramo", "El Casco sin Comprobar"],
    jefe: "capataz",
    nombreJefe: "El Capataz de los Dos Frentes",

    fondo(ctx, cam, t) {
      // el sol del mediodía, blanco y sin piedad
      ctx.fillStyle = "rgba(255,250,225,.20)";
      ctx.beginPath(); ctx.arc(600, 66, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,238,.95)";
      ctx.beginPath(); ctx.arc(600, 66, 30, 0, Math.PI * 2); ctx.fill();

      // las dunas del fondo, una detrás de otra
      repetir(ctx, cam, 520, 0.14, (x) => {
        ctx.fillStyle = "#c2a173";
        ctx.beginPath();
        ctx.moveTo(x - 60, 300);
        ctx.quadraticCurveTo(x + 130, 176, x + 330, 300);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 380, 0.24, (x) => {
        ctx.fillStyle = "#d4b585";
        ctx.beginPath();
        ctx.moveTo(x - 40, 308);
        ctx.quadraticCurveTo(x + 100, 216, x + 250, 308);
        ctx.closePath(); ctx.fill();
      });

      // torres de alta tensión cruzando el arenal
      repetir(ctx, cam, 300, 0.36, (x) => {
        const bx = x + 40, base = 306, alto = 118;
        ctx.strokeStyle = "#6b6357"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx - 14, base); ctx.lineTo(bx, base - alto);
        ctx.moveTo(bx + 14, base); ctx.lineTo(bx, base - alto);
        for (let k = 1; k <= 4; k++) {
          const y = base - (alto / 5) * k, w = 13 - k * 2.4;
          ctx.moveTo(bx - w, y); ctx.lineTo(bx + w, y);
        }
        ctx.moveTo(bx - 22, base - alto + 16); ctx.lineTo(bx + 22, base - alto + 16);
        ctx.stroke();
        // los cables colgando hacia la siguiente torre
        ctx.strokeStyle = "rgba(70,66,58,.55)";
        ctx.beginPath();
        ctx.moveTo(bx + 22, base - alto + 16);
        ctx.quadraticCurveTo(bx + 150, base - alto + 46, bx + 300 - 22, base - alto + 16);
        ctx.stroke();
      });

      // los talleres del parque industrial, con techo de calamina
      repetir(ctx, cam, 176, 0.52, (x, i) => {
        const bx = x + 18, alto = 62 + ((i * 29) % 26), base = 336;
        ctx.fillStyle = ["#d9d2c4", "#e0c9a8", "#cfd6d2", "#e8d2b0"][i % 4];
        ctx.fillRect(bx, base - alto, 96, alto);
        // techo de calamina en dientes de sierra
        ctx.fillStyle = "#8a9098";
        for (let k = 0; k < 6; k++) {
          ctx.beginPath();
          ctx.moveTo(bx + k * 16, base - alto);
          ctx.lineTo(bx + k * 16 + 8, base - alto - 11);
          ctx.lineTo(bx + k * 16 + 16, base - alto);
          ctx.closePath(); ctx.fill();
        }
        // portón del taller y ventanitas
        ctx.fillStyle = "#6b6357";
        ctx.fillRect(bx + 12, base - 30, 30, 30);
        ctx.fillStyle = "rgba(90,120,140,.55)";
        for (let fx = bx + 54; fx < bx + 90; fx += 16) ctx.fillRect(fx, base - alto + 22, 11, 13);
      });
    },

    clima(ctx, t) {
      // la arena que levanta el viento, de costado
      for (let i = 0; i < 26; i++) {
        const x = (i * 149 - t * 3.1) % 880 - 20;
        const y = 150 + ((i * 61) % 200) + Math.sin(t / 18 + i) * 7;
        ctx.fillStyle = `rgba(232,214,168,${(0.16 + 0.2 * Math.abs(Math.sin(t / 26 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 9, 2);
      }
    },
  },

  /* =========================================================
     LURÍN — la tarde en Pachacámac: las pirámides de adobe en
     terrazas, los huarangos del valle y el polvo dorado en el aire
     ========================================================= */
  ruinas: {
    nombre: "Lurín",
    cielo: [[0, "#6ba3c9"], [0.38, "#a8c4d4"], [0.72, "#e8b87a"], [1, "#f2d4a0"]],
    suelo: { cara: "#b59060", borde: "#dcbc8a", tierra: "#7a5f3c", plataforma: "#8a6b4a", plataformaBorde: "#e8c15a" },
    acento: "#c9764a",
    bichos: ["huaco", "cantaro", "zorro"],
    nombresBichos: ["El Huaco de un Solo Punto", "El Cántaro sin Signo", "El Zorro de la Pendiente"],
    jefe: "sacerdote",
    nombreJefe: "El Sacerdote del Oráculo",

    fondo(ctx, cam, t) {
      // el sol de la tarde, bajo y polvoriento
      ctx.fillStyle = "rgba(255,226,168,.22)";
      ctx.beginPath(); ctx.arc(150, 150, 70, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,214,140,.92)";
      ctx.beginPath(); ctx.arc(150, 150, 34, 0, Math.PI * 2); ctx.fill();

      // los cerros secos del valle, al fondo
      repetir(ctx, cam, 460, 0.14, (x) => {
        ctx.fillStyle = "#a8916e";
        ctx.beginPath();
        ctx.moveTo(x - 60, 300);
        ctx.quadraticCurveTo(x + 120, 190, x + 300, 300);
        ctx.closePath(); ctx.fill();
      });

      // las pirámides de adobe, en terrazas escalonadas
      repetir(ctx, cam, 340, 0.3, (x, i) => {
        const bx = x + 50, base = 306;
        const gradas = 5, alto = 22, ancho0 = 150;
        ctx.fillStyle = i % 2 ? "#c2a074" : "#b59060";
        for (let k = 0; k < gradas; k++) {
          const w = ancho0 - k * 26;
          ctx.fillRect(bx + (ancho0 - w) / 2, base - (k + 1) * alto, w, alto);
          // el borde iluminado de cada terraza
          ctx.fillStyle = "rgba(255,222,168,.45)";
          ctx.fillRect(bx + (ancho0 - w) / 2, base - (k + 1) * alto, w, 3);
          ctx.fillStyle = i % 2 ? "#c2a074" : "#b59060";
        }
        // la rampa de acceso
        ctx.fillStyle = "#9c8058";
        ctx.beginPath();
        ctx.moveTo(bx + 62, base);
        ctx.lineTo(bx + 88, base - gradas * alto);
        ctx.lineTo(bx + 100, base - gradas * alto);
        ctx.lineTo(bx + 86, base);
        ctx.closePath(); ctx.fill();
      });

      // los huarangos del valle, retorcidos y con poca hoja
      repetir(ctx, cam, 190, 0.58, (x, i) => {
        const bx = x + 24, base = 336;
        ctx.strokeStyle = "#5c452c"; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(bx, base);
        ctx.quadraticCurveTo(bx + 6, base - 26, bx - 4, base - 44);
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx - 4, base - 40); ctx.lineTo(bx - 22, base - 52);
        ctx.moveTo(bx - 2, base - 42); ctx.lineTo(bx + 18, base - 56);
        ctx.stroke();
        ctx.fillStyle = i % 2 ? "#6b8f4a" : "#7fa055";
        ctx.beginPath(); ctx.ellipse(bx - 4, base - 56, 26, 12, 0, 0, Math.PI * 2); ctx.fill();
      });

      // la franja verde del río Lurín, justo antes de la arena
      ctx.fillStyle = "rgba(110,150,80,.5)";
      ctx.fillRect(0, 330, CFG.ANCHO_VISTA, 10);
    },

    clima(ctx, t) {
      // el polvo dorado que flota en la luz de la tarde
      for (let i = 0; i < 30; i++) {
        const x = (i * 131 - t * 0.9) % 880 - 20;
        const y = 90 + ((i * 71) % 240) + Math.sin(t / 40 + i) * 10;
        const brillo = 0.14 + 0.26 * Math.abs(Math.sin(t / 30 + i * 1.3));
        ctx.fillStyle = `rgba(255,232,186,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },

  /* =========================================================
     PUNTA HERMOSA — mediodía de verano en la rompiente: La Isla
     al fondo, las casas trepadas al acantilado, las carpas en la
     arena y las olas rompiendo una tras otra
     ========================================================= */
  rompiente: {
    nombre: "Punta Hermosa",
    cielo: [[0, "#2f7fc4"], [0.4, "#7fc0e0"], [0.78, "#cfe8f0"], [1, "#f0e2c0"]],
    suelo: { cara: "#e0cfa0", borde: "#f2e6c4", tierra: "#a89068", plataforma: "#5b4630", plataformaBorde: "#e8c15a" },
    acento: "#e0562f",
    bichos: ["ola", "boya", "lobo"],
    nombresBichos: ["La Ola de Ida y Vuelta", "La Boya Anclada", "El Lobo del Menos"],
    jefe: "surfista",
    nombreJefe: "El Campeón de Punta Rocas",

    fondo(ctx, cam, t) {
      // el sol de verano, alto y blanco
      ctx.fillStyle = "rgba(255,250,220,.22)";
      ctx.beginPath(); ctx.arc(620, 60, 60, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,235,.95)";
      ctx.beginPath(); ctx.arc(620, 60, 28, 0, Math.PI * 2); ctx.fill();

      // La Isla, la roca que se ve desde toda la bahía
      repetir(ctx, cam, 700, 0.12, (x) => {
        const bx = x + 250;
        ctx.fillStyle = "#6b7a86";
        ctx.beginPath();
        ctx.moveTo(bx - 70, 250);
        ctx.lineTo(bx - 30, 196);
        ctx.lineTo(bx - 6, 214);
        ctx.lineTo(bx + 22, 184);
        ctx.lineTo(bx + 76, 250);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.30)";
        ctx.fillRect(bx - 30, 196, 12, 5);
      });

      // el mar, con las olas rompiendo en linea
      ctx.fillStyle = "#2f6f9e";
      ctx.fillRect(0, 248, CFG.ANCHO_VISTA, 62);
      for (let f = 0; f < 3; f++) {
        const y = 262 + f * 16;
        repetir(ctx, cam, 120, 0.2 + f * 0.09, (x) => {
          ctx.fillStyle = `rgba(255,255,255,${(0.5 - f * 0.12).toFixed(2)})`;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + 30, y - 7 - f * 2, x + 62, y);
          ctx.lineTo(x + 62, y + 4); ctx.lineTo(x, y + 4);
          ctx.closePath(); ctx.fill();
        });
      }

      // las casas de playa, plantadas en la arena delante de la rompiente
      repetir(ctx, cam, 210, 0.44, (x, i) => {
        const bx = x + 22, base = 322, alto = 46 + ((i * 23) % 24);
        // la plataforma de arena sobre la que se paran
        ctx.fillStyle = "#d8c49a";
        ctx.fillRect(bx - 10, base - 4, 94, 20);
        ctx.fillStyle = ["#f2f6ff", "#e8dcc4", "#dfe8ec", "#f0e0d0"][i % 4];
        ctx.fillRect(bx, base - alto, 74, alto);
        ctx.fillStyle = "#c2604a";
        ctx.fillRect(bx - 5, base - alto - 7, 84, 7);
        ctx.fillStyle = "rgba(70,110,140,.5)";
        for (let fx = bx + 8; fx < bx + 66; fx += 20) ctx.fillRect(fx, base - alto + 14, 13, 14);
        // la escalerita que baja al mar
        ctx.fillStyle = "rgba(150,138,116,.7)";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 78 + k * 3, base - 10 - k * 7, 12, 4);
      });

      // las sombrillas en la arena
      repetir(ctx, cam, 148, 0.7, (x, i) => {
        const bx = x + 30, base = 336;
        ctx.strokeStyle = "#8a7a60"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(bx, base); ctx.lineTo(bx, base - 26); ctx.stroke();
        ctx.fillStyle = ["#e0562f", "#e8c15a", "#4fb0a8"][i % 3];
        ctx.beginPath();
        ctx.moveTo(bx - 24, base - 26);
        ctx.quadraticCurveTo(bx, base - 42, bx + 24, base - 26);
        ctx.closePath(); ctx.fill();
      });
    },

    clima(ctx, t) {
      // la brisa salada que levanta la reventazón
      for (let i = 0; i < 24; i++) {
        const ciclo = (t / 2 + i * 19) % 130;
        const x = (i * 143) % 880 - 20;
        const y = 300 - ciclo * 0.8;
        const alfa = Math.max(0, 0.34 - ciclo / 340);
        ctx.fillStyle = `rgba(240,250,255,${alfa.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 3);
      }
    },
  },

  /* =========================================================
     PUCUSANA — la última caleta de Lima: la bahía cerrada, las
     casas de colores trepando el cerro, la isla al frente y las
     lanchas de pesca fondeadas junto a los yates del club
     ========================================================= */
  caleta: {
    nombre: "Pucusana",
    cielo: [[0, "#3f8fc4"], [0.42, "#8fc8e0"], [0.76, "#d8ecf2"], [1, "#f2e4c8"]],
    suelo: { cara: "#c4a878", borde: "#e4d0a4", tierra: "#8a7048", plataforma: "#4f7a8f", plataformaBorde: "#a8d4e4" },
    acento: "#e0562f",
    bichos: ["lancha", "yate", "chita"],
    nombresBichos: ["La Lancha sin Signo", "El Yate Presumido", "La Chita del Precio"],
    jefe: "patron",
    nombreJefe: "El Patrón que Mueve el Precio",

    fondo(ctx, cam, t) {
      // sol de mediodía sobre la bahía
      ctx.fillStyle = "rgba(255,250,224,.20)";
      ctx.beginPath(); ctx.arc(160, 74, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,238,.95)";
      ctx.beginPath(); ctx.arc(160, 74, 27, 0, Math.PI * 2); ctx.fill();

      // la isla al frente de la bahía
      repetir(ctx, cam, 760, 0.1, (x) => {
        const bx = x + 430;
        ctx.fillStyle = "#5f6f7c";
        ctx.beginPath();
        ctx.moveTo(bx - 96, 252);
        ctx.quadraticCurveTo(bx - 30, 178, bx + 20, 214);
        ctx.quadraticCurveTo(bx + 60, 190, bx + 104, 252);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.fillRect(bx - 26, 186, 14, 6);
      });

      // el cerro que cierra la caleta, con las casas trepadas
      repetir(ctx, cam, 320, 0.26, (x, i) => {
        const bx = x + 40;
        ctx.fillStyle = "#a8926e";
        ctx.beginPath();
        ctx.moveTo(bx - 50, 250);
        ctx.lineTo(bx + 60, 150);
        ctx.lineTo(bx + 200, 250);
        ctx.closePath(); ctx.fill();
        // casitas de colores trepando la ladera, apoyadas sobre la pendiente
        // (la izquierda va de (bx-50,250) a (bx+60,150), o sea -100/110 por pixel)
        const cols = ["#e0562f", "#e8c15a", "#4fb0a8", "#f2f6ff", "#d0709a"];
        for (let k = 0; k < 5; k++) {
          const dx = 18 + k * 20;
          const cx = bx - 50 + dx;
          const suelo = 250 - (100 / 110) * dx;   // altura del cerro justo ahí
          const cy = suelo - 18;
          ctx.fillStyle = cols[(i + k) % cols.length];
          ctx.fillRect(cx, cy, 24, 18);
          ctx.fillStyle = "#8f3b2c";
          ctx.fillRect(cx - 3, cy - 4, 30, 4);
          ctx.fillStyle = "rgba(60,80,100,.45)";
          ctx.fillRect(cx + 8, cy + 5, 8, 9);
        }
      });

      // el agua quieta de la bahía
      ctx.fillStyle = "#2f7090";
      ctx.fillRect(0, 250, CFG.ANCHO_VISTA, 60);
      for (let i = 0; i < 26; i++) {
        const x = (i * 67 - (cam * 0.06)) % 880 - 30;
        const y = 258 + ((i * 21) % 42);
        ctx.fillStyle = Math.abs(x - 160) < 90 ? "rgba(255,248,210,.42)" : "rgba(255,255,255,.14)";
        ctx.fillRect(x, y, 12, 2);
      }

      // las lanchas fondeadas, meciéndose
      repetir(ctx, cam, 168, 0.44, (x, i) => {
        const bx = x + 24, mece = Math.sin(t / 28 + i) * 2;
        ctx.fillStyle = "#5b4630";
        ctx.fillRect(bx + 18, 252 + mece, 3, 22);
        ctx.fillStyle = ["#3f9d55", "#e0562f", "#e8c15a", "#4fb0a8"][i % 4];
        ctx.beginPath();
        ctx.moveTo(bx, 276 + mece);
        ctx.lineTo(bx + 46, 276 + mece);
        ctx.lineTo(bx + 38, 286 + mece);
        ctx.lineTo(bx + 8, 286 + mece);
        ctx.closePath(); ctx.fill();
      });

      // el muellecito de tablones y las cajas de la pesca
      repetir(ctx, cam, 140, 0.68, (x) => {
        ctx.fillStyle = "#7a6242";
        ctx.fillRect(x + 14, 330, 100, 6);
        ctx.fillStyle = "#65503a";
        for (let k = 0; k < 4; k++) ctx.fillRect(x + 22 + k * 28, 336, 5, 40);
        ctx.fillStyle = "#b8c4cc"; ctx.fillRect(x + 70, 316, 20, 14);
      });
    },

    clima(ctx, t) {
      // el brillo del sol rebotando en el agua quieta
      for (let i = 0; i < 20; i++) {
        const x = (i * 151 + Math.sin(t / 34 + i) * 14) % 880 - 20;
        const y = 254 + ((i * 29) % 48);
        const brillo = 0.2 + 0.4 * Math.abs(Math.sin(t / 18 + i * 1.4));
        ctx.fillStyle = `rgba(255,252,230,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 3, 2);
      }
    },
  },

  /* =========================================================
     LA VICTORIA — Gamarra a media mañana: las galerías apiladas
     piso sobre piso, los toldos, los maniquíes en la vereda y
     las carretillas de ropa cruzando entre la gente
     ========================================================= */
  emporio: {
    nombre: "La Victoria",
    cielo: [[0, "#8fa8c4"], [0.4, "#b8c8d4"], [0.75, "#dcd4c4"], [1, "#e8dcc0"]],
    suelo: { cara: "#8a8a90", borde: "#b8b8c0", tierra: "#4a4a52", plataforma: "#c04a5c", plataformaBorde: "#f0909c" },
    acento: "#e0562f",
    bichos: ["maniqui", "carrete", "tijera"],
    nombresBichos: ["El Maniquí que se Mira", "El Carrete Suelto", "La Tijera del Signo"],
    jefe: "jalador",
    nombreJefe: "El Jalador de Gamarra",

    fondo(ctx, cam, t) {
      // el cielo cargado de Lima, sin sol definido
      ctx.fillStyle = "rgba(255,250,235,.14)";
      ctx.beginPath(); ctx.arc(560, 70, 70, 0, Math.PI * 2); ctx.fill();

      // las galerías del fondo, apiladas piso sobre piso
      repetir(ctx, cam, 240, 0.2, (x, i) => {
        const bx = x + 20, pisos = 5 + (i % 3), alto = pisos * 26;
        ctx.fillStyle = ["#c4b8a4", "#b0a894", "#ccc0ac"][i % 3];
        ctx.fillRect(bx, 300 - alto, 150, alto);
        // las ventanas de cada piso
        for (let p = 0; p < pisos; p++) {
          const py = 300 - alto + 8 + p * 26;
          ctx.fillStyle = "rgba(70,80,95,.5)";
          for (let fx = bx + 10; fx < bx + 138; fx += 24) ctx.fillRect(fx, py, 15, 14);
        }
        // el letrero de la galería en la azotea
        ctx.fillStyle = ["#e0562f", "#3f8fc4", "#e8c15a"][i % 3];
        ctx.fillRect(bx + 24, 300 - alto - 14, 102, 12);
      });

      // la fila de tiendas de la calle, con sus toldos
      repetir(ctx, cam, 130, 0.5, (x, i) => {
        const bx = x + 10, base = 336;
        ctx.fillStyle = ["#e8dcc4", "#dfe4e8", "#f0e0d0"][i % 3];
        ctx.fillRect(bx, base - 62, 108, 62);
        // el toldo a rayas
        for (let k = 0; k < 6; k++) {
          ctx.fillStyle = k % 2 ? "#e0562f" : "#f2f6ff";
          ctx.fillRect(bx - 4 + k * 19, base - 68, 19, 12);
        }
        // el escaparate iluminado
        ctx.fillStyle = "rgba(255,236,180,.75)";
        ctx.fillRect(bx + 12, base - 44, 82, 30);
        // dos maniquíes en la vitrina
        ctx.fillStyle = "#8a7a6a";
        ctx.fillRect(bx + 26, base - 40, 8, 24);
        ctx.fillRect(bx + 68, base - 40, 8, 24);
      });

      // las guirnaldas de ropa colgada cruzando la calle
      repetir(ctx, cam, 180, 0.74, (x) => {
        ctx.strokeStyle = "rgba(90,90,100,.4)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 196); ctx.quadraticCurveTo(x + 90, 226, x + 180, 196); ctx.stroke();
        for (let k = 1; k < 7; k++) {
          const p = k / 7;
          const px = x + 180 * p, py = 196 + Math.sin(p * Math.PI) * 29;
          ctx.fillStyle = ["#e0562f", "#3f8fc4", "#e8c15a", "#4fb0a8", "#d0486a"][k % 5];
          ctx.fillRect(px - 5, py, 10, 14);
        }
      });
    },

    clima(ctx, t) {
      // el polvillo de tela que flota en el aire del emporio
      for (let i = 0; i < 24; i++) {
        const x = (i * 139 - t * 0.7) % 880 - 20;
        const y = 130 + ((i * 67) % 200) + Math.sin(t / 36 + i) * 9;
        ctx.fillStyle = `rgba(240,236,225,${(0.14 + 0.2 * Math.abs(Math.sin(t / 28 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },

  /* =========================================================
     CERCADO DE LIMA — media mañana entre Mesa Redonda y Polvos
     Azules. Galerías de tres pisos apretadas una contra otra,
     letreros encendidos, cajas apiladas hasta el techo y el
     «¿cuánto es lo menos, casero?» de fondo. Es el mercado más
     libre de Lima: acá el precio no lo pone nadie, se negocia.
     ========================================================= */
  galeria: {
    nombre: "Cercado de Lima",
    cielo: [[0, "#4a86c4"], [0.42, "#8fb8d8"], [0.78, "#d0d8d4"], [1, "#e8dcc0"]],
    suelo: { cara: "#8f8a80", borde: "#bab4a8", tierra: "#544f47", plataforma: "#7a2f6b", plataformaBorde: "#ffd166" },
    acento: "#e8b13c",

    bichos: ["percha", "caja", "etiqueta"],
    nombresBichos: ["La Percha sin Excedente", "La Caja de la Cantidad de Más", "La Etiqueta al Revés"],
    jefe: "regateador",
    nombreJefe: "El Regateador del Ajuste",

    fondo(ctx, cam, t) {
      // el sol tapado a medias por las galerías
      ctx.fillStyle = "rgba(255,246,214,.20)";
      ctx.beginPath(); ctx.arc(220, 62, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,250,230,.9)";
      ctx.beginPath(); ctx.arc(220, 62, 24, 0, Math.PI * 2); ctx.fill();

      // las galerías del fondo, apiladas piso sobre piso hasta arriba
      repetir(ctx, cam, 178, 0.26, (x, i) => {
        const bx = x + 12, pisos = 4 + (i % 3), alto = pisos * 28, base = 300;
        ctx.fillStyle = ["#c0b8a8", "#b4aca0", "#c8bcac"][i % 3];
        ctx.fillRect(bx, base - alto, 132, alto);
        for (let p = 0; p < pisos; p++) {
          const py = base - alto + 8 + p * 28;
          ctx.fillStyle = "rgba(70,80,95,.5)";
          for (let fx = bx + 10; fx < bx + 122; fx += 26) ctx.fillRect(fx, py, 16, 15);
        }
        // el letrero grande de la galería en la fachada
        ctx.fillStyle = ["#c2264a", "#2f6b8f", "#e8b13c", "#3f8f55"][i % 4];
        ctx.fillRect(bx + 8, base - alto - 16, 116, 14);
        ctx.fillStyle = "rgba(255,255,255,.65)";
        for (let k = 0; k < 6; k++) ctx.fillRect(bx + 16 + k * 18, base - alto - 12, 10, 6);
      });

      // la cuadra de puestos de la vereda, con sus toldos y sus focos
      repetir(ctx, cam, 146, 0.5, (x, i) => {
        const bx = x + 10, base = 336;
        ctx.fillStyle = ["#e8dcc4", "#dfe4e8", "#f0e0d0", "#dce8dc"][i % 4];
        ctx.fillRect(bx, base - 66, 120, 66);
        // el toldo a rayas del puesto
        for (let k = 0; k < 6; k++) {
          ctx.fillStyle = k % 2 ? "#c2264a" : "#f2f6ff";
          ctx.fillRect(bx - 4 + k * 21, base - 74, 21, 13);
        }
        // el escaparate iluminado, con las perchas colgadas
        ctx.fillStyle = "rgba(255,236,180,.8)";
        ctx.fillRect(bx + 12, base - 52, 96, 38);
        ctx.fillStyle = "#8a7a6a";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 22 + k * 22, base - 48, 5, 26);
        // el foco pelado colgando del toldo
        const brillo = 0.6 + 0.3 * Math.abs(Math.sin(t / 30 + i));
        ctx.fillStyle = `rgba(255,226,150,${brillo.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(bx + 60, base - 58, 4, 0, Math.PI * 2); ctx.fill();
      });

      // las guirnaldas de ropa y las cajas apiladas, ya en la vereda
      repetir(ctx, cam, 112, 0.76, (x, i) => {
        const bx = x + 8, base = 356;
        if (i % 2 === 0) {
          // la torre de cajas de cartón
          const pisos = 3 + (i % 3);
          for (let k = 0; k < pisos; k++) {
            ctx.fillStyle = k % 2 ? "#c9945c" : "#bd8a52";
            ctx.fillRect(bx, base - (k + 1) * 15, 46, 14);
            ctx.fillStyle = "rgba(0,0,0,.20)";
            ctx.fillRect(bx, base - (k + 1) * 15 + 11, 46, 3);
          }
        } else {
          // el burro de ropa colgada
          ctx.fillStyle = "#8a8a90";
          ctx.fillRect(bx + 4, base - 44, 3, 44);
          ctx.fillRect(bx + 62, base - 44, 3, 44);
          ctx.fillRect(bx + 4, base - 46, 61, 4);
          const cols = ["#c2264a", "#2f6b8f", "#e8b13c", "#3f8f55", "#a45cff"];
          for (let k = 0; k < 5; k++) {
            ctx.fillStyle = cols[(i + k) % 5];
            ctx.fillRect(bx + 8 + k * 12, base - 42, 9, 24);
          }
        }
      });
    },

    clima(ctx, t) {
      // el polvillo de tela y cartón flotando bajo los focos
      for (let i = 0; i < 22; i++) {
        const x = (i * 143 - t * 0.9) % 880 - 20;
        const y = 120 + ((i * 73) % 220) + Math.sin(t / 34 + i) * 8;
        ctx.fillStyle = `rgba(244,238,222,${(0.12 + 0.16 * Math.abs(Math.sin(t / 28 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },

  /* =========================================================
     PUENTE PIEDRA — amanecer en la Panamericana Norte. Las casetas
     del peaje con sus techos rojos, las tranqueras a rayas, la cola
     de buses y camiones esperando su turno y los cerros áridos del
     norte al fondo. Acá el cobro se le hace al que maneja, pero la
     pregunta de siempre es otra: ¿quién termina pagándolo?
     ========================================================= */
  peaje: {
    nombre: "Puente Piedra",
    cielo: [[0, "#2e4a78"], [0.4, "#6a86ae"], [0.74, "#e0a476"], [1, "#f2cea0"]],
    suelo: { cara: "#6f6f77", borde: "#a3a3ac", tierra: "#45454c", plataforma: "#b5601c", plataformaBorde: "#ffd166" },
    acento: "#ff8c1a",

    bichos: ["garita", "barrera", "ticket"],
    nombresBichos: ["La Garita de la Imposición", "La Barrera Torcida", "El Ticket al Revés"],
    jefe: "cobrador",
    nombreJefe: "El Cobrador sin Elasticidad",

    fondo(ctx, cam, t) {
      // el sol saliendo por el este, todavía bajo
      ctx.fillStyle = "rgba(255,214,150,.22)";
      ctx.beginPath(); ctx.arc(650, 208, 78, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,200,124,.92)";
      ctx.beginPath(); ctx.arc(650, 208, 34, 0, Math.PI * 2); ctx.fill();

      // los cerros áridos del norte, en dos capas
      repetir(ctx, cam, 500, 0.13, (x) => {
        ctx.fillStyle = "#5c5a68";
        ctx.beginPath();
        ctx.moveTo(x - 90, 282);
        ctx.quadraticCurveTo(x + 120, 176, x + 330, 282);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 360, 0.24, (x) => {
        ctx.fillStyle = "#77707c";
        ctx.beginPath();
        ctx.moveTo(x - 60, 294);
        ctx.quadraticCurveTo(x + 100, 214, x + 260, 294);
        ctx.closePath(); ctx.fill();
      });

      // los carteles verdes de la vía, colgados de sus pórticos
      repetir(ctx, cam, 460, 0.34, (x) => {
        const bx = x + 120, base = 296;
        ctx.fillStyle = "#6b6b73";
        ctx.fillRect(bx, base - 66, 5, 66);
        ctx.fillRect(bx + 140, base - 66, 5, 66);
        ctx.fillRect(bx, base - 70, 145, 6);
        ctx.fillStyle = "#2f7d4a";
        ctx.fillRect(bx + 26, base - 62, 96, 30);
        ctx.fillStyle = "rgba(255,255,255,.75)";
        for (let k = 0; k < 3; k++) ctx.fillRect(bx + 34 + k * 26, base - 54, 18, 5);
        ctx.fillRect(bx + 34, base - 44, 60, 5);
      });

      // LAS CASETAS DEL PEAJE, con su techo rojo y su tranquera a rayas
      repetir(ctx, cam, 168, 0.5, (x, i) => {
        const bx = x + 16, base = 330;
        // la caseta
        ctx.fillStyle = "#e0d4bc";
        ctx.fillRect(bx, base - 46, 44, 46);
        ctx.fillStyle = "#c2264a";
        ctx.fillRect(bx - 5, base - 54, 54, 9);
        ctx.fillStyle = "rgba(127,176,204,.85)";
        ctx.fillRect(bx + 8, base - 38, 28, 20);
        // el semáforo del carril
        ctx.fillStyle = "#5c5c66";
        ctx.fillRect(bx + 52, base - 40, 3, 40);
        ctx.fillStyle = i % 2 ? "#3f8f55" : "#c2264a";
        ctx.fillRect(bx + 49, base - 46, 9, 8);
        // la tranquera, levantada o bajada según el carril
        ctx.save();
        ctx.translate(bx + 56, base - 22);
        ctx.rotate(i % 2 ? -0.9 : 0);
        for (let k = 0; k < 6; k++) {
          ctx.fillStyle = k % 2 ? "#c2264a" : "#f2f6ff";
          ctx.fillRect(k * 14, -3, 14, 6);
        }
        ctx.restore();
      });

      // la cola de buses y camiones esperando su turno
      repetir(ctx, cam, 196, 0.72, (x, i) => {
        const bx = x + 10, base = 358;
        const cols = ["#e8823c", "#2f6b8f", "#c2264a", "#3f8f55"];
        if (i % 2 === 0) {
          ctx.fillStyle = "#e8e2d2";                       // el bus
          ctx.fillRect(bx, base - 40, 128, 40);
          ctx.fillStyle = cols[i % 4];
          ctx.fillRect(bx, base - 26, 128, 8);
          ctx.fillStyle = "rgba(120,160,190,.55)";
          for (let k = 0; k < 5; k++) ctx.fillRect(bx + 9 + k * 23, base - 37, 16, 10);
        } else {
          ctx.fillStyle = "#8a7460";                       // el camión con su tolva
          ctx.fillRect(bx, base - 34, 84, 34);
          ctx.fillStyle = cols[(i + 1) % 4];
          ctx.fillRect(bx + 84, base - 28, 30, 28);
          ctx.fillStyle = "rgba(189,232,255,.5)";
          ctx.fillRect(bx + 90, base - 24, 17, 11);
        }
        ctx.fillStyle = "#1c1c26";
        for (const lx of [bx + 22, bx + 96]) {
          ctx.beginPath(); ctx.arc(lx, base, 8, 0, Math.PI * 2); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // el polvo de la carretera levantado por la cola de la mañana
      for (let i = 0; i < 22; i++) {
        const x = (i * 151 - t * 2.6) % 880 - 20;
        const y = 170 + ((i * 63) % 190) + Math.sin(t / 22 + i) * 8;
        ctx.fillStyle = `rgba(228,214,190,${(0.10 + 0.16 * Math.abs(Math.sin(t / 28 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 8, 2);
      }
    },
  },

  /* =========================================================
     COMAS — mediodía en La Balanza, con las fachadas pintadas de
     murales por el FITECA y los banderines cruzando de techo a
     techo. En la vereda hierve la olla común, con su fila y sus
     mesas largas: acá alguien pone plata para que el plato cueste
     menos, y la pregunta de siempre es quién se lleva el beneficio.
     ========================================================= */
  olla: {
    nombre: "Comas",
    cielo: [[0, "#3f95d4"], [0.44, "#8cc6e6"], [0.8, "#d8e6de"], [1, "#f0e0c4"]],
    suelo: { cara: "#a89878", borde: "#cdbd9a", tierra: "#6b6047", plataforma: "#7a3f8f", plataformaBorde: "#ffd166" },
    acento: "#e8823c",

    bichos: ["vale", "cucharon", "plato"],
    nombresBichos: ["El Vale del Que Recibe", "El Cucharón al Revés", "El Plato sin Pérdida"],
    jefe: "cocinera",
    nombreJefe: "La Cocinera del Reparto",

    fondo(ctx, cam, t) {
      // sol de mediodía, alto y franco
      ctx.fillStyle = "rgba(255,246,204,.22)";
      ctx.beginPath(); ctx.arc(596, 62, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,224,.96)";
      ctx.beginPath(); ctx.arc(596, 62, 26, 0, Math.PI * 2); ctx.fill();

      // los cerros del norte, apenas insinuados detrás del barrio
      repetir(ctx, cam, 540, 0.12, (x) => {
        ctx.fillStyle = "#a89a92";
        ctx.beginPath();
        ctx.moveTo(x - 90, 286);
        ctx.quadraticCurveTo(x + 130, 186, x + 340, 286);
        ctx.closePath(); ctx.fill();
      });

      // las casas del barrio, de dos y tres pisos, con sus MURALES del FITECA
      repetir(ctx, cam, 164, 0.42, (x, i) => {
        const bx = x + 10, base = 330, alto = 92 + ((i * 37) % 34);
        const fach = ["#e8c15a", "#e0562f", "#4fb0a8", "#d0486a", "#8a6ac4"];
        ctx.fillStyle = fach[i % 5];
        ctx.fillRect(bx, base - alto, 128, alto);
        ctx.fillStyle = "rgba(255,255,255,.28)";
        ctx.fillRect(bx, base - alto, 128, 6);
        // el mural: unas formas grandes y simples pintadas en la fachada
        ctx.fillStyle = ["#f2ead8", "#2b3550", "#ffd166"][i % 3];
        ctx.beginPath(); ctx.arc(bx + 40, base - alto + 44, 20, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = ["#2b3550", "#ffd166", "#f2ead8"][i % 3];
        ctx.beginPath();
        ctx.moveTo(bx + 74, base - alto + 62);
        ctx.lineTo(bx + 100, base - alto + 22);
        ctx.lineTo(bx + 118, base - alto + 62);
        ctx.closePath(); ctx.fill();
        // las ventanas y la puerta
        ctx.fillStyle = "rgba(60,80,100,.5)";
        ctx.fillRect(bx + 16, base - 52, 22, 20);
        ctx.fillRect(bx + 90, base - 52, 22, 20);
        ctx.fillStyle = "#5c4632";
        ctx.fillRect(bx + 52, base - 34, 26, 34);
      });

      // los banderines del FITECA cruzando la calle de techo a techo
      repetir(ctx, cam, 172, 0.6, (x) => {
        ctx.strokeStyle = "rgba(90,90,100,.45)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 214); ctx.quadraticCurveTo(x + 86, 246, x + 172, 214); ctx.stroke();
        const cols = ["#e0562f", "#e8c15a", "#4fb0a8", "#d0486a", "#8a6ac4", "#3f8f55"];
        for (let k = 1; k < 8; k++) {
          const p = k / 8, px = x + 172 * p, py = 214 + Math.sin(p * Math.PI) * 30;
          ctx.fillStyle = cols[k % 6];
          ctx.beginPath();
          ctx.moveTo(px - 6, py); ctx.lineTo(px + 6, py); ctx.lineTo(px, py + 14);
          ctx.closePath(); ctx.fill();
        }
      });

      // LA OLLA COMÚN en la vereda, con su fogón y su humo, y las mesas largas
      repetir(ctx, cam, 208, 0.78, (x, i) => {
        const bx = x + 16, base = 356;
        if (i % 2 === 0) {
          // el fogón de ladrillos y la olla encima, humeando
          ctx.fillStyle = "#a8623c";
          ctx.fillRect(bx, base - 20, 46, 20);
          ctx.fillStyle = "#e8823c";
          ctx.fillRect(bx + 6, base - 14, 34, 8);
          ctx.fillStyle = "#8f959c";                       // la olla
          ctx.beginPath();
          ctx.moveTo(bx - 2, base - 22);
          ctx.lineTo(bx + 48, base - 22);
          ctx.lineTo(bx + 42, base - 52);
          ctx.lineTo(bx + 4, base - 52);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#b8bcc4";
          ctx.fillRect(bx + 2, base - 56, 42, 5);
          for (let k = 0; k < 3; k++) {                    // el humo
            const hy = base - 62 - k * 12 + Math.sin(t / 18 + k + i) * 3;
            ctx.fillStyle = `rgba(236,240,244,${(0.34 - k * 0.09).toFixed(2)})`;
            ctx.beginPath(); ctx.arc(bx + 22 + Math.sin(t / 22 + k) * 6, hy, 7 + k * 3, 0, Math.PI * 2); ctx.fill();
          }
        } else {
          // la mesa larga con sus bancas y sus platos servidos
          ctx.fillStyle = "#a8763f";
          ctx.fillRect(bx, base - 26, 104, 6);
          ctx.fillStyle = "#7a5c3a";
          ctx.fillRect(bx + 8, base - 20, 4, 20); ctx.fillRect(bx + 92, base - 20, 4, 20);
          ctx.fillRect(bx - 6, base - 12, 116, 4);
          ctx.fillStyle = "#e8e2d2";
          for (let k = 0; k < 4; k++) ctx.fillRect(bx + 10 + k * 24, base - 31, 16, 5);
        }
      });
    },

    clima(ctx, t) {
      // el vaho tibio del mediodía sobre las ollas
      for (let i = 0; i < 18; i++) {
        const x = (i * 163 - t * 1.1) % 880 - 20;
        const y = 150 + ((i * 67) % 200) + Math.sin(t / 30 + i) * 10;
        ctx.fillStyle = `rgba(255,244,214,${(0.09 + 0.14 * Math.abs(Math.sin(t / 26 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 4, 3);
      }
    },
  },

  /* =========================================================
     RÍMAC — media tarde bajo el Puente de Piedra. Los arcos
     coloniales cruzando el río, las casonas de balcón al fondo y,
     debajo, la cachina: mantas en el piso, toldos improvisados y
     la cola de gente esperando lo que ya no se consigue en la
     tienda. Cuando el precio no puede subir, el mercado se muda
     abajo del puente.
     ========================================================= */
  bajopuente: {
    nombre: "Rímac",
    cielo: [[0, "#4a7ab0"], [0.42, "#8fb0cc"], [0.78, "#dcc8a8"], [1, "#eed8b0"]],
    suelo: { cara: "#9a9082", borde: "#c2b8a6", tierra: "#5e564a", plataforma: "#7a3f2e", plataformaBorde: "#ffd166" },
    acento: "#c2264a",

    bichos: ["manta", "estante", "cartel"],
    nombresBichos: ["La Manta del Precio Fijo", "El Estante Vacío", "El Cartel de los 200 Soles"],
    jefe: "revendedor",
    nombreJefe: "El Revendedor de Bajo el Puente",

    fondo(ctx, cam, t) {
      // el sol de la tarde, ya tibio
      ctx.fillStyle = "rgba(255,236,184,.20)";
      ctx.beginPath(); ctx.arc(196, 84, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,240,200,.9)";
      ctx.beginPath(); ctx.arc(196, 84, 26, 0, Math.PI * 2); ctx.fill();

      // las casonas del Rímac al otro lado del río, con sus balcones
      repetir(ctx, cam, 152, 0.22, (x, i) => {
        const bx = x + 10, base = 262, alto = 62 + ((i * 31) % 28);
        ctx.fillStyle = ["#d8c8a8", "#c9b894", "#e0d0b0", "#cbbfa0"][i % 4];
        ctx.fillRect(bx, base - alto, 118, alto);
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.fillRect(bx, base - alto, 118, 4);
        ctx.fillStyle = "#6b4a30";                          // el balcón de cajón
        ctx.fillRect(bx + 20, base - alto + 20, 78, 26);
        ctx.fillStyle = "rgba(232,177,60,.45)";
        for (let k = 0; k < 6; k++) ctx.fillRect(bx + 25 + k * 13, base - alto + 25, 6, 16);
      });

      // el río Rímac, corriendo entre las piedras
      ctx.fillStyle = "#6b7a6a";
      ctx.fillRect(0, 262, CFG.ANCHO_VISTA, 26);
      for (let i = 0; i < 30; i++) {
        const x = (i * 57 - (cam * 0.26)) % 880 - 30;
        ctx.fillStyle = "rgba(236,240,232,.35)";
        ctx.fillRect(x, 266 + ((i * 13) % 18), 14, 2);
      }
      ctx.fillStyle = "#8a8a80";
      for (let i = 0; i < 16; i++) {
        const x = (i * 101 - (cam * 0.26)) % 880 - 30;
        ctx.fillRect(x, 276 + ((i * 7) % 8), 10, 5);
      }

      // EL PUENTE DE PIEDRA: los arcos coloniales cruzando todo el nivel
      const yTab = 244;
      repetir(ctx, cam, 132, 0.4, (x) => {
        ctx.fillStyle = "#b0a894";                          // el pilar entre arco y arco
        ctx.fillRect(x, yTab, 30, 52);
        ctx.fillStyle = "#9a9282";                          // el arco de medio punto
        ctx.beginPath();
        ctx.moveTo(x + 30, yTab + 52);
        ctx.lineTo(x + 30, yTab + 26);
        ctx.arc(x + 81, yTab + 26, 51, Math.PI, 0);
        ctx.lineTo(x + 132, yTab + 52);
        ctx.lineTo(x + 120, yTab + 52);
        ctx.lineTo(x + 120, yTab + 26);
        ctx.arc(x + 81, yTab + 26, 39, 0, Math.PI, true);
        ctx.lineTo(x + 42, yTab + 52);
        ctx.closePath(); ctx.fill();
      });
      ctx.fillStyle = "#c2baa6";                            // el tablero del puente
      ctx.fillRect(0, yTab - 16, CFG.ANCHO_VISTA, 18);
      ctx.fillStyle = "#d8d0bc";
      ctx.fillRect(0, yTab - 16, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 44, 0.4, (x) => {                   // la baranda de piedra
        ctx.fillStyle = "#b0a894";
        ctx.fillRect(x + 6, yTab - 30, 7, 14);
        ctx.fillStyle = "#c2baa6";
        ctx.fillRect(x, yTab - 34, 44, 5);
      });

      // LA CACHINA: los toldos improvisados y las mantas en el piso
      repetir(ctx, cam, 126, 0.74, (x, i) => {
        const bx = x + 10, base = 356;
        // el toldo atado con sogas
        const cols = ["#c2264a", "#3f8f9d", "#e8c15a", "#5c3d6b"];
        ctx.fillStyle = "#8a8a90";
        ctx.fillRect(bx + 2, base - 42, 3, 42);
        ctx.fillRect(bx + 82, base - 42, 3, 42);
        ctx.fillStyle = cols[i % 4];
        ctx.beginPath();
        ctx.moveTo(bx, base - 46);
        ctx.lineTo(bx + 88, base - 46);
        ctx.lineTo(bx + 82, base - 34);
        ctx.lineTo(bx + 6, base - 34);
        ctx.closePath(); ctx.fill();
        // la manta en el piso, con las cosas encima
        ctx.fillStyle = cols[(i + 2) % 4];
        ctx.fillRect(bx + 4, base - 8, 80, 8);
        ctx.fillStyle = "rgba(0,0,0,.22)";
        ctx.fillRect(bx + 4, base - 3, 80, 3);
        for (let k = 0; k < 4; k++) {
          ctx.fillStyle = ["#e8dcc4", "#8a6a48", "#cfd6dc", "#e8823c"][(i + k) % 4];
          ctx.fillRect(bx + 10 + k * 18, base - 16, 12, 8);
        }
      });
    },

    clima(ctx, t) {
      // el polvo de la tarde bajo los arcos
      for (let i = 0; i < 20; i++) {
        const x = (i * 157 - t * 1.4) % 880 - 20;
        const y = 140 + ((i * 69) % 190) + Math.sin(t / 28 + i) * 9;
        ctx.fillStyle = `rgba(240,226,196,${(0.10 + 0.15 * Math.abs(Math.sin(t / 32 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 4, 3);
      }
    },
  },
  /* =========================================================
     ATE — Vitarte a primera hora. Los cerros secos encima, las
     naves de ladrillo con la chimenea ya humeando, la Carretera
     Central levantando polvo con los camiones de carga y, al pie
     del portón, la cola de obreros esperando que abran el turno.
     En este distrito se peleó el horario de ocho horas: acá se
     comparan las políticas mirando a quién dejan adentro.
     ========================================================= */
  fabrica: {
    nombre: "Ate",
    cielo: [[0, "#6f9bc4"], [0.4, "#a9c0d2"], [0.75, "#d8ccb4"], [1, "#e8dcc2"]],
    suelo: { cara: "#8a8f86", borde: "#b6bbb0", tierra: "#4a4a44", plataforma: "#2f3a48", plataformaBorde: "#ffd166" },
    acento: "#d8541f",

    bichos: ["reloj", "telar", "planilla"],
    nombresBichos: ["El Reloj Marcador de Vitarte", "El Telar de una Sola Trama", "La Planilla de un Solo Objetivo"],
    jefe: "ministro",
    nombreJefe: "El Ministro de las Dos Medidas",

    fondo(ctx, cam, t) {
      // el sol tempranero, tibio y todavía bajo
      ctx.fillStyle = "rgba(248,214,150,.18)";
      ctx.beginPath(); ctx.arc(168, 78, 64, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(252,228,170,.40)";
      ctx.beginPath(); ctx.arc(168, 78, 40, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,240,198,.92)";
      ctx.beginPath(); ctx.arc(168, 78, 24, 0, Math.PI * 2); ctx.fill();

      // los cerros secos que encajonan la Carretera Central
      repetir(ctx, cam, 540, 0.13, (x) => {
        ctx.fillStyle = "#9a8770";
        ctx.beginPath();
        ctx.moveTo(x - 70, 306);
        ctx.lineTo(x + 150, 168);
        ctx.lineTo(x + 350, 306);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 400, 0.22, (x) => {
        ctx.fillStyle = "#b09a80";
        ctx.beginPath();
        ctx.moveTo(x - 50, 312);
        ctx.lineTo(x + 110, 212);
        ctx.lineTo(x + 270, 312);
        ctx.closePath(); ctx.fill();
      });

      // las chimeneas de las fábricas, humeando desde temprano
      repetir(ctx, cam, 296, 0.34, (x, i) => {
        const bx = x + 52, base = 322, alto = 132 + ((i * 37) % 30);
        ctx.fillStyle = "#8e3b2a";                          // el fuste de ladrillo
        ctx.fillRect(bx, base - alto, 20, alto);
        ctx.fillStyle = "#a8543c";                          // los anillos claros
        for (let k = 1; k <= 4; k++) ctx.fillRect(bx, base - alto + k * 24, 20, 5);
        ctx.fillStyle = "#6e2c20";                          // la boca
        ctx.fillRect(bx - 3, base - alto - 6, 26, 8);
        // el humo saliendo, tres bocanadas que suben y se abren
        for (let k = 0; k < 3; k++) {
          const sube = ((t / 2.2 + k * 34 + i * 11) % 102);
          const r = 9 + sube * 0.17;
          ctx.fillStyle = `rgba(216,210,198,${(0.34 - sube / 340).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(bx + 10 + Math.sin((sube + k * 30) / 22) * 16, base - alto - 12 - sube, r, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // las naves de ladrillo, con techo de dos aguas y el ventanal del turno
      repetir(ctx, cam, 202, 0.54, (x, i) => {
        const bx = x + 16, base = 352, alto = 66 + ((i * 31) % 22);
        ctx.fillStyle = ["#9e4632", "#8e3b2a", "#a8543c", "#93402c"][i % 4];
        ctx.fillRect(bx, base - alto, 128, alto);
        ctx.fillStyle = "#6e2c20";                          // el zócalo oscuro
        ctx.fillRect(bx, base - 16, 128, 16);
        ctx.fillStyle = "#7f858c";                          // el techo de calamina a dos aguas
        ctx.beginPath();
        ctx.moveTo(bx - 6, base - alto);
        ctx.lineTo(bx + 64, base - alto - 20);
        ctx.lineTo(bx + 134, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(200,222,236,.62)";            // el ventanal corrido
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 12 + k * 24, base - alto + 16, 16, 20);
        ctx.fillStyle = "#4f7a5a";                          // el portón de carga
        ctx.fillRect(bx + 42, base - 44, 44, 28);
        ctx.fillStyle = "rgba(255,255,255,.14)";
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 45 + k * 9, base - 42, 3, 26);
      });

      // LA COLA DEL TURNO: los obreros al otro lado de la pista, esperando que abran
      repetir(ctx, cam, 236, 0.5, (x, i) => {
        const base = 356;
        for (let k = 0; k < 6; k++) {
          const ox = x + 18 + k * 13, alto = 17 + ((i + k) % 3) * 2;
          ctx.fillStyle = ["#3f5f7d", "#5c4b6b", "#2f4f4a", "#6b4a30", "#4a5a6b"][(i + k) % 5];
          ctx.fillRect(ox, base - alto, 7, alto);
          ctx.fillStyle = "#c9945c";                        // la cabeza
          ctx.fillRect(ox + 1, base - alto - 5, 5, 5);
          ctx.fillStyle = "#e8c15a";                        // el casco
          ctx.fillRect(ox, base - alto - 7, 7, 3);
        }
      });
      // LA CARRETERA CENTRAL: la pista con los camiones bajando a Lima
      ctx.fillStyle = "#5e5c58";
      ctx.fillRect(0, 356, CFG.ANCHO_VISTA, 26);
      ctx.fillStyle = "#6e6c66";
      ctx.fillRect(0, 356, CFG.ANCHO_VISTA, 3);
      for (let i = 0; i < 24; i++) {                        // la línea discontinua del centro
        const x = (i * 58 - (cam * 0.66)) % 900 - 40;
        ctx.fillStyle = "rgba(240,232,200,.50)";
        ctx.fillRect(x, 370, 24, 3);
      }
      repetir(ctx, cam, 268, 0.66, (x, i) => {
        const bx = x + 20, base = 380;
        ctx.fillStyle = ["#3f6f9d", "#c94f2e", "#e8a13c", "#3f8f6d"][i % 4];
        ctx.fillRect(bx, base - 26, 62, 22);                // la tolva
        ctx.fillStyle = "rgba(0,0,0,.20)";
        ctx.fillRect(bx, base - 10, 62, 6);
        ctx.fillStyle = "#d8d2c4";                          // la cabina
        ctx.fillRect(bx + 62, base - 30, 24, 26);
        ctx.fillStyle = "#2e3238";
        ctx.fillRect(bx + 68, base - 26, 14, 10);
        ctx.fillStyle = "#24242a";                          // las llantas
        ctx.fillRect(bx + 8, base - 6, 12, 8);
        ctx.fillRect(bx + 38, base - 6, 12, 8);
        ctx.fillRect(bx + 68, base - 6, 12, 8);
      });
      ctx.fillStyle = "#a49c8c";                            // la berma de tierra apisonada
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 6);

    },

    clima(ctx, t) {
      // el polvo que levanta la Carretera Central, cruzando de costado
      for (let i = 0; i < 24; i++) {
        const x = (i * 151 - t * 2.6) % 880 - 20;
        const y = 132 + ((i * 67) % 214) + Math.sin(t / 21 + i) * 8;
        ctx.fillStyle = `rgba(226,214,190,${(0.12 + 0.18 * Math.abs(Math.sin(t / 29 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 8, 2);
      }
    },
  },
  /* =========================================================
     TACNA — la ciudad heroica a media mañana, con ese sol seco
     del desierto. Los cerros pelados encajonando el valle, el
     Arco Parabólico en el Paseo Cívico, las palmeras de la
     Alameda Bolognesi y, al fondo de la avenida, la fila de
     colectivos a la frontera: acá basta que el precio se mueva
     un poquito para que todo el mundo cambie de decisión. Eso
     es elasticidad en vivo.
     ========================================================= */
  frontera: {
    nombre: "Tacna",
    cielo: [[0, "#3f86c4"], [0.4, "#8fb8d4"], [0.74, "#d8d0b8"], [1, "#e8ddc2"]],
    suelo: { cara: "#c2b494", borde: "#ded2b0", tierra: "#7a6e54", plataforma: "#3f5f4a", plataformaBorde: "#ffd166" },
    acento: "#c2264a",

    bichos: ["hito", "vagon", "aceituna"],
    nombresBichos: ["El Hito del Uno", "El Vagón de la Cantidad Fija", "La Aceituna sin Valor Absoluto"],
    jefe: "aduanero",
    nombreJefe: "El Aduanero de la Intervención",

    fondo(ctx, cam, t) {
      // el sol del desierto, blanco y sin una nube que lo tape
      ctx.fillStyle = "rgba(255,250,222,.24)";
      ctx.beginPath(); ctx.arc(186, 66, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,238,.96)";
      ctx.beginPath(); ctx.arc(186, 66, 26, 0, Math.PI * 2); ctx.fill();

      // los cerros pelados que encajonan el valle de Tacna
      repetir(ctx, cam, 500, 0.12, (x) => {
        ctx.fillStyle = "#a08d74";
        ctx.beginPath();
        ctx.moveTo(x - 90, 296);
        ctx.lineTo(x + 130, 178);
        ctx.lineTo(x + 340, 296);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 360, 0.22, (x) => {
        ctx.fillStyle = "#b8a68a";
        ctx.beginPath();
        ctx.moveTo(x - 60, 306);
        ctx.lineTo(x + 100, 224);
        ctx.lineTo(x + 260, 306);
        ctx.closePath(); ctx.fill();
      });

      // LOS HITOS de la línea de frontera, marchando por el desierto
      repetir(ctx, cam, 118, 0.3, (x) => {
        const bx = x + 20, base = 312;
        ctx.fillStyle = "#cfc4ac";
        ctx.fillRect(bx, base - 16, 7, 16);
        ctx.fillStyle = "#e8ddc2";
        ctx.fillRect(bx, base - 16, 7, 4);
      });

      // EL ARCO PARABÓLICO del Paseo Cívico, el monumento de la ciudad
      repetir(ctx, cam, 430, 0.4, (x) => {
        const bx = x + 110, base = 338, alto = 108, medio = 40;
        ctx.fillStyle = "#c9bca0";
        ctx.beginPath();
        ctx.moveTo(bx, base);                                 // pata izquierda
        ctx.lineTo(bx + 13, base);
        ctx.quadraticCurveTo(bx + 13, base - alto + 24, bx + medio, base - alto + 10);
        ctx.quadraticCurveTo(bx + 2 * medio - 13, base - alto + 24, bx + 2 * medio - 13, base);
        ctx.lineTo(bx + 2 * medio, base);                     // pata derecha
        ctx.quadraticCurveTo(bx + 2 * medio, base - alto, bx + medio, base - alto - 6);
        ctx.quadraticCurveTo(bx, base - alto, bx, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.28)";              // el filo iluminado
        ctx.fillRect(bx, base - 40, 5, 40);
        ctx.fillRect(bx + 2 * medio - 5, base - 40, 5, 40);
      });

      // LAS PALMERAS de la Alameda Bolognesi
      repetir(ctx, cam, 104, 0.55, (x, i) => {
        const bx = x + 16, base = 348, alto = 52 + ((i * 17) % 18);
        ctx.fillStyle = "#8a6a48";
        ctx.fillRect(bx, base - alto, 6, alto);
        ctx.fillStyle = ["#3f8f5a", "#4a9a62", "#367048"][i % 3];
        for (let k = 0; k < 6; k++) {
          const ang = Math.PI + (k * Math.PI) / 5;
          ctx.beginPath();
          ctx.moveTo(bx + 3, base - alto);
          ctx.quadraticCurveTo(bx + 3 + Math.cos(ang) * 18, base - alto - 12, bx + 3 + Math.cos(ang) * 30, base - alto + 4 + Math.abs(Math.sin(ang)) * 7);
          ctx.lineTo(bx + 3, base - alto + 4);
          ctx.closePath(); ctx.fill();
        }
      });

      // LA AVENIDA con la fila de colectivos esperando pasajeros para la frontera
      ctx.fillStyle = "#6e675c";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#7e776a";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 3);
      for (let i = 0; i < 26; i++) {
        const x = (i * 57 - (cam * 0.62)) % 900 - 40;
        ctx.fillStyle = "rgba(240,232,200,.42)";
        ctx.fillRect(x, 368, 22, 3);
      }
      repetir(ctx, cam, 146, 0.72, (x, i) => {
        const bx = x + 18, base = 372;
        const col = ["#e8c15a", "#d8d2c4", "#e8823c", "#9fc4d8"][i % 4];
        ctx.fillStyle = col;                                  // la carrocería
        ctx.fillRect(bx, base - 18, 64, 14);
        ctx.fillStyle = col;
        ctx.fillRect(bx + 12, base - 27, 38, 10);             // la cabina
        ctx.fillStyle = "rgba(120,170,200,.70)";              // las lunas
        ctx.fillRect(bx + 16, base - 25, 14, 7);
        ctx.fillRect(bx + 33, base - 25, 14, 7);
        ctx.fillStyle = "#24242a";                            // las llantas
        ctx.fillRect(bx + 8, base - 6, 12, 7);
        ctx.fillRect(bx + 44, base - 6, 12, 7);
        ctx.fillStyle = "#c2264a";                            // el cartelito de destino
        ctx.fillRect(bx + 24, base - 31, 16, 5);
      });
      ctx.fillStyle = "#a89a7c";                              // la berma de tierra
      ctx.fillRect(0, 378, CFG.ANCHO_VISTA, 6);
    },

    clima(ctx, t) {
      // el calor del desierto, temblando sobre el asfalto
      for (let i = 0; i < 22; i++) {
        const x = (i * 151 - t * 1.9) % 880 - 20;
        const y = 120 + ((i * 71) % 200) + Math.sin(t / 20 + i) * 9;
        ctx.fillStyle = `rgba(250,238,204,${(0.10 + 0.14 * Math.abs(Math.sin(t / 28 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 9, 2);
      }
    },
  },
  /* =========================================================
     AREQUIPA — la Ciudad Blanca a media mañana, con ese cielo
     azul que no se ve en ningún otro lado. El Misti nevado al
     fondo, los arcos de sillar de la plaza, los campanarios de
     la Catedral y, más acá, la picantería con sus ollas de barro
     humeando bajo la parra. Te sientas con lo que tienes en el
     bolsillo y eliges: eso es todo este capítulo.
     ========================================================= */
  sillar: {
    nombre: "Arequipa",
    cielo: [[0, "#1560b0"], [0.38, "#5b9ad8"], [0.74, "#b8d4e4"], [1, "#e4e2d4"]],
    suelo: { cara: "#cfc8b8", borde: "#ece6d8", tierra: "#6e6858", plataforma: "#8a5a2e", plataformaBorde: "#ffd166" },
    acento: "#c2264a",

    bichos: ["rocoto", "sillar", "camaron"],
    nombresBichos: ["El Rocoto que No se Sacia", "El Sillar Torcido", "El Camarón de la Pendiente"],
    jefe: "picantera",
    nombreJefe: "La Picantera de las Dos Canastas",

    fondo(ctx, cam, t) {
      // el sol de la sierra, chiquito y duro
      ctx.fillStyle = "rgba(255,250,226,.22)";
      ctx.beginPath(); ctx.arc(628, 58, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,240,.97)";
      ctx.beginPath(); ctx.arc(628, 58, 24, 0, Math.PI * 2); ctx.fill();

      // EL MISTI y sus hermanos, nevados al fondo
      repetir(ctx, cam, 600, 0.1, (x, i) => {
        const bx = x + 70, base = 288, alto = 160 + ((i * 47) % 30);
        ctx.fillStyle = "#7d7f92";
        ctx.beginPath();
        ctx.moveTo(bx - 150, base);
        ctx.lineTo(bx, base - alto);
        ctx.lineTo(bx + 160, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#f4f6fa";                            // la nieve de la cumbre
        ctx.beginPath();
        ctx.moveTo(bx - 30, base - alto + 32);
        ctx.lineTo(bx, base - alto);
        ctx.lineTo(bx + 32, base - alto + 32);
        ctx.lineTo(bx + 12, base - alto + 24);
        ctx.lineTo(bx, base - alto + 36);
        ctx.lineTo(bx - 12, base - alto + 22);
        ctx.closePath(); ctx.fill();
      });

      // LA CATEDRAL: los dos campanarios sobre el perfil de la ciudad
      repetir(ctx, cam, 470, 0.26, (x) => {
        const bx = x + 90, base = 318;
        ctx.fillStyle = "#e4dcc8";                            // el cuerpo
        ctx.fillRect(bx, base - 58, 168, 58);
        ctx.fillStyle = "#d4ccb4";
        ctx.fillRect(bx, base - 58, 168, 5);
        for (const tx of [bx - 6, bx + 150]) {                // los dos campanarios
          ctx.fillStyle = "#eee6d2";
          ctx.fillRect(tx, base - 96, 24, 96);
          ctx.fillStyle = "#cfc4a8";
          ctx.beginPath();
          ctx.moveTo(tx - 4, base - 96);
          ctx.lineTo(tx + 12, base - 112);
          ctx.lineTo(tx + 28, base - 96);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(90,80,60,.40)";
          ctx.fillRect(tx + 8, base - 88, 8, 12);
        }
        ctx.fillStyle = "rgba(90,80,60,.35)";                 // las ventanas del frontis
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 22 + k * 28, base - 44, 12, 18);
      });

      // LOS ARCOS DE SILLAR de los portales de la plaza
      repetir(ctx, cam, 104, 0.46, (x) => {
        const bx = x + 6, base = 356, alto = 48;
        ctx.fillStyle = "#e8e0cc";
        ctx.fillRect(bx, base - alto, 92, alto);
        ctx.fillStyle = "#d8cfb8";
        ctx.fillRect(bx, base - alto, 92, 5);
        ctx.fillStyle = "#b6ab90";                            // el arco de medio punto
        ctx.beginPath();
        ctx.moveTo(bx + 18, base);
        ctx.lineTo(bx + 18, base - 20);
        ctx.arc(bx + 46, base - 20, 28, Math.PI, 0);
        ctx.lineTo(bx + 74, base);
        ctx.lineTo(bx + 64, base);
        ctx.lineTo(bx + 64, base - 20);
        ctx.arc(bx + 46, base - 20, 18, 0, Math.PI, true);
        ctx.lineTo(bx + 28, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.30)";              // el sillar iluminado
        ctx.fillRect(bx, base - alto + 6, 92, 3);
      });

      // LA PICANTERÍA: la parra, las ollas de barro y las mesas largas
      ctx.fillStyle = "#d6cdb6";                              // el patio empedrado
      ctx.fillRect(0, 356, CFG.ANCHO_VISTA, 28);
      for (let i = 0; i < 30; i++) {
        const x = (i * 53 - (cam * 0.6)) % 900 - 40;
        ctx.fillStyle = "rgba(150,140,118,.35)";
        ctx.fillRect(x, 362 + ((i * 11) % 14), 9, 4);
      }
      repetir(ctx, cam, 168, 0.7, (x, i) => {
        const bx = x + 12, base = 378;
        // la parra sobre el patio, con sus racimos
        ctx.fillStyle = "#6b4a30";
        ctx.fillRect(bx + 4, base - 34, 4, 34);
        ctx.fillRect(bx + 104, base - 34, 4, 34);
        ctx.fillStyle = "#3f7a4a";
        ctx.fillRect(bx, base - 38, 112, 7);
        for (let k = 0; k < 6; k++) {
          ctx.fillStyle = k % 2 ? "#5c3d6b" : "#3f8f5a";
          ctx.fillRect(bx + 10 + k * 18, base - 31, 7, 8);
        }
        // las ollas de barro humeando
        for (let k = 0; k < 2; k++) {
          const ox = bx + 22 + k * 52;
          ctx.fillStyle = "#8a5a3c";
          ctx.beginPath(); ctx.arc(ox + 10, base - 8, 11, Math.PI, 0); ctx.fill();
          ctx.fillRect(ox - 1, base - 8, 22, 8);
          ctx.fillStyle = "#6e4630";
          ctx.fillRect(ox - 3, base - 10, 26, 4);
          const sube = ((t / 2.8 + k * 26 + i * 7) % 54);
          ctx.fillStyle = `rgba(228,226,214,${(0.30 - sube / 200).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(ox + 10 + Math.sin((sube + k * 18) / 13) * 6, base - 22 - sube, 4 + sube * 0.11, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.fillStyle = "#b6ab90";                              // el sardinel del patio
      ctx.fillRect(0, 378, CFG.ANCHO_VISTA, 6);
    },

    clima(ctx, t) {
      // el aire seco y transparente de los 2 300 metros
      for (let i = 0; i < 18; i++) {
        const x = (i * 163 - t * 1.1) % 880 - 20;
        const y = 100 + ((i * 73) % 210) + Math.sin(t / 26 + i) * 7;
        ctx.fillStyle = `rgba(252,246,226,${(0.08 + 0.11 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 6, 3);
      }
    },
  },
  /* =========================================================
     PUNO — el Titicaca a media mañana, a 3 800 metros, con ese
     azul que parece pintado. Los cerros del altiplano al fondo,
     las islas flotantes de los Uros amarradas sobre el agua, las
     balsas de totora con su cabeza de puma y los totorales
     meciéndose en la orilla. Una isla de totora flota JUSTO en
     el punto donde el junco toca el agua: ni un dedo más arriba
     ni más abajo. La canasta óptima es igualita.
     ========================================================= */
  totora: {
    nombre: "Puno",
    cielo: [[0, "#0f5ba8"], [0.38, "#4f92cc"], [0.72, "#b0cfe0"], [1, "#dce4d8"]],
    suelo: { cara: "#c2a85c", borde: "#e0c878", tierra: "#7a6430", plataforma: "#8a5a2e", plataformaBorde: "#f0c341" },
    acento: "#c2264a",

    bichos: ["siku", "diablo", "chullo"],
    nombresBichos: ["El Siku que Toca Dos Veces", "El Diablo de los Cuernos Disparejos", "El Chullo del Sol Gastado"],
    jefe: "tejedor",
    nombreJefe: "El Tejedor de Taquile",

    fondo(ctx, cam, t) {
      // el sol del altiplano, chiquito y blanquísimo
      ctx.fillStyle = "rgba(255,252,236,.20)";
      ctx.beginPath(); ctx.arc(612, 60, 52, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,254,246,.98)";
      ctx.beginPath(); ctx.arc(612, 60, 22, 0, Math.PI * 2); ctx.fill();

      // LOS CERROS DEL ALTIPLANO, secos y redondeados
      repetir(ctx, cam, 540, 0.11, (x, i) => {
        const bx = x + 60, base = 268, alto = 84 + ((i * 41) % 34);
        ctx.fillStyle = "#8a8f7e";
        ctx.beginPath();
        ctx.moveTo(bx - 160, base);
        ctx.quadraticCurveTo(bx, base - alto, bx + 170, base);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 380, 0.2, (x, i) => {
        const bx = x + 40, base = 278, alto = 52 + ((i * 29) % 24);
        ctx.fillStyle = "#9a9c86";
        ctx.beginPath();
        ctx.moveTo(bx - 120, base);
        ctx.quadraticCurveTo(bx, base - alto, bx + 130, base);
        ctx.closePath(); ctx.fill();
      });

      // EL LAGO TITICACA, azul profundo hasta el horizonte
      ctx.fillStyle = "#15619e";
      ctx.fillRect(0, 276, CFG.ANCHO_VISTA, 84);
      ctx.fillStyle = "#1f74b6";
      ctx.fillRect(0, 276, CFG.ANCHO_VISTA, 14);
      for (let i = 0; i < 36; i++) {                          // el brillo sobre el agua
        const x = (i * 49 - (cam * 0.18)) % 900 - 40;
        const y = 292 + ((i * 31) % 60);
        ctx.fillStyle = "rgba(226,240,248,.32)";
        ctx.fillRect(x, y + Math.sin(t / 24 + i) * 2, 15, 2);
      }

      // LAS ISLAS FLOTANTES DE LOS UROS, con sus casitas de totora
      repetir(ctx, cam, 232, 0.34, (x, i) => {
        const bx = x + 20, base = 318;
        ctx.fillStyle = "#c9a94e";                            // la plataforma de totora
        ctx.fillRect(bx, base - 9, 118, 12);
        ctx.fillStyle = "#e0c878";
        ctx.fillRect(bx, base - 9, 118, 3);
        ctx.fillStyle = "rgba(20,70,120,.35)";                // el reflejo en el lago
        ctx.fillRect(bx + 6, base + 3, 106, 3);
        for (let k = 0; k < 2; k++) {                         // las casitas cónicas
          const cx = bx + 22 + k * 52;
          ctx.fillStyle = "#b69434";
          ctx.beginPath();
          ctx.moveTo(cx - 14, base - 9);
          ctx.lineTo(cx, base - 34);
          ctx.lineTo(cx + 14, base - 9);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(60,40,15,.45)";
          ctx.fillRect(cx - 4, base - 20, 8, 11);
        }
      });

      // LAS BALSAS DE TOTORA navegando, con su cabeza de puma
      repetir(ctx, cam, 306, 0.48, (x, i) => {
        const bx = x + 40, base = 346;
        ctx.fillStyle = "#d8b45c";
        ctx.beginPath();
        ctx.moveTo(bx, base);
        ctx.quadraticCurveTo(bx + 34, base - 14, bx + 70, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#c9a94e";                            // la proa levantada
        ctx.beginPath();
        ctx.moveTo(bx + 62, base - 4);
        ctx.lineTo(bx + 78, base - 26);
        ctx.lineTo(bx + 70, base - 4);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#3b2a1a";                            // el ojito del puma
        ctx.fillRect(bx + 72, base - 22, 3, 3);
        ctx.fillStyle = "rgba(20,70,120,.30)";
        ctx.fillRect(bx + 6, base + 2, 60, 3);
      });

      // LA ORILLA: el totoral meciéndose y el camino de junco seco
      ctx.fillStyle = "#c2a85c";
      ctx.fillRect(0, 358, CFG.ANCHO_VISTA, 26);
      ctx.fillStyle = "#e0c878";
      ctx.fillRect(0, 358, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 112, 0.72, (x, i) => {
        const bx = x + 10, base = 366;
        for (let k = 0; k < 5; k++) {                          // los juncos del totoral
          const jx = bx + k * 9, alto = 12 + ((i + k) % 4) * 4;
          ctx.fillStyle = ["#6f7a2c", "#84812f", "#5e6a26"][(i + k) % 3];
          ctx.fillRect(jx, base - alto, 3, alto);
          ctx.fillRect(jx - 1 + Math.round(Math.sin(t / 30 + k) * 1), base - alto - 5, 3, 6);
        }
      });
      ctx.fillStyle = "#a8903e";
      ctx.fillRect(0, 378, CFG.ANCHO_VISTA, 6);
    },

    clima(ctx, t) {
      // el aire finito del altiplano, que brilla a contraluz
      for (let i = 0; i < 20; i++) {
        const x = (i * 149 - t * 1.4) % 880 - 20;
        const y = 90 + ((i * 67) % 200) + Math.sin(t / 25 + i) * 8;
        ctx.fillStyle = `rgba(240,248,252,${(0.09 + 0.12 * Math.abs(Math.sin(t / 31 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 5, 3);
      }
    },
  },
  /* =========================================================
     AYACUCHO — la Plaza de Armas a media mañana, con los cerros
     secos de Huamanga al fondo, los portales de arquería blanca,
     los campanarios de las iglesias de cal y los techos de teja.
     Acá se baila la danza de tijeras, que es el calce del nivel:
     UNA hoja sola no suena. Recién suena con las DOS.
     OJO: el fondo lleva arquerías y campanarios, pero NINGÚN
     retablo, arpa ni cirio sueltos, que esos son los bichos.
     ========================================================= */
  tijeras: {
    nombre: "Ayacucho",
    cielo: [[0, "#2f7ec4"], [0.4, "#7db0d8"], [0.76, "#c4cfd2"], [1, "#ddd6c4"]],
    suelo: { cara: "#9a8a74", borde: "#b8a992", tierra: "#5f5346", plataforma: "#7a4a30", plataformaBorde: "#e8c15a" },
    acento: "#c2264a",

    bichos: ["arpa", "retablo", "huamanga", "arco", "cirio"],
    nombresBichos: [
      "El Arpa sin su Violín",
      "El Retablo que Busca la Tangencia",
      "La Piedra de Huamanga que No Cruza",
      "El Arco del Bien Más Barato",
      "El Cirio del Eje Cambiado",
    ],
    andares: ["veloz", "guardia", "salta", "patrulla", "vuela"],
    jefe: "danzante",
    nombreJefe: "El Danzante de Tijeras",

    fondo(ctx, cam, t) {
      // el sol serrano, chiquito y muy blanco
      ctx.fillStyle = "rgba(255,250,232,.20)";
      ctx.beginPath(); ctx.arc(196, 58, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,244,.96)";
      ctx.beginPath(); ctx.arc(196, 58, 23, 0, Math.PI * 2); ctx.fill();

      // LOS CERROS SECOS DE HUAMANGA, dos capas
      repetir(ctx, cam, 520, 0.10, (x, i) => {
        const bx = x + 40, base = 256, alto = 80 + ((i * 43) % 32);
        ctx.fillStyle = "#8f8a6e";
        ctx.beginPath();
        ctx.moveTo(bx - 160, base);
        ctx.quadraticCurveTo(bx - 20, base - alto, bx + 80, base - alto + 26);
        ctx.quadraticCurveTo(bx + 140, base - 6, bx + 180, base);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 370, 0.19, (x, i) => {
        const bx = x + 30, base = 274, alto = 44 + ((i * 29) % 20);
        ctx.fillStyle = "#9d9679";
        ctx.beginPath();
        ctx.moveTo(bx - 120, base);
        ctx.quadraticCurveTo(bx, base - alto, bx + 130, base);
        ctx.closePath(); ctx.fill();
      });
      ctx.fillStyle = "#a89e84";
      ctx.fillRect(0, 270, CFG.ANCHO_VISTA, 22);

      // LAS IGLESIAS DE CAL, con sus dos campanarios y la teja
      repetir(ctx, cam, 430, 0.30, (x, i) => {
        const bx = x + 40, base = 330, alto = 46 + ((i * 31) % 16);
        ctx.fillStyle = "#ece4d4";                              // el cuerpo encalado
        ctx.fillRect(bx, base - alto, 150, alto);
        for (let k = 0; k < 2; k++) {                           // los campanarios
          const tx = bx + (k ? 118 : 4);
          ctx.fillStyle = "#ece4d4";
          ctx.fillRect(tx, base - alto - 34, 28, 34);
          ctx.fillStyle = "#b5462c";                            // la teja de la torre
          ctx.beginPath();
          ctx.moveTo(tx - 5, base - alto - 34);
          ctx.lineTo(tx + 14, base - alto - 50);
          ctx.lineTo(tx + 33, base - alto - 34);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(70,60,44,.42)";                 // el vano de la campana
          ctx.fillRect(tx + 9, base - alto - 26, 10, 14);
        }
        ctx.fillStyle = "#b5462c";                              // la teja del cuerpo
        ctx.fillRect(bx - 4, base - alto - 9, 158, 9);
        ctx.fillStyle = "rgba(70,60,44,.34)";                   // la portada y sus ventanas
        ctx.fillRect(bx + 63, base - 26, 24, 26);
        ctx.fillRect(bx + 26, base - alto + 14, 14, 16);
        ctx.fillRect(bx + 110, base - alto + 14, 14, 16);
      });

      // LOS PORTALES DE LA PLAZA: la arquería blanca corrida
      repetir(ctx, cam, 244, 0.50, (x, i) => {
        const bx = x, base = 362, alto = 44;
        ctx.fillStyle = "#e4dbc9";
        ctx.fillRect(bx, base - alto, 228, alto);
        ctx.fillStyle = "#b5462c";
        ctx.fillRect(bx - 4, base - alto - 8, 236, 8);
        for (let k = 0; k < 6; k++) {                           // los arcos
          const ax = bx + 12 + k * 36;
          ctx.fillStyle = "rgba(84,70,52,.40)";
          ctx.beginPath();
          ctx.moveTo(ax, base);
          ctx.lineTo(ax, base - 20);
          ctx.quadraticCurveTo(ax + 11, base - 36, ax + 22, base - 20);
          ctx.lineTo(ax + 22, base);
          ctx.closePath(); ctx.fill();
        }
      });

      // LA VEREDA DE PIEDRA y las tunas de la orilla
      ctx.fillStyle = "#b3a68e";
      ctx.fillRect(0, 362, CFG.ANCHO_VISTA, 22);
      ctx.fillStyle = "#c6baa2";
      ctx.fillRect(0, 362, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 118, 0.74, (x, i) => {
        const bx = x + 14, base = 380;
        if (i % 2 === 0) {
          ctx.fillStyle = "#4f7340";                            // la tuna
          ctx.beginPath(); ctx.ellipse(bx + 5, base - 12, 7, 11, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(bx - 4, base - 20, 5, 8, 0.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#c2264a";
          ctx.fillRect(bx + 3, base - 24, 4, 4);
        } else {
          ctx.fillStyle = ["#8f8471", "#7d7362", "#9a8f79"][i % 3];   // los cantos rodados
          ctx.fillRect(bx, base - 5, 12, 5);
          ctx.fillRect(bx + 3, base - 8, 6, 3);
        }
      });
      ctx.fillStyle = "#a2957d";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el aire seco de la sierra, con polvillo que brilla a contraluz
      for (let i = 0; i < 22; i++) {
        const x = (i * 131 - t * 1.1) % 880 - 20;
        const y = 110 + ((i * 59) % 230) + Math.sin(t / 26 + i) * 7;
        ctx.fillStyle = `rgba(250,244,224,${(0.06 + 0.11 * Math.abs(Math.sin(t / 29 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 6, 3);
      }
    },
  },
  /* =========================================================
     HUANCAYO — el valle del Mantaro un domingo por la mañana,
     con las chacras acolchadas de verde y ocre trepando el
     cerro, los eucaliptos, el tejado colonial y la Feria
     Dominical de la Calle Real, que se estira por kilómetros.
     El calce del nivel: acá hay de todo y hay que saber elegir.
     OJO: nada de mates, papas, trenes, torres de arcilla ni
     truchas en el fondo — esos son los bichos. Y los toldos van
     apagados a propósito, porque los colores vivos son de ellos.
     ========================================================= */
  mantaro: {
    nombre: "Huancayo",
    cielo: [[0, "#2a72b8"], [0.42, "#79aad4"], [0.78, "#bcd0cc"], [1, "#d8d6be"]],
    suelo: { cara: "#9c8a5e", borde: "#bda878", tierra: "#5e4e34", plataforma: "#4a6b3a", plataformaBorde: "#e8c15a" },
    acento: "#c2265e",

    bichos: ["mate", "papa", "tren", "torre", "trucha"],
    nombresBichos: [
      "El Mate a Medio Grabar",
      "La Papa de la Recetita Cambiada",
      "El Tren Macho sin Rumbo",
      "La Torre de las Dos Utilidades",
      "La Trucha del Empate",
    ],
    andares: ["guardia", "patrulla", "veloz", "salta", "vuela"],
    jefe: "caserita",
    nombreJefe: "La Caserita de la Calle Real",

    fondo(ctx, cam, t) {
      // el sol del valle, alto y limpio
      ctx.fillStyle = "rgba(255,250,230,.20)";
      ctx.beginPath(); ctx.arc(618, 56, 56, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,242,.96)";
      ctx.beginPath(); ctx.arc(618, 56, 24, 0, Math.PI * 2); ctx.fill();

      // LOS CERROS DEL VALLE, dos capas
      repetir(ctx, cam, 540, 0.09, (x, i) => {
        const bx = x + 40, base = 250, alto = 86 + ((i * 41) % 34);
        ctx.fillStyle = "#6f7d62";
        ctx.beginPath();
        ctx.moveTo(bx - 170, base);
        ctx.quadraticCurveTo(bx - 30, base - alto, bx + 70, base - alto + 22);
        ctx.quadraticCurveTo(bx + 140, base - 8, bx + 190, base);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 380, 0.17, (x, i) => {
        const bx = x + 30, base = 268, alto = 48 + ((i * 29) % 22);
        ctx.fillStyle = "#7f8c6c";
        ctx.beginPath();
        ctx.moveTo(bx - 130, base);
        ctx.quadraticCurveTo(bx, base - alto, bx + 140, base);
        ctx.closePath(); ctx.fill();
      });

      // LAS CHACRAS: el acolchado de parcelas del Mantaro, trepando el cerro
      repetir(ctx, cam, 92, 0.26, (x, i) => {
        const bx = x, base = 296;
        const tonos = ["#7d9448", "#9aa85a", "#6e8a42", "#b0a860", "#86994c"];
        for (let k = 0; k < 3; k++) {
          ctx.fillStyle = tonos[(i + k * 2) % tonos.length];
          ctx.fillRect(bx, base - 34 + k * 12, 94, 12);
        }
        ctx.strokeStyle = "rgba(80,74,48,.28)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(bx, base - 34); ctx.lineTo(bx, base + 2); ctx.stroke();
      });
      // el llano del valle, que baja sin cortes hasta la calle: si queda un hueco
      // acá, se asoma el cielo y el fondo parece tener un lago
      ctx.fillStyle = "#8d9a56";
      ctx.fillRect(0, 296, CFG.ANCHO_VISTA, 22);
      ctx.fillStyle = "#96975a";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 26);
      ctx.fillStyle = "#a09159";
      ctx.fillRect(0, 344, CFG.ANCHO_VISTA, 38);

      // EL TEJADO COLONIAL de la Calle Real
      repetir(ctx, cam, 262, 0.40, (x, i) => {
        const bx = x + 20, base = 348, alto = 50 + ((i * 33) % 18);
        ctx.fillStyle = "#e0d6c0";
        ctx.fillRect(bx, base - alto, 160, alto);
        ctx.fillStyle = "#a8462c";                              // la teja
        ctx.fillRect(bx - 6, base - alto - 10, 172, 10);
        ctx.fillStyle = "rgba(70,58,40,.34)";                   // balcones y ventanas
        for (let k = 0; k < 3; k++) ctx.fillRect(bx + 16 + k * 48, base - alto + 14, 26, 18);
        ctx.fillStyle = "#6b4a2e";
        ctx.fillRect(bx + 12, base - alto + 38, 136, 5);
      });

      // LOS PUESTOS DE LA FERIA, con sus toldos apagados y sus cajones
      repetir(ctx, cam, 132, 0.66, (x, i) => {
        const bx = x + 12, base = 376;
        ctx.fillStyle = ["#6f5a3a", "#4f6155", "#7a5540"][i % 3];   // toldos a propósito apagados
        ctx.fillRect(bx, base - 28, 60, 8);
        ctx.fillStyle = "rgba(0,0,0,.20)";
        ctx.fillRect(bx, base - 21, 60, 3);
        ctx.fillStyle = "#5a4630";
        ctx.fillRect(bx + 2, base - 20, 4, 20);
        ctx.fillRect(bx + 54, base - 20, 4, 20);
        ctx.fillStyle = "#4a3a26";                              // la mesa del puesto
        ctx.fillRect(bx + 8, base - 13, 44, 6);
        ctx.fillStyle = "rgba(200,180,130,.30)";
        ctx.fillRect(bx + 8, base - 13, 44, 2);
      });

      // LOS EUCALIPTOS de la orilla del camino
      repetir(ctx, cam, 178, 0.80, (x, i) => {
        const bx = x + 30, base = 382;
        ctx.fillStyle = "#6b5a44";
        ctx.fillRect(bx, base - 44, 5, 44);
        ctx.fillStyle = ["#4f7340", "#5c8049", "#456a38"][i % 3];
        ctx.beginPath(); ctx.ellipse(bx + 2, base - 52, 13, 20, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx - 8, base - 40, 8, 13, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + 12, base - 42, 8, 14, -0.4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#a5935f";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el sol del domingo entrando entre los eucaliptos
      for (let i = 0; i < 20; i++) {
        const x = (i * 143 - t * 0.9) % 880 - 20;
        const y = 120 + ((i * 63) % 220) + Math.sin(t / 28 + i) * 8;
        ctx.fillStyle = `rgba(252,246,222,${(0.05 + 0.10 * Math.abs(Math.sin(t / 31 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 7, 3);
      }
    },
  },
  /* =========================================================
     PARÍS — la primera parada fuera del Perú. Un muelle del Sena a
     media mañana: la Torre Eiffel asomando por encima de los techos
     de zinc, la hilera haussmaniana de piedra clara, el río con su
     puente de arcos, los plátanos podados en cuadro y la
     boulangerie de la esquina con su toldo. Acá el horno no crece:
     por más panaderos que metas, siguen siendo los mismos hornos.
     OJO 1: el fondo no lleva sacos de harina, cofres, boinas,
     croissants ni gárgolas sueltas — esos son los bichos.
     OJO 2: el plano del suelo baja SIN CORTES desde los edificios
     hasta la vereda. Si queda un hueco, se asoma el cielo y el
     fondo parece tener un lago.
     OJO 3: de la torre se ve del primer piso para arriba, que es lo
     que se ve de verdad desde cualquier vereda. Si los edificios
     suben, hay que subir también los pisos de la torre o queda
     pareciendo el campanario de una iglesia.
     ========================================================= */
  sena: {
    nombre: "París",
    cielo: [[0, "#6d9bc9"], [0.4, "#a6bfd2"], [0.76, "#ccd0cb"], [1, "#e0d9c8"]],
    suelo: { cara: "#a89e8c", borde: "#c4bba8", tierra: "#574f44", plataforma: "#5a6b74", plataformaBorde: "#e8c15a" },
    acento: "#c2264a",

    bichos: ["harina", "cofre", "boina", "croissant", "gargola"],
    nombresBichos: [
      "El Saco de Harina Confundido",
      "El Cofre que se Cree Capital",
      "La Boina del Más Capacitado",
      "El Croissant del Primer Tramo",
      "La Gárgola del Qmáx",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "chef",
    nombreJefe: "El Chef del Horno Lleno",

    fondo(ctx, cam, t) {
      // el sol pálido del norte, tibio y detrás de una nube fina
      ctx.fillStyle = "rgba(255,244,214,.26)";
      ctx.beginPath(); ctx.arc(642, 56, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,249,228,.92)";
      ctx.beginPath(); ctx.arc(642, 56, 25, 0, Math.PI * 2); ctx.fill();

      // LA TORRE EIFFEL, lejísimos, del primer piso para arriba
      repetir(ctx, cam, 1100, 0.07, (x, i) => {
        const bx = x + 240, base = 252;
        ctx.fillStyle = "#6f7682";
        ctx.beginPath();
        ctx.moveTo(bx - 56, base);                                  // pata izquierda, por fuera
        ctx.quadraticCurveTo(bx - 34, base - 34, bx - 24, base - 58);
        ctx.lineTo(bx - 12, base - 112);
        ctx.lineTo(bx - 5, base - 166);
        ctx.lineTo(bx - 3, base - 204);                             // la aguja
        ctx.lineTo(bx + 3, base - 204);
        ctx.lineTo(bx + 5, base - 166);
        ctx.lineTo(bx + 12, base - 112);
        ctx.lineTo(bx + 24, base - 58);
        ctx.quadraticCurveTo(bx + 34, base - 34, bx + 56, base);
        ctx.lineTo(bx + 36, base);                                  // el hueco del arco de abajo
        ctx.quadraticCurveTo(bx + 20, base - 30, bx + 13, base - 58);
        ctx.lineTo(bx - 13, base - 58);
        ctx.quadraticCurveTo(bx - 20, base - 30, bx - 36, base);
        ctx.closePath(); ctx.fill();
        ctx.fillRect(bx - 52, base - 62, 104, 6);                   // primer piso
        ctx.fillRect(bx - 28, base - 116, 56, 5);                   // segundo piso
        ctx.fillRect(bx - 13, base - 170, 26, 4);                   // la cima
      });

      // LA HILERA HAUSSMANIANA: piedra clara, techo de zinc y buhardillas
      repetir(ctx, cam, 232, 0.22, (x, i) => {
        const bx = x + 10, base = 306, alto = 64 + ((i * 29) % 24);
        ctx.fillStyle = ["#ddd5c1", "#d2c9b3", "#e4dcc8"][i % 3];
        ctx.fillRect(bx, base - alto, 206, alto);
        ctx.fillStyle = "#79818a";                                  // el techo de zinc
        ctx.beginPath();
        ctx.moveTo(bx - 6, base - alto);
        ctx.lineTo(bx + 30, base - alto - 26);
        ctx.lineTo(bx + 176, base - alto - 26);
        ctx.lineTo(bx + 212, base - alto);
        ctx.closePath(); ctx.fill();
        for (let k = 0; k < 3; k++) {                               // las buhardillas
          ctx.fillStyle = "#4e565d";
          ctx.fillRect(bx + 44 + k * 56, base - alto - 21, 16, 14);
          ctx.fillStyle = "rgba(246,243,232,.55)";
          ctx.fillRect(bx + 47 + k * 56, base - alto - 18, 10, 8);
        }
        ctx.fillStyle = "rgba(58,54,44,.38)";                       // las ventanas altas
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 14 + k * 38, base - alto + 15, 18, 28);
        ctx.fillStyle = "#464640";                                  // el balcón corrido de fierro
        ctx.fillRect(bx + 8, base - alto + 46, 190, 4);
      });

      // EL PLANO DEL SUELO, de los edificios a la vereda y SIN CORTES:
      // el muelle de enfrente, el río y el muelle de este lado
      ctx.fillStyle = "#9e9484";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#54675f";                                    // EL SENA, verde grisáceo
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#677d72";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 34; i++) {
        const x = (i * 57 - cam * 0.22) % 960 - 40;
        ctx.fillStyle = "rgba(228,238,228,.28)";
        ctx.fillRect(x, 324 + ((i * 23) % 18), 15, 2);
      }
      ctx.fillStyle = "#a1978a";                                    // el muelle de este lado
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 36);
      ctx.fillStyle = "#b8ae9c";                                    // el pretil del muelle
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 4);

      // EL PUENTE DE ARCOS, que es lo que termina de contar que eso es un río
      repetir(ctx, cam, 430, 0.30, (x, i) => {
        const bx = x + 40, cubierta = 314;
        ctx.fillStyle = "#b3a894";
        ctx.fillRect(bx, cubierta, 184, 9);                         // la cubierta
        ctx.fillStyle = "rgba(250,247,236,.45)";                    // el pretil
        ctx.fillRect(bx, cubierta, 184, 3);
        ctx.fillStyle = "#9c907c";
        for (let k = 0; k < 4; k++) {                               // las pilas entre arco y arco
          ctx.fillRect(bx + 2 + k * 60, cubierta + 9, 14, 23);
        }
        ctx.fillStyle = "#8d826f";
        ctx.fillRect(bx + 172, cubierta + 9, 12, 23);
      });

      // LA BOULANGERIE DE LA ESQUINA, con su toldo y su vitrina prendida
      repetir(ctx, cam, 286, 0.54, (x, i) => {
        const bx = x + 26, base = 382, alto = 34;
        ctx.fillStyle = "#a84a30";                                  // la fachada pintada
        ctx.fillRect(bx, base - alto, 120, alto);
        ctx.fillStyle = "#e8c15a";                                  // el letrero dorado
        ctx.fillRect(bx + 8, base - alto + 4, 104, 8);
        ctx.fillStyle = "rgba(250,242,216,.85)";                    // la vitrina iluminada
        ctx.fillRect(bx + 12, base - alto + 16, 44, 16);
        ctx.fillRect(bx + 64, base - alto + 16, 44, 16);
        ctx.fillStyle = "#38443e";                                  // el toldo
        ctx.fillRect(bx - 6, base - alto - 8, 132, 8);
        ctx.fillStyle = "rgba(0,0,0,.22)";
        ctx.fillRect(bx - 6, base - alto - 1, 132, 2);
      });

      // LOS PLÁTANOS DE SOMBRA, podados en cuadro como en los muelles
      repetir(ctx, cam, 142, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = "#6b5c46";
        ctx.fillRect(bx, base - 26, 5, 26);
        ctx.fillStyle = ["#55713d", "#628046", "#4a6636"][i % 3];
        ctx.fillRect(bx - 14, base - 44, 33, 19);
        ctx.fillRect(bx - 9, base - 50, 23, 8);
      });
      ctx.fillStyle = "#968c7a";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la luz tamizada que entra entre los plátanos del muelle
      for (let i = 0; i < 18; i++) {
        const x = (i * 147 - t * 0.8) % 880 - 20;
        const y = 110 + ((i * 67) % 220) + Math.sin(t / 30 + i) * 7;
        ctx.fillStyle = `rgba(252,248,230,${(0.04 + 0.07 * Math.abs(Math.sin(t / 32 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 7, 3);
      }
    },
  },
  /* =========================================================
     JAPÓN — acá José pidió el PAÍS, no un barrio, así que el fondo
     junta lo más reconocible de todo Japón: el monte Fuji nevado al
     fondo, la pagoda de cinco pisos en la ladera, la bahía con el
     torii bermellón parado en el agua, los puestos con sus farolillos
     y los cerezos en flor de la orilla. Hokusai hizo treinta y seis
     vistas del Fuji y en todas es el mismo monte: eso es justo lo que
     enseña el nivel — cada tablita es un pedazo de la misma curva.
     OJO 1: el fondo no lleva darumas, abanicos, linternas sueltas ni
     carpas de viento — esos son los bichos.
     OJO 2: el plano del suelo baja SIN CORTES desde la ladera hasta
     la vereda. Si queda un hueco, se asoma el cielo y el fondo
     parece tener una laguna.
     OJO 3: la paleta es CIELO ROSADO, nieve y bermellón, bien
     distinta del París pálido, del Lyon ocre y de la Basilea de
     arenisca. Los bichos van en índigo, tinta y oro viejo; ninguno
     puede ser bermellón ni rosa.
     ========================================================= */
  japon: {
    nombre: "Japón",
    cielo: [[0, "#5a7fb8"], [0.38, "#a8b6cc"], [0.7, "#e8c0c4"], [1, "#f4dcc8"]],
    suelo: { cara: "#8f9480", borde: "#adb296", tierra: "#45453a", plataforma: "#8a3a2e", plataformaBorde: "#e0b24a" },
    acento: "#d94f3d",

    bichos: ["koinobori", "abanico", "daruma", "linterna", "robot"],
    nombresBichos: [
      "La Carpa de los Dos Plazos",
      "El Abanico del Exponente",
      "El Daruma de un Solo Ojo",
      "La Linterna del Caso Raro",
      "El Robot que Solo Ve K y L",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "grabador",
    nombreJefe: "El Grabador de las Treinta y Seis Vistas",

    fondo(ctx, cam, t) {
      // el sol bajo del amanecer, que es la bandera del país
      ctx.fillStyle = "rgba(255,210,200,.26)";
      ctx.beginPath(); ctx.arc(600, 96, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,236,226,.90)";
      ctx.beginPath(); ctx.arc(600, 96, 26, 0, Math.PI * 2); ctx.fill();

      // EL MONTE FUJI, ancho y simétrico, con su nieve
      repetir(ctx, cam, 1200, 0.07, (x, i) => {
        const bx = x + 230, base = 306;
        ctx.fillStyle = "#6e7a92";
        ctx.beginPath();
        ctx.moveTo(bx - 250, base);
        ctx.lineTo(bx - 52, base - 150);
        ctx.quadraticCurveTo(bx, base - 166, bx + 52, base - 150);
        ctx.lineTo(bx + 250, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#eef1f4";                                  // la nieve de la cumbre
        ctx.beginPath();
        ctx.moveTo(bx - 56, base - 146);
        ctx.lineTo(bx - 40, base - 140); ctx.lineTo(bx - 28, base - 148);
        ctx.lineTo(bx - 14, base - 141); ctx.lineTo(bx - 52, base - 150);
        ctx.quadraticCurveTo(bx, base - 166, bx + 52, base - 150);
        ctx.lineTo(bx + 16, base - 141); ctx.lineTo(bx + 30, base - 148);
        ctx.lineTo(bx + 42, base - 140); ctx.lineTo(bx + 56, base - 146);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.55)";                    // el cráter
        ctx.fillRect(bx - 14, base - 162, 28, 5);
      });

      // LA PAGODA DE CINCO PISOS en la ladera
      repetir(ctx, cam, 560, 0.16, (x, i) => {
        const bx = x + 120, base = 306;
        ctx.fillStyle = "#8a3a2e";
        ctx.fillRect(bx - 3, base - 136, 6, 20);                    // la aguja
        for (let k = 0; k < 5; k++) {                               // los cinco techos
          const y = base - 116 + k * 22, w = 26 + k * 9;
          ctx.fillStyle = "#d94f3d";
          ctx.fillRect(bx - w, y, w * 2, 8);
          ctx.fillStyle = "#b03a2c";
          ctx.fillRect(bx - w - 4, y + 6, w * 2 + 8, 4);
          ctx.fillStyle = "#e8e2cc";                                // el cuerpo del piso
          ctx.fillRect(bx - w + 9, y + 10, w * 2 - 18, 12);
        }
      });

      // LAS CASAS DE TEJA, con sus aleros levantados
      repetir(ctx, cam, 218, 0.24, (x, i) => {
        const bx = x + 12, base = 306, alto = 52 + ((i * 29) % 18);
        ctx.fillStyle = ["#e4ddc8", "#d8d0ba", "#eee7d2"][i % 3];
        ctx.fillRect(bx, base - alto, 176, alto);
        ctx.fillStyle = "#4e5a62";                                  // la teja gris
        ctx.beginPath();
        ctx.moveTo(bx - 16, base - alto);
        ctx.lineTo(bx + 34, base - alto - 24);
        ctx.lineTo(bx + 142, base - alto - 24);
        ctx.lineTo(bx + 192, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#3c4650";
        ctx.fillRect(bx - 16, base - alto - 3, 208, 4);
        ctx.fillStyle = "rgba(58,50,40,.34)";                       // los shoji
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 16 + k * 40, base - alto + 14, 26, 24);
        ctx.fillStyle = "#6b5a46";
        ctx.fillRect(bx, base - 12, 176, 12);
      });

      // EL PLANO DEL SUELO, de la ladera a la vereda y SIN CORTES:
      // la orilla de enfrente, la bahía y la orilla de este lado
      ctx.fillStyle = "#93977f";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#3f6f84";                                    // LA BAHÍA
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#56869a";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 34; i++) {
        const x = (i * 57 - cam * 0.2) % 960 - 40;
        ctx.fillStyle = "rgba(240,228,230,.28)";
        ctx.fillRect(x, 324 + ((i * 23) % 18), 16, 2);
      }
      ctx.fillStyle = "#9a9a82";                                    // la orilla de este lado
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 36);
      ctx.fillStyle = "#b4b399";
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 4);

      // EL TORII BERMELLÓN, parado en el agua
      repetir(ctx, cam, 470, 0.30, (x, i) => {
        const bx = x + 90, pie = 344;
        ctx.fillStyle = "#d94f3d";
        ctx.fillRect(bx - 34, pie - 46, 9, 46);                     // los dos pilares
        ctx.fillRect(bx + 25, pie - 46, 9, 46);
        ctx.fillRect(bx - 30, pie - 34, 60, 6);                     // el travesaño
        ctx.fillStyle = "#b03a2c";
        ctx.beginPath();                                            // el dintel curvo
        ctx.moveTo(bx - 50, pie - 44);
        ctx.quadraticCurveTo(bx, pie - 54, bx + 50, pie - 44);
        ctx.lineTo(bx + 50, pie - 38);
        ctx.quadraticCurveTo(bx, pie - 48, bx - 50, pie - 38);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(217,79,61,.26)";                      // el reflejo en el agua
        ctx.fillRect(bx - 34, pie, 9, 8);
        ctx.fillRect(bx + 25, pie, 9, 8);
      });

      // LOS PUESTOS DEL FESTIVAL, con sus farolillos
      repetir(ctx, cam, 288, 0.54, (x, i) => {
        const bx = x + 30, base = 382, alto = 32;
        ctx.fillStyle = "#4a3f36";
        ctx.fillRect(bx, base - alto, 124, alto);
        ctx.fillStyle = "#e8e2cc";                                  // el noren
        ctx.fillRect(bx + 6, base - alto + 4, 112, 12);
        ctx.fillStyle = "#8a3a2e";
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 14 + k * 22, base - alto + 6, 5, 8);
        ctx.fillStyle = "rgba(246,236,206,.86)";
        ctx.fillRect(bx + 12, base - alto + 20, 44, 12);
        ctx.fillRect(bx + 68, base - alto + 20, 44, 12);
        for (let k = 0; k < 4; k++) {                               // los farolillos colgados
          ctx.fillStyle = "#d94f3d";                                  // bermellon, NO crema:
          ctx.fillRect(bx + 10 + k * 34, base - alto - 14, 11, 13);    // el crema repetiria al bicho
          ctx.fillStyle = "#8a3a2e";
          ctx.fillRect(bx + 10 + k * 34, base - alto - 11, 11, 3);
        }
      });

      // LOS CEREZOS EN FLOR de la orilla
      repetir(ctx, cam, 146, 0.78, (x, i) => {
        const bx = x + 24, base = 382;
        ctx.fillStyle = "#5a4636";
        ctx.fillRect(bx, base - 30, 5, 30);
        ctx.fillStyle = ["#f0bcc8", "#e8a8ba", "#f6cdd6"][i % 3];
        ctx.beginPath(); ctx.ellipse(bx + 2, base - 44, 18, 14, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx - 11, base - 34, 9, 8, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + 15, base - 36, 9, 8, -0.4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#8a8a72";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // los pétalos de cerezo cayendo
      for (let i = 0; i < 26; i++) {
        const x = (i * 131 + Math.sin(t / 24 + i) * 22 - t * 0.5) % 880 - 20;
        const y = (i * 61 + t * 0.9) % 420;
        ctx.fillStyle = `rgba(246,205,214,${(0.26 + 0.2 * Math.abs(Math.sin(t / 26 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 4, 3);
      }
    },
  },
  /* =========================================================
     CHINA — otra vez el PAÍS entero, como pidió José: los picos de
     Guilin asomando en la bruma, la Gran Muralla corriendo por la
     cresta con sus torres de vigía, los arrozales en terraza bajando
     la ladera, el río Li con sus balsas de bambú y el puente de
     piedra en arco. Acá se fundió el ejército de terracota: ocho mil
     guerreros hechos con moldes y artesanos, que es justo combinar
     capital y trabajo.
     OJO 1: el fondo no lleva ábacos, balanzas, moldes, sellos ni
     guerreros sueltos — esos son los bichos.
     OJO 2: el plano del suelo baja SIN CORTES desde la ladera hasta
     la vereda. Si queda un hueco, se asoma el cielo y el fondo
     parece tener una laguna.
     OJO 3: la paleta es BRUMA AZUL-VERDE, terraza verde y teja gris,
     distinta del Japón rosado y bermellón. Los bichos van en
     terracota, laca negra y bronce; ninguno puede ser verde terraza.
     ========================================================= */
  china: {
    nombre: "China",
    cielo: [[0, "#4f7ea6"], [0.4, "#9ab6bc"], [0.74, "#cfd6c4"], [1, "#e4e0c8"]],
    suelo: { cara: "#8e9476", borde: "#abb08e", tierra: "#45432e", plataforma: "#6b4a30", plataformaBorde: "#c9821f" },
    acento: "#b5243a",

    bichos: ["abaco", "balanza", "guerrero", "molde", "sello"],
    nombresBichos: [
      "El Ábaco que No Lee Exponentes",
      "La Balanza que No Suma",
      "El Guerrero de la Isocuanta",
      "El Molde del Isocosto",
      "El Sello al Revés",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "maestro",
    nombreJefe: "El Maestro de los Mil Guerreros",

    fondo(ctx, cam, t) {
      // el sol entre la bruma, chiquito y lechoso
      ctx.fillStyle = "rgba(248,244,220,.24)";
      ctx.beginPath(); ctx.arc(618, 72, 56, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(252,250,232,.88)";
      ctx.beginPath(); ctx.arc(618, 72, 22, 0, Math.PI * 2); ctx.fill();

      // LOS PICOS DE GUILIN: torres de caliza angostas y abombadas, encimadas
      // unas con otras. Son LA silueta del país, así que van altas y en dos
      // capas, para que se vea el fondo entre ellas.
      repetir(ctx, cam, 150, 0.05, (x, i) => {
        const bx = x + 20, base = 306, alto = 170 + ((i * 71) % 70);
        ctx.fillStyle = "#8fa3ac";
        ctx.beginPath();
        ctx.moveTo(bx - 34, base);
        ctx.quadraticCurveTo(bx - 40, base - alto * 0.55, bx - 13, base - alto * 0.92);
        ctx.quadraticCurveTo(bx, base - alto, bx + 13, base - alto * 0.92);
        ctx.quadraticCurveTo(bx + 40, base - alto * 0.55, bx + 34, base);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 128, 0.09, (x, i) => {
        const bx = x + 60, base = 306, alto = 118 + ((i * 53) % 58);
        ctx.fillStyle = "#6d8794";
        ctx.beginPath();
        ctx.moveTo(bx - 30, base);
        ctx.quadraticCurveTo(bx - 36, base - alto * 0.55, bx - 11, base - alto * 0.92);
        ctx.quadraticCurveTo(bx, base - alto, bx + 11, base - alto * 0.92);
        ctx.quadraticCurveTo(bx + 36, base - alto * 0.55, bx + 30, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(228,238,238,.30)";                    // la bruma que los corta a media altura
        ctx.fillRect(bx - 34, base - alto * 0.48, 68, 11);
      });

      // LA GRAN MURALLA, a ras de las terrazas y en piedra OSCURA, con las
      // torres ancladas sobre la propia cinta. Si la cinta va fina y pálida, y
      // las torres flotando por encima, se lee como cajitas sueltas.
      repetir(ctx, cam, 230, 0.15, (x, i) => {
        const bx = x, base = 262 + ((i * 37) % 10);
        // el borde de arriba de la cinta, que manda sobre todo lo demás
        const borde = [[0, 18], [76, -12], [156, -6], [230, 16]];
        const alturaEn = (px) => {
          for (let k = 0; k < 3; k++) {
            const [x0, y0] = borde[k], [x1, y1] = borde[k + 1];
            if (px >= x0 && px <= x1) return y0 + ((y1 - y0) * (px - x0)) / (x1 - x0);
          }
          return borde[3][1];
        };
        const GRUESO = 22;

        ctx.fillStyle = "#7a7b6c";                                  // el cuerpo de la cinta
        ctx.beginPath();
        ctx.moveTo(bx + borde[0][0], base + borde[0][1]);
        for (let k = 1; k < 4; k++) ctx.lineTo(bx + borde[k][0], base + borde[k][1]);
        for (let k = 3; k >= 0; k--) ctx.lineTo(bx + borde[k][0], base + borde[k][1] + GRUESO);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#5d5e52";                                  // la sombra del paramento
        ctx.beginPath();
        ctx.moveTo(bx + borde[0][0], base + borde[0][1] + GRUESO - 7);
        for (let k = 1; k < 4; k++) ctx.lineTo(bx + borde[k][0], base + borde[k][1] + GRUESO - 7);
        for (let k = 3; k >= 0; k--) ctx.lineTo(bx + borde[k][0], base + borde[k][1] + GRUESO);
        ctx.closePath(); ctx.fill();

        ctx.fillStyle = "#9c9d8a";                                  // las almenas, apoyadas en el borde
        for (let px = 8; px < 226; px += 17) {
          ctx.fillRect(bx + px, base + alturaEn(px) - 7, 8, 8);
        }

        for (const tx of [70, 152]) {                               // las dos torres de vigía, ANCLADAS
          const ty = base + alturaEn(tx);
          ctx.fillStyle = "#6b6c5e";
          ctx.fillRect(bx + tx - 14, ty - 26, 28, 26 + GRUESO);
          ctx.fillStyle = "#4e4f44";
          ctx.fillRect(bx + tx - 18, ty - 33, 36, 8);
          ctx.fillStyle = "rgba(30,28,22,.38)";
          ctx.fillRect(bx + tx - 6, ty - 18, 12, 12);
        }
      });

      // LOS ARROZALES EN TERRAZA: cada escalón entra bastante más que el de
      // arriba y lleva su muro de contención, que es lo que hace que se lean
      // como terrazas talladas y no como un prado liso.
      repetir(ctx, cam, 188, 0.24, (x, i) => {
        const bx = x, base = 306;
        const paleta = ["#6f8a4a", "#7d9654", "#5f7c3f", "#88a05c", "#718f4e"];
        for (let k = 0; k < 6; k++) {
          const dentro = k * 13;
          const ancho = 192 - dentro * 2;
          if (ancho <= 0) break;
          const y = base - 54 + k * 9;
          ctx.fillStyle = paleta[(i + k) % paleta.length];
          ctx.fillRect(bx + dentro, y, ancho, 9);
          ctx.fillStyle = "rgba(222,234,212,.40)";                  // el agua encharcada del borde
          ctx.fillRect(bx + dentro, y, ancho, 2);
          ctx.fillStyle = "rgba(52,58,38,.34)";                     // el muro de contención
          ctx.fillRect(bx + dentro, y + 7, ancho, 2);
        }
      });

      // EL PLANO DEL SUELO, de la ladera a la vereda y SIN CORTES:
      // la orilla de enfrente, el río Li y la orilla de este lado
      ctx.fillStyle = "#8d9272";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#3f6f6a";                                    // EL RÍO LI, verde jade
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#56897e";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 34; i++) {
        const x = (i * 57 - cam * 0.2) % 960 - 40;
        ctx.fillStyle = "rgba(226,240,230,.26)";
        ctx.fillRect(x, 324 + ((i * 23) % 18), 16, 2);
      }
      ctx.fillStyle = "#9a9a7e";                                    // la orilla de este lado
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 36);
      ctx.fillStyle = "#b4b394";
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 4);

      // LAS BALSAS DE BAMBÚ del río
      repetir(ctx, cam, 260, 0.28, (x, i) => {
        const bx = x + 50, linea = 334;
        ctx.fillStyle = "#b99a56";
        ctx.fillRect(bx, linea, 54, 5);
        ctx.fillStyle = "#8a7238";
        for (let k = 0; k < 6; k++) ctx.fillRect(bx + k * 9, linea, 2, 5);
        ctx.fillStyle = "#3a2a1c";                                  // el barquero con su pértiga
        ctx.fillRect(bx + 34, linea - 13, 4, 13);
        ctx.fillRect(bx + 40, linea - 19, 2, 20);
      });

      // EL PUENTE DE PIEDRA EN ARCO
      repetir(ctx, cam, 460, 0.32, (x, i) => {
        const bx = x + 60, cubierta = 314;
        ctx.fillStyle = "#9a9a84";
        ctx.fillRect(bx, cubierta, 170, 8);
        ctx.fillStyle = "rgba(244,244,226,.40)";
        ctx.fillRect(bx, cubierta, 170, 3);
        ctx.fillStyle = "#86866f";                                  // el arco
        ctx.beginPath();
        ctx.moveTo(bx + 46, cubierta + 8);
        ctx.quadraticCurveTo(bx + 85, cubierta + 46, bx + 124, cubierta + 8);
        ctx.lineTo(bx + 140, cubierta + 8);
        ctx.lineTo(bx + 140, cubierta + 30);
        ctx.lineTo(bx + 30, cubierta + 30);
        ctx.lineTo(bx + 30, cubierta + 8);
        ctx.closePath(); ctx.fill();
      });

      // EL TALLER DE ALFARERÍA, con su toldo y sus tinajas
      repetir(ctx, cam, 294, 0.54, (x, i) => {
        const bx = x + 30, base = 382, alto = 32;
        ctx.fillStyle = "#6e5542";
        ctx.fillRect(bx, base - alto, 124, alto);
        ctx.fillStyle = "#b5243a";                                  // el letrero laqueado
        ctx.fillRect(bx + 8, base - alto + 4, 108, 8);
        ctx.fillStyle = "rgba(246,238,212,.84)";
        ctx.fillRect(bx + 12, base - alto + 18, 44, 14);
        ctx.fillRect(bx + 68, base - alto + 18, 44, 14);
        ctx.fillStyle = "#4a4b44";                                  // el alero de teja gris, curvado
        ctx.beginPath();
        ctx.moveTo(bx - 12, base - alto);
        ctx.quadraticCurveTo(bx + 62, base - alto - 14, bx + 136, base - alto);
        ctx.lineTo(bx + 136, base - alto - 6);
        ctx.quadraticCurveTo(bx + 62, base - alto - 20, bx - 12, base - alto - 6);
        ctx.closePath(); ctx.fill();
      });

      // LOS SAUCES de la orilla
      repetir(ctx, cam, 154, 0.78, (x, i) => {
        const bx = x + 26, base = 382;
        ctx.fillStyle = "#5a4a34";
        ctx.fillRect(bx, base - 30, 5, 30);
        ctx.fillStyle = ["#6f8a4a", "#7d9654", "#5f7c3f"][i % 3];
        ctx.beginPath(); ctx.ellipse(bx + 2, base - 42, 18, 12, 0, 0, Math.PI * 2); ctx.fill();
        for (let k = 0; k < 5; k++) {                               // las ramas colgantes
          ctx.fillRect(bx - 14 + k * 8, base - 38, 2, 12 + ((k * 5) % 9));
        }
      });
      ctx.fillStyle = "#86866c";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la bruma del río, en bandas que van pasando
      for (let i = 0; i < 14; i++) {
        const x = (i * 187 - t * 0.5) % 980 - 60;
        const y = 150 + ((i * 59) % 150) + Math.sin(t / 40 + i) * 5;
        ctx.fillStyle = `rgba(232,240,236,${(0.05 + 0.06 * Math.abs(Math.sin(t / 36 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 54, 4);
      }
    },
  },

  polder: {
    nombre: "Holanda",
    cielo: [[0, "#6f9ec4"], [0.4, "#a6c4d6"], [0.72, "#d4e0e2"], [1, "#eaece0"]],
    suelo: { cara: "#7f9660", borde: "#9db47c", tierra: "#3a3326", plataforma: "#8c5a3c", plataformaBorde: "#e2d6b4" },
    acento: "#e07b1f",

    bichos: ["aspa", "balde", "zueco", "esclusa", "subasta", "bomba"],
    nombresBichos: [
      "El Aspa que No Lee la Señal",
      "El Balde de Aalsmeer",
      "El Zueco Desparejado",
      "La Esclusa que Despeja de Más",
      "El Reloj de la Subasta",
      "La Bomba que Mira Solo el Precio",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "molinero",
    nombreJefe: "El Molinero Mayor de Kinderdijk",

    fondo(ctx, cam, t) {
      // el sol holandés: bajo, grande y sin fuerza, que es la luz de los cuadros
      ctx.fillStyle = "rgba(252,246,222,.22)";
      ctx.beginPath(); ctx.arc(188, 96, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(254,250,236,.80)";
      ctx.beginPath(); ctx.arc(188, 96, 24, 0, Math.PI * 2); ctx.fill();

      // LAS NUBES ALTAS, en bandas largas y planas. Acá el cielo es más de la
      // mitad del cuadro, así que sin nubes se ve como una pared de color.
      repetir(ctx, cam, 320, 0.03, (x, i) => {
        const bx = x, by = 44 + ((i * 53) % 86);
        ctx.fillStyle = "rgba(252,252,246,.62)";
        ctx.fillRect(bx, by, 150, 13);
        ctx.fillRect(bx + 26, by - 8, 96, 10);
        ctx.fillStyle = "rgba(188,206,216,.44)";
        ctx.fillRect(bx, by + 11, 150, 4);
      });

      // LOS MOLINOS DE KINDERDIJK, que son LA silueta del país: diecinueve
      // puestos en fila sobre el mismo canal. Van altos y espaciados, para que
      // las plataformas del nivel (que pasan por encima del horizonte) se sigan
      // leyendo entre torre y torre.
      repetir(ctx, cam, 196, 0.07, (x, i) => {
        const bx = x + 40, base = 306, alto = 124 + ((i * 47) % 36);
        const cima = base - alto;
        ctx.fillStyle = "#6c7a74";                                  // la torre, que se va angostando
        ctx.beginPath();
        ctx.moveTo(bx - 23, base);
        ctx.lineTo(bx - 11, cima + 16);
        ctx.lineTo(bx + 11, cima + 16);
        ctx.lineTo(bx + 23, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(34,40,38,.26)";                       // la sombra del lado
        ctx.beginPath();
        ctx.moveTo(bx + 6, base);
        ctx.lineTo(bx + 4, cima + 16);
        ctx.lineTo(bx + 11, cima + 16);
        ctx.lineTo(bx + 23, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#4e463a";                                  // la caperuza de paja
        ctx.beginPath();
        ctx.moveTo(bx - 14, cima + 17);
        ctx.quadraticCurveTo(bx, cima - 9, bx + 14, cima + 17);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(232,236,228,.70)";                    // la puerta y las ventanitas
        ctx.fillRect(bx - 5, base - 22, 10, 22);
        ctx.fillRect(bx - 4, cima + 44, 8, 10);

        // LAS CUATRO ASPAS, en cruz y con el enrejado marcado. El giro es
        // lentísimo a propósito: un molino que gira rápido se lee como hélice.
        const ejeY = cima + 12, a = Math.sin(t / 360 + i) * 0.9 + i;
        for (let k = 0; k < 4; k++) {
          const ang = a + (k * Math.PI) / 2;
          const px = Math.cos(ang), py = Math.sin(ang);
          ctx.strokeStyle = "#3b3a32";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(bx, ejeY);
          ctx.lineTo(bx + px * 56, ejeY + py * 56);
          ctx.stroke();
          ctx.fillStyle = "rgba(238,232,208,.86)";                  // la lona, a un solo lado del palo
          ctx.beginPath();
          ctx.moveTo(bx + px * 20, ejeY + py * 20);
          ctx.lineTo(bx + px * 54, ejeY + py * 54);
          ctx.lineTo(bx + px * 54 - py * 11, ejeY + py * 54 + px * 11);
          ctx.lineTo(bx + px * 20 - py * 9, ejeY + py * 20 + px * 9);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#2c2a24";
        ctx.fillRect(bx - 3, ejeY - 3, 6, 6);
      });

      // EL DIQUE, con la estación de bombeo de ladrillo encima: es la que en
      // 1868 pasó a hacer el trabajo de los molinos, o sea el otro caso de la
      // clase. Va como loma larga, que es lo que separa el agua de la tierra.
      repetir(ctx, cam, 268, 0.15, (x, i) => {
        const bx = x, base = 306;
        ctx.fillStyle = "#6f8a52";
        ctx.beginPath();
        ctx.moveTo(bx - 10, base);
        ctx.quadraticCurveTo(bx + 60, base - 44, bx + 134, base - 40);
        ctx.quadraticCurveTo(bx + 210, base - 36, bx + 278, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(224,236,196,.34)";                    // el pasto del coronamiento
        ctx.beginPath();
        ctx.moveTo(bx + 30, base - 30);
        ctx.quadraticCurveTo(bx + 134, base - 46, bx + 238, base - 28);
        ctx.lineTo(bx + 238, base - 22);
        ctx.quadraticCurveTo(bx + 134, base - 40, bx + 30, base - 24);
        ctx.closePath(); ctx.fill();

        if (i % 2 === 0) {                                          // la casa de bombas
          const cx = bx + 150, cb = base - 34;
          ctx.fillStyle = "#8e5340";
          ctx.fillRect(cx, cb - 26, 54, 26);
          ctx.fillStyle = "#5d3b2e";
          ctx.fillRect(cx - 4, cb - 32, 62, 7);
          ctx.fillStyle = "#8e5340";                                // la chimenea
          ctx.fillRect(cx + 42, cb - 58, 10, 30);
          ctx.fillStyle = "rgba(236,238,232,.72)";
          ctx.fillRect(cx + 8, cb - 19, 11, 12);
          ctx.fillRect(cx + 26, cb - 19, 11, 12);
          ctx.fillStyle = "rgba(206,214,212,.50)";                  // el humo, que se va con el viento
          for (let k = 0; k < 3; k++) {
            ctx.fillRect(cx + 44 - k * 9, cb - 66 - k * 7, 13, 6);
          }
        }
      });

      // LOS CAMPOS DE TULIPANES en franjas de color. Van BAJOS, cortos y con
      // pasto verde entre campo y campo: de lado a lado y a todo color se leían
      // como una bandera y se comían el dique y el canal, que son lo que cuenta
      // la clase.
      repetir(ctx, cam, 232, 0.24, (x, i) => {
        const bx = x + 16, base = 306;
        const paleta = ["#bb4a48", "#c99a3c", "#cfc6ac", "#c1718c", "#a85a42"];
        for (let k = 0; k < 4; k++) {
          const y = base - 20 + k * 4;
          ctx.fillStyle = paleta[(i * 2 + k) % paleta.length];
          ctx.fillRect(bx, y, 146, 4);
          ctx.fillStyle = "rgba(58,62,44,.18)";
          ctx.fillRect(bx, y + 3, 146, 1);
        }
        ctx.fillStyle = "#7b9359";                                  // la acequia de pasto del borde
        ctx.fillRect(bx - 16, base - 4, 178, 4);
      });

      // EL PLANO DEL SUELO DEL POLDER, del pie del dique hasta la vereda y sin
      // un solo corte: si queda un hueco se ve el cielo por detrás y el fondo
      // parece tener una laguna colgada en el aire.
      ctx.fillStyle = "#8a9a6a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#3c5f6b";                                    // EL CANAL del boezem, de agua quieta
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#527683";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 30; i++) {                                // el reflejo de los molinos, en tiras
        const x = (i * 63 - cam * 0.07) % 1040 - 60;
        ctx.fillStyle = "rgba(226,232,212,.16)";
        ctx.fillRect(x, 320 + ((i * 19) % 20), 9, 13);
      }
      ctx.fillStyle = "#88976a";                                    // la orilla de este lado
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 36);
      ctx.fillStyle = "#a3b282";
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 4);

      // LAS BARCAZAS CHATAS del canal, con su vela parda
      repetir(ctx, cam, 286, 0.28, (x, i) => {
        const bx = x + 46, linea = 332;
        ctx.fillStyle = "#4a3a28";
        ctx.fillRect(bx, linea, 58, 6);
        ctx.fillRect(bx + 4, linea - 3, 50, 3);
        ctx.fillStyle = "#3b3a32";                                  // el palo
        ctx.fillRect(bx + 22, linea - 30, 3, 30);
        ctx.fillStyle = "rgba(142,100,62,.88)";                     // la vela
        ctx.beginPath();
        ctx.moveTo(bx + 25, linea - 29);
        ctx.quadraticCurveTo(bx + 48, linea - 20, bx + 25, linea - 3);
        ctx.closePath(); ctx.fill();
      });

      // EL PUENTE LEVADIZO (la wipbrug): el bastidor en A con su contrapeso es
      // lo que lo distingue de cualquier otro puente, así que va completo.
      repetir(ctx, cam, 492, 0.32, (x, i) => {
        const bx = x + 70, cubierta = 314;
        ctx.fillStyle = "#e6e2d2";
        ctx.fillRect(bx, cubierta, 150, 7);
        ctx.fillStyle = "rgba(120,112,92,.42)";
        ctx.fillRect(bx, cubierta + 5, 150, 3);
        ctx.fillStyle = "#cfc8b2";                                  // los pilotes
        for (const px of [14, 62, 110]) ctx.fillRect(bx + px, cubierta + 7, 7, 30);
        ctx.fillStyle = "#e6e2d2";                                  // el bastidor en A
        ctx.fillRect(bx + 36, cubierta - 52, 6, 52);
        ctx.fillRect(bx + 86, cubierta - 52, 6, 52);
        ctx.fillRect(bx + 36, cubierta - 58, 56, 7);
        ctx.fillStyle = "#3b3a32";                                  // los tirantes al tablero
        ctx.fillRect(bx + 40, cubierta - 46, 48, 2);
        ctx.fillRect(bx + 26, cubierta - 40, 3, 40);
        ctx.fillStyle = "#e07b1f";                                  // el contrapeso, pintado
        ctx.fillRect(bx + 94, cubierta - 50, 16, 11);
      });

      // LA CASA DE CANAL con su hastial escalonado y la viga de izar arriba:
      // el perfil en escalera es lo que hace que se lea holandesa y no genérica.
      repetir(ctx, cam, 408, 0.54, (x, i) => {
        const bx = x + 34, base = 382, alto = 30;
        const techo = base - alto;
        ctx.fillStyle = ["#8e5340", "#7c4c3c", "#9a6042"][i % 3];
        ctx.fillRect(bx, techo, 70, alto);
        ctx.fillStyle = "rgba(30,26,20,.24)";
        for (let y = techo + 3; y < base; y += 5) ctx.fillRect(bx, y, 70, 1);
        for (let k = 0; k < 3; k++) {                               // el hastial, de escalón en escalón
          const w = 70 - k * 16, h = 6;
          ctx.fillStyle = ["#8e5340", "#7c4c3c", "#9a6042"][i % 3];
          ctx.fillRect(bx + k * 8, techo - (k + 1) * h, w, h);
          ctx.fillStyle = "rgba(240,238,226,.52)";
          ctx.fillRect(bx + k * 8, techo - (k + 1) * h, w, 2);
        }
        ctx.fillStyle = "#3b3a32";                                  // la viga de izar del remate
        ctx.fillRect(bx + 26, techo - 28, 14, 3);
        ctx.fillStyle = "rgba(242,240,226,.86)";                    // las ventanas altas y angostas
        for (const px of [8, 28, 48]) {
          ctx.fillRect(bx + px, techo + 8, 13, 17);
          ctx.fillStyle = "rgba(60,58,48,.34)";
          ctx.fillRect(bx + px + 6, techo + 8, 1, 17);
          ctx.fillStyle = "rgba(242,240,226,.86)";
        }
        ctx.fillStyle = "#e07b1f";                                  // la puerta
        ctx.fillRect(bx + 30, base - 15, 11, 15);
      });

      // LA FILA DE CHOPOS del camino: flacos, altos y todos a la misma altura,
      // que es la marca del paisaje de pólder
      repetir(ctx, cam, 128, 0.78, (x, i) => {
        const bx = x + 22, base = 382;
        ctx.fillStyle = "#4e4132";
        ctx.fillRect(bx, base - 34, 4, 34);
        ctx.fillStyle = ["#5f7c3f", "#6f8a4a", "#54713a"][i % 3];
        ctx.beginPath();
        ctx.moveTo(bx + 2, base - 72);
        ctx.quadraticCurveTo(bx + 13, base - 44, bx + 2, base - 26);
        ctx.quadraticCurveTo(bx - 9, base - 44, bx + 2, base - 72);
        ctx.closePath(); ctx.fill();
      });
      ctx.fillStyle = "#7d8a60";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // las gaviotas del canal y el viento del Mar del Norte, que no para nunca
      for (let i = 0; i < 7; i++) {
        const x = (i * 221 + t * 0.9) % 1020 - 60;
        const y = 70 + ((i * 41) % 86) + Math.sin(t / 26 + i) * 7;
        const ala = Math.sin(t / 9 + i * 1.7) * 4;
        ctx.fillStyle = "rgba(250,250,244,.80)";
        ctx.fillRect(x, y, 5, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 5, y - ala, 5, 2);
      }
      for (let i = 0; i < 16; i++) {
        const x = (i * 171 + t * 2.2) % 1000 - 60;
        const y = 132 + ((i * 67) % 164);
        ctx.fillStyle = `rgba(244,248,246,${(0.04 + 0.05 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 46, 2);
      }
    },
  },

  medina: {
    nombre: "Marruecos",
    cielo: [[0, "#4a86b8"], [0.4, "#9ec0d4"], [0.7, "#e6d8b8"], [0.8, "#43372a"], [1, "#1e1812"]],
    suelo: { cara: "#b39a6e", borde: "#cdb183", tierra: "#4a3a22", plataforma: "#8a5a3a", plataformaBorde: "#d8b43c" },
    acento: "#3f7a6a",

    bichos: ["llave", "pesa", "alforja", "babucha", "tetera", "fez"],
    nombresBichos: [
      "La Llave Equivocada",
      "La Pesa del Zoco",
      "La Alforja del Burro",
      "La Babucha al Revés",
      "La Tetera que Sirve en el Vaso Equivocado",
      "El Fez que No Cierra la Cuenta",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "curtidor",
    nombreJefe: "El Curtidor de Chouara",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol del Magreb, blanco y plantado alto
      ctx.fillStyle = "rgba(252,242,206,.22)";
      ctx.beginPath(); ctx.arc(588, 74, 60, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,250,228,.88)";
      ctx.beginPath(); ctx.arc(588, 74, 23, 0, Math.PI * 2); ctx.fill();

      // LAS LOMAS DEL MEDIO ATLAS: tierra seca con matorral, sin un árbol
      repetir(ctx, cam, 196, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 62 + ((i * 43) % 44);
        ctx.fillStyle = "#a88c5e";
        ctx.beginPath();
        ctx.moveTo(bx - 22, base);
        ctx.quadraticCurveTo(bx + 56, base - alto, bx + 134, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(92,78,44,.24)";
        for (let k = 0; k < 9; k++) {
          const px = bx + 2 + k * 15;
          ctx.fillRect(px, base - alto * 0.34 - ((k * 11) % 18), 7, 4);
        }
      });

      // EL ALMINAR DE LA QARAWIYYIN, cuadrado y con su remate de teja verde,
      // y alrededor las casas de azotea plana trepando la ladera
      repetir(ctx, cam, 568, 0.12, (x, i) => {
        const bx = x + 56, base = 306, cima = base - 152;
        ctx.fillStyle = "#d8c49a";
        ctx.fillRect(bx, cima + 22, 40, 152 - 22);
        ctx.fillStyle = "rgba(96,78,48,.26)";                      // los paños calados
        for (let py = cima + 40; py < base - 16; py += 16) {
          ctx.fillRect(bx + 7, py, 11, 10);
          ctx.fillRect(bx + 23, py, 11, 10);
        }
        ctx.fillStyle = "#3f7a6a";                                 // EL TEJADO VERDE
        ctx.beginPath();
        ctx.moveTo(bx - 7, cima + 22);
        ctx.lineTo(bx + 20, cima - 6);
        ctx.lineTo(bx + 47, cima + 22);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#2f5e52";
        ctx.fillRect(bx + 17, cima - 14, 6, 10);

        for (let k = 0; k < 5; k++) {                              // las casas de alrededor
          const px = bx + 58 + k * 36, alto = 44 + ((i * 13 + k * 21) % 34);
          ctx.fillStyle = elige(["#cdb98e", "#dcc79c", "#c2ad82"], i + k);
          ctx.fillRect(px, base - alto, 32, alto);
          ctx.fillStyle = "rgba(90,74,44,.30)";
          ctx.fillRect(px, base - alto, 32, 4);
          ctx.fillRect(px + 11, base - alto + 12, 9, 12);
        }
      });

      // LAS AZOTEAS DEL ZOCO con las PIELES puestas a secar, que es lo que se
      // ve de verdad desde arriba de la medina
      repetir(ctx, cam, 134, 0.22, (x, i) => {
        const bx = x, base = 306;
        const alto = 26 + ((i * 29) % 20);
        ctx.fillStyle = elige(["#e0cb9e", "#d2bd90", "#ecd8ab"], i);
        ctx.fillRect(bx, base - alto, 58, alto);
        ctx.fillStyle = "rgba(88,70,42,.26)";
        ctx.fillRect(bx, base - alto, 58, 3);
        ctx.fillStyle = "#3a332a";                                 // la cuerda
        ctx.fillRect(bx + 5, base - alto - 9, 48, 1);
        for (let k = 0; k < 4; k++) {                              // las pieles colgadas
          ctx.fillStyle = elige(["#c9a06a", "#b5833f", "#d8b98a", "#a86f3c"], i + k);
          ctx.fillRect(bx + 7 + k * 12, base - alto - 9, 9, 11);
        }
      });

      // EL PLANO DEL SUELO DE LA MEDINA, del pie de las casas al callejón y sin
      // cortes: acá en lugar de un río va LA TENERÍA, el panal de cubas de tinte
      ctx.fillStyle = "#9d8755";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#8a7448";                                   // el piso de la tenería
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      const tintes = ["#e8e0c8", "#d8b43c", "#b5542c", "#7a5a2c", "#c9922c", "#9a6a3a"];
      for (let i = 0; i < 46; i++) {                               // LAS CUBAS, en panal
        const fila = i % 2;
        const x = (i * 36 - cam * 0.16) % 1040 - 60;
        const y = 324 + fila * 13;
        ctx.fillStyle = "#6e5a34";
        ctx.fillRect(x - 1, y - 1, 24, 14);
        ctx.fillStyle = tintes[(i * 3 + fila) % tintes.length];
        ctx.fillRect(x, y, 22, 12);
        ctx.fillStyle = "rgba(255,250,230,.18)";
        ctx.fillRect(x + 2, y + 1, 9, 3);
      }
      ctx.fillStyle = "#b39a6e";                                   // el callejón
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#c8b183";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);

      // LAS PILAS DE PIELES al borde de las cubas
      repetir(ctx, cam, 152, 0.28, (x, i) => {
        const bx = x + 18, base = 350;
        for (let k = 0; k < 4; k++) {
          ctx.fillStyle = elige(["#c9a06a", "#a86f3c", "#d8b98a"], i + k);
          ctx.fillRect(bx - k, base - 5 - k * 4, 26 + k * 2, 5);
        }
        ctx.fillStyle = "rgba(70,56,32,.28)";
        ctx.fillRect(bx - 3, base - 2, 32, 3);
      });

      // (acá iba una fila de arcos de herradura: se sacó porque tapaba entera
      // la tenería, que es LA imagen de Fez y lo único con color del cuadro.
      // El arco se conserva en el puesto del zoco, que va más adelante.)

      // EL PUESTO DEL ZOCO: el vano con su arco, las alfombras enrolladas y
      // los tejidos colgando del dintel
      repetir(ctx, cam, 306, 0.54, (x, i) => {
        const bx = x + 36, base = 382, alto = 54;
        const techo = base - alto;
        ctx.fillStyle = elige(["#e4d2a6", "#d8c598", "#eedcb0"], i);
        ctx.fillRect(bx, techo, 98, alto);
        ctx.fillStyle = "#6e5a34";
        ctx.fillRect(bx - 6, techo - 7, 110, 8);
        ctx.fillStyle = "#3f2f1e";                                 // el vano, en sombra
        ctx.beginPath();
        ctx.arc(bx + 49, techo + 26, 26, Math.PI, 0);
        ctx.fill();
        ctx.fillRect(bx + 23, techo + 26, 52, alto - 26);
        ctx.fillStyle = "#3f7a6a";                                 // el zócalo de zellige
        ctx.fillRect(bx, base - 11, 98, 11);
        ctx.fillStyle = "rgba(240,236,214,.40)";
        for (let px = bx + 3; px < bx + 96; px += 9) ctx.fillRect(px, base - 8, 4, 5);
        const telas = ["#b5332a", "#c9962c", "#3f7a6a", "#7a4a8a"];
        for (let k = 0; k < 5; k++) {                              // los tejidos del dintel
          ctx.fillStyle = elige(telas, i + k);
          ctx.fillRect(bx + 6 + k * 18, techo + 1, 13, 16);
        }
        for (let k = 0; k < 3; k++) {                              // las alfombras enrolladas
          ctx.fillStyle = elige(telas, i + k + 2);
          ctx.fillRect(bx + 80, base - 13 - k * 8, 16, 7);
          ctx.fillStyle = "rgba(40,30,18,.34)";
          ctx.fillRect(bx + 80, base - 13 - k * 8, 16, 2);
        }
      });

      // LOS CONOS DE ESPECIAS del suelo, que es puro color contra la tierra
      repetir(ctx, cam, 92, 0.78, (x, i) => {
        const bx = x + 16, base = 382;
        const colores = ["#c9622c", "#d8b43c", "#8a4a2c", "#6e8a3a"];
        for (let k = 0; k < 2; k++) {
          const px = bx + k * 15;
          ctx.fillStyle = "#6e5a34";
          ctx.fillRect(px - 1, base - 6, 13, 6);
          ctx.fillStyle = elige(colores, i + k);
          ctx.beginPath();
          ctx.moveTo(px, base - 6);
          ctx.lineTo(px + 5, base - 17);
          ctx.lineTo(px + 11, base - 6);
          ctx.closePath(); ctx.fill();
        }
      });
      ctx.fillStyle = "#a89066";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el polvo de la medina suspendido en la luz
      for (let i = 0; i < 24; i++) {
        const x = (i * 139 + t * 0.4) % 1000 - 40;
        const y = 120 + ((i * 67) % 210) + Math.sin(t / 34 + i) * 8;
        ctx.fillStyle = `rgba(250,240,208,${(0.05 + 0.06 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 3, 3);
      }
      // y los vencejos que anidan en las azoteas
      for (let i = 0; i < 5; i++) {
        const x = (i * 253 + t * 2.4) % 1050 - 60;
        const y = 70 + ((i * 47) % 62) + Math.sin(t / 13 + i) * 8;
        ctx.fillStyle = "rgba(44,38,28,.70)";
        ctx.fillRect(x, y, 6, 2);
        ctx.fillRect(x - 3, y - 2, 4, 2);
        ctx.fillRect(x + 5, y - 2, 4, 2);
      }
    },
  },

  giza: {
    nombre: "Egipto",
    cielo: [[0, "#4f93c4"], [0.4, "#9fc0cc"], [0.7, "#e8d8a8"], [0.8, "#3a3026"], [1, "#1c1710"]],
    suelo: { cara: "#d8bc82", borde: "#eed9a4", tierra: "#6b5330", plataforma: "#b08a4e", plataformaBorde: "#e0c070" },
    acento: "#3f6f9a",

    bichos: ["esfinge", "momia", "papiro", "ojo", "escarabajo", "camello"],
    nombresBichos: [
      "La Esfinge que Manda a Optimizar",
      "La Momia del Insumo que No Se Mueve",
      "El Papiro que Confunde Marginal con Medio",
      "El Ojo que No Ve la Diferencia",
      "El Escarabajo que Empuja al Infinito",
      "El Camello del Alquiler que No Se Paga",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "faraon",
    nombreJefe: "El Faraón de la Pirámide para Ayer",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de Ra, blanco de tan fuerte
      ctx.fillStyle = "rgba(255,246,206,.26)";
      ctx.beginPath(); ctx.arc(188, 64, 66, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,236,.86)";
      ctx.beginPath(); ctx.arc(188, 64, 25, 0, Math.PI * 2); ctx.fill();

      // LAS TRES PIRÁMIDES, lejos y en la bruma del calor
      repetir(ctx, cam, 436, 0.04, (x, i) => {
        const base = 306;
        const tres = [[0, 118], [112, 96], [206, 64]];
        for (const [dx, alto] of tres) {
          const bx = x + dx;
          ctx.fillStyle = "rgba(206,178,124,.72)";
          ctx.beginPath();
          ctx.moveTo(bx - alto * 0.78, base);
          ctx.lineTo(bx, base - alto);
          ctx.lineTo(bx + alto * 0.78, base);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(176,144,94,.66)";       // la cara en sombra
          ctx.beginPath();
          ctx.moveTo(bx, base - alto);
          ctx.lineTo(bx + alto * 0.78, base);
          ctx.lineTo(bx, base);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(246,232,196,.40)";      // lo que queda del revestimiento
          ctx.beginPath();
          ctx.moveTo(bx, base - alto);
          ctx.lineTo(bx + 9, base - alto + 26);
          ctx.lineTo(bx - 9, base - alto + 26);
          ctx.closePath(); ctx.fill();
        }
      });

      // LAS DUNAS, que es lo único que hay detrás de todo
      repetir(ctx, cam, 232, 0.06, (x, i) => {
        const base = 306, alto = 32 + ((i * 29) % 26);
        ctx.fillStyle = elige(["#d9bc84", "#cfae76", "#e2c792"], i);
        ctx.beginPath();
        ctx.moveTo(x - 30, base);
        ctx.quadraticCurveTo(x + 60, base - alto, x + 170, base);
        ctx.closePath(); ctx.fill();
      });

      // EL TEMPLO: el pilono en talud y sus dos obeliscos al frente
      repetir(ctx, cam, 512, 0.12, (x, i) => {
        const bx = x + 70, base = 306;
        ctx.fillStyle = "#d4b47c";
        ctx.beginPath();                                // el pilono, más ancho abajo
        ctx.moveTo(bx - 8, base);
        ctx.lineTo(bx + 4, base - 92);
        ctx.lineTo(bx + 52, base - 92);
        ctx.lineTo(bx + 64, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(122,94,54,.30)";
        for (let py = base - 84; py < base - 6; py += 13) ctx.fillRect(bx - 4, py, 64, 2);
        ctx.fillStyle = "#3f3222";                      // el portón del medio
        ctx.fillRect(bx + 22, base - 46, 16, 46);
        ctx.fillStyle = "#c2a06a";                      // la cornisa de gola
        ctx.fillRect(bx + 2, base - 100, 52, 9);
        for (const d of [-26, 82]) {                    // los dos obeliscos
          ctx.fillStyle = "#a4714a";                  // granito rojo de Asuán
          ctx.beginPath();
          ctx.moveTo(bx + d, base);
          ctx.lineTo(bx + d + 2, base - 112);
          ctx.lineTo(bx + d + 12, base - 112);
          ctx.lineTo(bx + d + 14, base);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#e6c87a";                    // la punta dorada
          ctx.beginPath();
          ctx.moveTo(bx + d + 2, base - 112);
          ctx.lineTo(bx + d + 7, base - 126);
          ctx.lineTo(bx + d + 12, base - 112);
          ctx.closePath(); ctx.fill();
        }
      });

      // EL POBLADO DE LOS OBREROS: adobe, techos planos y palmeras entre casa y casa
      repetir(ctx, cam, 124, 0.22, (x, i) => {
        const bx = x, base = 306;
        const alto = 34 + ((i * 17) % 16);
        ctx.fillStyle = elige(["#c69a62", "#b88a54", "#d0a76e"], i);
        ctx.fillRect(bx, base - alto, 46, alto);
        ctx.fillStyle = "#8a6a3e";                      // las vigas que asoman del techo
        ctx.fillRect(bx - 3, base - alto - 4, 52, 5);
        for (let px = bx - 1; px < bx + 48; px += 9) ctx.fillRect(px, base - alto - 7, 3, 4);
        ctx.fillStyle = "rgba(58,44,26,.52)";           // los ventanucos chicos
        for (let px = bx + 7; px < bx + 40; px += 14) ctx.fillRect(px, base - alto + 12, 7, 8);
        ctx.fillStyle = "#3f3222";
        ctx.fillRect(bx + 18, base - 17, 11, 17);       // la puerta
        if (i % 2 === 0) {                              // una palmera entre las casas
          const px = bx + 56;
          ctx.fillStyle = "#8a6a3e";
          ctx.fillRect(px, base - 44, 4, 44);
          ctx.fillStyle = "#4a7a3a";
          for (const [dx, dy] of [[-13, -4], [-9, -11], [9, -11], [13, -4], [0, -14]]) {
            ctx.beginPath();
            ctx.ellipse(px + 2 + dx, base - 46 + dy, 9, 4, dx * 0.06, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // EL PLANO DEL SUELO: del pie del poblado al arenal, sin cortes. En el
      // medio va EL NILO, que es de donde vive todo esto
      ctx.fillStyle = "#4a7a3a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#3f7f96";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#58a0ad";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 34; i++) {                    // los reflejos sobre el agua
        const x = (i * 52 - cam * 0.17) % 1060 - 60;
        ctx.fillStyle = "rgba(226,240,236,.30)";
        ctx.fillRect(x, 326 + ((i * 9) % 16), 24, 2);
        ctx.fillStyle = "rgba(28,62,74,.24)";
        ctx.fillRect(x + 12, 334 + ((i * 7) % 12), 18, 2);
      }
      for (let i = 0; i < 20; i++) {                    // los juncos de la orilla
        const x = (i * 88 - cam * 0.17) % 1040 - 40;
        ctx.fillStyle = "#3f6b32";
        for (let k = 0; k < 4; k++) ctx.fillRect(x + k * 3, 344 - k % 2 * 4, 2, 10);
      }
      ctx.fillStyle = "#d8bc82";                        // el arenal de la obra
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#e8d2a0";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 40; i++) {
        const x = (i * 41 - cam * 0.5) % 980 - 40;
        ctx.fillStyle = "rgba(120,96,54,.16)";
        ctx.fillRect(x, 358 + ((i * 11) % 18), 14, 3);
      }

      // LA RAMPA DE LA OBRA con los bloques subiendo: el insumo fijo, a la vista
      repetir(ctx, cam, 392, 0.28, (x, i) => {
        const bx = x + 30, base = 350;
        ctx.fillStyle = "#c2a06a";                      // el terraplén
        ctx.beginPath();
        ctx.moveTo(bx, base);
        ctx.lineTo(bx + 104, base - 44);
        ctx.lineTo(bx + 128, base - 44);
        ctx.lineTo(bx + 128, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(110,84,46,.34)";          // los travesaños de madera
        for (let k = 0; k < 9; k++) {
          ctx.fillRect(bx + 8 + k * 11, base - 4 - k * 4.6, 9, 3);
        }
        ctx.fillStyle = "#cfbb90";                      // los bloques que van subiendo
        for (const k of [2, 5]) {
          ctx.fillRect(bx + 14 + k * 13, base - 16 - k * 5.4, 16, 12);
          ctx.fillStyle = "rgba(96,74,40,.34)";
          ctx.fillRect(bx + 14 + k * 13, base - 16 - k * 5.4, 16, 3);
          ctx.fillStyle = "#cfbb90";
        }
      });

      // LA CANTERA: los sillares apilados y el cigoñal del agua
      repetir(ctx, cam, 286, 0.54, (x, i) => {
        const bx = x + 40, base = 382;
        for (let fila = 0; fila < 3; fila++) {          // la pila de sillares
          const ancho = 3 - fila;
          for (let k = 0; k < ancho; k++) {
            const px = bx + k * 22 + fila * 11, py = base - 14 - fila * 13;
            ctx.fillStyle = elige(["#c0a876", "#b49c68", "#cab684"], i + k + fila);
            ctx.fillRect(px, py, 21, 13);
            ctx.fillStyle = "rgba(96,74,40,.30)";
            ctx.fillRect(px, py, 21, 3);
            ctx.fillRect(px, py, 2, 13);
          }
        }
        const sx = bx + 96;                             // el cigoñal, para sacar agua
        ctx.fillStyle = "#8a6a3e";
        ctx.fillRect(sx, base - 40, 4, 40);
        ctx.save();
        ctx.translate(sx + 2, base - 40);
        ctx.rotate(-0.42);
        ctx.fillRect(-28, -2, 56, 4);
        ctx.restore();
        ctx.fillStyle = "#6b5330";
        ctx.fillRect(sx + 24, base - 34, 9, 8);         // el balde colgado
      });

      // LAS TINAJAS de agua y los haces de caña de la vereda
      repetir(ctx, cam, 102, 0.78, (x, i) => {
        const bx = x + 22, base = 382;
        ctx.fillStyle = "#b5733c";
        ctx.beginPath(); ctx.ellipse(bx + 6, base - 7, 7, 8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(bx + 4, base - 15, 5, 5);          // el cuello de la tinaja
        ctx.fillStyle = "#8a5228";
        ctx.fillRect(bx + 2, base - 16, 9, 3);
        if (i % 2 === 1) {                              // el haz de cañas atado
          ctx.fillStyle = "#b8a35c";
          for (let k = 0; k < 5; k++) ctx.fillRect(bx + 22 + k * 3, base - 20 + (k % 2) * 2, 2, 20);
          ctx.fillStyle = "#7a6a30";
          ctx.fillRect(bx + 21, base - 11, 16, 3);
        }
      });
      ctx.fillStyle = "#c2a97a";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el aire que tiembla sobre la arena, que acá no para nunca
      for (let i = 0; i < 20; i++) {
        const x = (i * 53 + Math.sin(t / 22 + i) * 9) % 1000 - 40;
        ctx.fillStyle = "rgba(255,246,206,.12)";
        ctx.fillRect(x, 352 + ((i * 7) % 28), 30, 2);
      }
      // la arena fina que corre a ras del suelo
      for (let i = 0; i < 26; i++) {
        const x = (i * 71 + t * 2.6) % 1040 - 40;
        ctx.fillStyle = "rgba(236,218,170,.34)";
        ctx.fillRect(x, 362 + ((i * 13) % 18), 7, 1);
      }
      // y los milanos dando vueltas, que es lo único que se mueve arriba
      for (let i = 0; i < 3; i++) {
        const x = 120 + i * 260 + Math.cos(t / 46 + i * 2) * 92;
        const y = 70 + ((i * 41) % 44) + Math.sin(t / 38 + i) * 13;
        const ala = Math.sin(t / 15 + i * 1.3) * 3;
        ctx.fillStyle = "rgba(58,44,30,.62)";
        ctx.fillRect(x, y, 4, 2);
        ctx.fillRect(x - 7, y - ala, 7, 2);
        ctx.fillRect(x + 4, y - ala, 7, 2);
      }
    },
  },

  mexico: {
    nombre: "México",
    cielo: [[0, "#3f86c4"], [0.4, "#8fb9cc"], [0.7, "#f0d9a8"], [0.8, "#3a2e24"], [1, "#1c140e"]],
    suelo: { cara: "#c49a62", borde: "#e0b87e", tierra: "#5a3e26", plataforma: "#a06a3a", plataformaBorde: "#e8c45a" },
    acento: "#c0392b",

    bichos: ["sombrero", "taco", "pinata", "chile", "maraca", "mascara"],
    nombresBichos: [
      "El Sombrero del Costo que No Se Mueve",
      "El Taco que No Suma las Dos Capas",
      "La Piñata que No Se Reparte",
      "El Chile del Fijo Medio que No Baja",
      "La Maraca que No Ve el Espejo",
      "La Máscara que No Sabe Dónde Cruza",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "catrina",
    nombreJefe: "La Catrina de la Tabla Completa",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de mediodía
      ctx.fillStyle = "rgba(255,244,196,.26)";
      ctx.beginPath(); ctx.arc(560, 68, 60, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,250,228,.82)";
      ctx.beginPath(); ctx.arc(560, 68, 24, 0, Math.PI * 2); ctx.fill();

      // LAS NUBES de altura, bien separadas
      repetir(ctx, cam, 306, 0.03, (x, i) => {
        const by = 40 + ((i * 51) % 60);
        ctx.fillStyle = "rgba(252,250,244,.46)";
        ctx.fillRect(x, by, 120, 9);
        ctx.fillRect(x + 24, by - 7, 72, 8);
      });

      // EL VOLCÁN con su penacho, y la sierra alrededor
      repetir(ctx, cam, 478, 0.05, (x, i) => {
        const bx = x + 60, base = 306, alto = 148;
        ctx.fillStyle = "rgba(132,120,142,.70)";
        ctx.beginPath();
        ctx.moveTo(bx - 112, base);
        ctx.lineTo(bx - 10, base - alto);
        ctx.lineTo(bx + 10, base - alto);
        ctx.lineTo(bx + 112, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(246,246,250,.80)";        // la nieve de la cumbre
        ctx.beginPath();
        ctx.moveTo(bx - 10, base - alto);
        ctx.lineTo(bx + 10, base - alto);
        ctx.lineTo(bx + 34, base - alto + 34);
        ctx.lineTo(bx - 34, base - alto + 34);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(216,214,210,.44)";        // la fumarola
        for (let k = 0; k < 4; k++) {
          ctx.fillRect(bx - 6 + k * 7, base - alto - 12 - k * 11, 17, 8);
        }
      });

      // LA PARROQUIA: cantera rosa, dos torres y la cúpula de azulejos
      repetir(ctx, cam, 468, 0.12, (x, i) => {
        const bx = x + 50, base = 306;
        ctx.fillStyle = "#c98a86";
        ctx.fillRect(bx, base - 64, 96, 64);
        for (const d of [0, 82]) {                      // las dos torres
          ctx.fillStyle = "#c98a86";
          ctx.fillRect(bx + d - 4, base - 112, 22, 112);
          ctx.fillStyle = "#b5746e";
          ctx.fillRect(bx + d - 7, base - 118, 28, 8);
          ctx.fillStyle = "#e8c45a";                    // el remate
          ctx.beginPath();
          ctx.moveTo(bx + d - 6, base - 118);
          ctx.lineTo(bx + d + 7, base - 134);
          ctx.lineTo(bx + d + 20, base - 118);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(60,44,40,.44)";
          ctx.fillRect(bx + d + 3, base - 104, 8, 13);
        }
        ctx.fillStyle = "#3f8a9a";                      // la cúpula de azulejos
        ctx.beginPath();
        ctx.moveTo(bx + 30, base - 64);
        ctx.quadraticCurveTo(bx + 48, base - 112, bx + 66, base - 64);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(242,236,220,.46)";
        for (const d of [38, 48, 58]) ctx.fillRect(bx + d, base - 86, 3, 22);
        ctx.fillStyle = "rgba(244,238,222,.56)";        // el rosetón
        ctx.beginPath(); ctx.arc(bx + 48, base - 42, 9, 0, Math.PI * 2); ctx.fill();
      });

      // LAS CASAS DE COLORES, con sus rejas y el PAPEL PICADO de una a otra
      repetir(ctx, cam, 112, 0.22, (x, i) => {
        const bx = x, base = 306;
        const alto = 42 + ((i * 19) % 18);
        ctx.fillStyle = elige(["#d9603c", "#e0a83c", "#4a8a7a", "#b5486a", "#5f7fb5"], i);
        ctx.fillRect(bx, base - alto, 48, alto);
        ctx.fillStyle = "#a8572f";                      // la teja
        ctx.fillRect(bx - 3, base - alto - 6, 54, 7);
        ctx.fillStyle = "rgba(246,240,224,.62)";        // las ventanas
        for (let py = base - alto + 10; py < base - 20; py += 18) {
          ctx.fillRect(bx + 7, py, 12, 12);
          ctx.fillRect(bx + 29, py, 12, 12);
          ctx.fillStyle = "rgba(60,46,36,.46)";         // las rejas de hierro
          for (const px of [7, 29]) for (let k = 0; k < 4; k++) ctx.fillRect(bx + px + k * 3, py, 1, 12);
          ctx.fillStyle = "rgba(246,240,224,.62)";
        }
        ctx.fillStyle = "#6b4a2a";
        ctx.fillRect(bx + 18, base - 19, 13, 19);       // la puerta de madera
        if (i % 2 === 0) {                              // EL PAPEL PICADO, de casa a casa
          const ry = base - alto - 2;
          ctx.strokeStyle = "rgba(60,46,36,.40)";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(bx + 46, ry); ctx.quadraticCurveTo(bx + 76, ry + 10, bx + 106, ry); ctx.stroke();
          for (let k = 0; k < 6; k++) {
            const px = bx + 50 + k * 10;
            const py = ry + Math.round(9 * Math.sin((Math.PI * (k + 0.5)) / 6));
            ctx.fillStyle = elige(["#e8c45a", "#c0392b", "#3f8a5a", "#5f7fb5", "#e07ab5"], i + k);
            ctx.fillRect(px, py, 8, 9);
          }
        }
      });

      // EL SUELO: del pie de las casas al adoquín, sin cortes. En el medio van
      // LOS MAGUEYES, que es lo que se ve desde cualquier cerro
      ctx.fillStyle = "#5c7a3a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#93a86a";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 24; i++) {                    // las hileras de maguey
        const x = (i * 72 - cam * 0.16) % 1060 - 60;
        const fila = i % 2;
        const by = 334 + fila * 12;
        ctx.fillStyle = elige(["#6f8f52", "#7e9c5e", "#5f8046"], i);
        ctx.fillRect(x, 320 + fila * 13, 64, 11);
        ctx.fillStyle = "#4a7a5a";                      // las pencas abiertas
        for (let k = 0; k < 3; k++) {
          const px = x + 10 + k * 22;
          for (const dx of [-6, -2, 2, 6]) {
            ctx.beginPath();
            ctx.moveTo(px, by);
            ctx.lineTo(px + dx, by - 9);
            ctx.lineTo(px + dx * 0.4, by - 1);
            ctx.closePath(); ctx.fill();
          }
        }
      }
      ctx.fillStyle = "#c49a62";                        // el adoquín de la plaza
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#d8b07a";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 44; i++) {
        const x = (i * 37 - cam * 0.5) % 980 - 40;
        ctx.fillStyle = "rgba(90,62,38,.16)";
        ctx.fillRect(x, 358 + ((i * 11) % 18), 12, 4);
      }

      // EL PUESTO DEL MERCADO, con su manta y sus ollas de barro
      repetir(ctx, cam, 304, 0.54, (x, i) => {
        const bx = x + 40, base = 382;
        ctx.fillStyle = "#6b4a2a";                      // los parantes
        ctx.fillRect(bx, base - 44, 4, 44);
        ctx.fillRect(bx + 84, base - 44, 4, 44);
        ctx.fillStyle = elige(["#c0392b", "#3f8a5a", "#5f7fb5"], i);
        ctx.fillRect(bx - 6, base - 50, 100, 10);       // la manta de arriba
        ctx.fillStyle = "rgba(248,242,226,.44)";
        for (let px = bx - 2; px < bx + 92; px += 12) ctx.fillRect(px, base - 50, 5, 10);
        ctx.fillStyle = "#8a5a2a";                      // el tablón
        ctx.fillRect(bx - 2, base - 22, 92, 5);
        for (let k = 0; k < 4; k++) {                   // las ollas de barro encima
          const px = bx + 6 + k * 21;
          ctx.fillStyle = elige(["#b5733c", "#9a5a2e", "#c98a4e"], i + k);
          ctx.beginPath(); ctx.ellipse(px + 7, base - 29, 8, 7, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#7a4a22";
          ctx.fillRect(px + 4, base - 37, 7, 3);
        }
      });

      // LAS MACETAS de cempasúchil de la vereda
      repetir(ctx, cam, 96, 0.78, (x, i) => {
        const bx = x + 18, base = 382;
        ctx.fillStyle = "#b5733c";
        ctx.fillRect(bx, base - 9, 15, 9);
        ctx.fillStyle = "#8a5228";
        ctx.fillRect(bx - 1, base - 11, 17, 3);
        ctx.fillStyle = "#4a7a3a";
        ctx.fillRect(bx + 2, base - 15, 11, 5);
        ctx.fillStyle = "#e8882c";                      // las flores naranjas
        for (let k = 0; k < 3; k++) {
          ctx.beginPath(); ctx.arc(bx + 3 + k * 5, base - 18, 3, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.fillStyle = "#a8884f";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el calor que tiembla sobre el adoquín
      for (let i = 0; i < 16; i++) {
        const x = (i * 63 + Math.sin(t / 24 + i) * 8) % 1000 - 40;
        ctx.fillStyle = "rgba(255,244,196,.11)";
        ctx.fillRect(x, 348 + ((i * 9) % 30), 28, 2);
      }
      // y los zopilotes planeando, que no mueven un ala
      for (let i = 0; i < 3; i++) {
        const x = 100 + i * 280 + Math.cos(t / 52 + i * 2) * 96;
        const y = 82 + ((i * 43) % 46) + Math.sin(t / 40 + i) * 12;
        ctx.fillStyle = "rgba(46,38,34,.60)";
        ctx.fillRect(x, y, 4, 2);
        ctx.fillRect(x - 8, y - 1, 8, 2);
        ctx.fillRect(x + 4, y - 1, 8, 2);
      }
    },
  },

  rio: {
    nombre: "Brasil",
    cielo: [[0, "#2f86c8"], [0.4, "#7fb6d8"], [0.7, "#f2dcb0"], [0.8, "#2e3028"], [1, "#161a12"]],
    suelo: { cara: "#e0cc9a", borde: "#f0e0b8", tierra: "#6b5a38", plataforma: "#a07a44", plataformaBorde: "#e8c45a" },
    acento: "#2f8a5a",

    bichos: ["balon", "tucan", "tamborim", "chancleta", "pluma", "capivara"],
    nombresBichos: [
      "El Balón que Se Saltea la Receta",
      "El Tucán que No Separa Fijo de Variable",
      "El Tamborim que Quiere Derivar",
      "La Chancleta que Cree que Atípico Es Raro",
      "La Pluma que Dibuja Us de Más",
      "La Capivara del Intercepto Engañoso",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "momo",
    nombreJefe: "El Rei Momo del Tope Ignorado",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de la tarde, bien alto
      ctx.fillStyle = "rgba(255,246,210,.24)";
      ctx.beginPath(); ctx.arc(236, 70, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,232,.84)";
      ctx.beginPath(); ctx.arc(236, 70, 24, 0, Math.PI * 2); ctx.fill();

      // LAS NUBES de calor, gordas y despacio
      repetir(ctx, cam, 318, 0.03, (x, i) => {
        const by = 38 + ((i * 49) % 56);
        ctx.fillStyle = "rgba(252,250,246,.50)";
        ctx.fillRect(x, by, 124, 12);
        ctx.fillRect(x + 20, by - 8, 80, 9);
      });

      // LOS MORROS DE GRANITO, que es la silueta que no tiene ningún otro lado:
      // paredones redondeados que caen derecho al agua
      repetir(ctx, cam, 352, 0.05, (x, i) => {
        const base = 318;
        for (const [dx, ancho, alto] of [[0, 78, 128], [96, 56, 92], [168, 104, 162]]) {
          const bx = x + dx;
          ctx.fillStyle = elige(["rgba(108,118,112,.80)", "rgba(96,106,100,.80)"], i + dx);
          ctx.beginPath();
          ctx.moveTo(bx, base);
          ctx.quadraticCurveTo(bx + ancho * 0.12, base - alto * 0.94, bx + ancho * 0.5, base - alto);
          ctx.quadraticCurveTo(bx + ancho * 0.88, base - alto * 0.94, bx + ancho, base);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(58,104,62,.56)";        // la selva trepando el morro
          ctx.beginPath();
          ctx.moveTo(bx, base);
          ctx.quadraticCurveTo(bx + ancho * 0.3, base - alto * 0.44, bx + ancho * 0.56, base - alto * 0.36);
          ctx.quadraticCurveTo(bx + ancho * 0.8, base - alto * 0.3, bx + ancho, base);
          ctx.closePath(); ctx.fill();
        }
      });

      // EL CASARÍO COLONIAL, cada casa de un color y con su balconcito
      repetir(ctx, cam, 108, 0.2, (x, i) => {
        const bx = x, base = 318;
        const alto = 46 + ((i * 21) % 20);
        ctx.fillStyle = elige(["#e0632c", "#3f8a9a", "#e8b43c", "#c04a7a", "#5f9a4a", "#5f7fc0"], i);
        ctx.fillRect(bx, base - alto, 44, alto);
        ctx.fillStyle = "#f4eede";                      // la cornisa
        ctx.fillRect(bx - 3, base - alto - 5, 50, 6);
        ctx.fillStyle = "rgba(246,240,226,.72)";        // las ventanas altas
        for (let py = base - alto + 9; py < base - 24; py += 17) {
          for (const px of [7, 26]) {
            ctx.fillRect(bx + px, py, 11, 13);
            ctx.fillStyle = "rgba(60,46,36,.40)";
            ctx.fillRect(bx + px, py + 6, 11, 1);
            ctx.fillStyle = "rgba(246,240,226,.72)";
          }
        }
        ctx.fillStyle = "#6b4a2a";
        ctx.fillRect(bx + 16, base - 22, 13, 22);       // la puerta
        if (i % 3 === 0) {                              // una palmera entre las casas
          const px = bx + 52;
          ctx.fillStyle = "#8a6a3e";
          ctx.fillRect(px, base - 56, 5, 56);
          ctx.fillStyle = "#2f7a3a";
          for (const [dx, dy] of [[-16, -3], [-11, -11], [11, -11], [16, -3], [0, -15]]) {
            ctx.beginPath();
            ctx.ellipse(px + 2 + dx, base - 58 + dy, 11, 4, dx * 0.05, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // EL SUELO: del pie del casarío al paseo, sin cortes. En el medio va EL
      // MAR, y abajo LA VEREDA DE OLAS, que es la postal de la playa
      ctx.fillStyle = "#3f7a4a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#2f7f9a";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#46a0b4";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 6);
      for (let i = 0; i < 30; i++) {                    // la espuma de las olas
        const x = (i * 58 - cam * 0.17) % 1060 - 60;
        ctx.fillStyle = "rgba(238,248,246,.44)";
        ctx.fillRect(x, 328 + ((i * 11) % 14), 26, 2);
        ctx.fillStyle = "rgba(22,66,80,.26)";
        ctx.fillRect(x + 14, 338 + ((i * 7) % 8), 20, 2);
      }
      ctx.fillStyle = "#f0e4c4";                        // la arena del borde
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 6);
      ctx.fillStyle = "#e6dabe";                        // el paseo
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 26; i++) {                    // LAS OLAS DEL MOSAICO
        const x = (i * 44 - cam * 0.5) % 1060 - 60;
        ctx.fillStyle = "rgba(104,94,78,.46)";          // la ola, apagada a propósito
        ctx.beginPath();
        ctx.moveTo(x, 356);
        ctx.quadraticCurveTo(x + 11, 348, x + 22, 356);
        ctx.quadraticCurveTo(x + 33, 364, x + 44, 356);
        ctx.lineTo(x + 44, 362);
        ctx.quadraticCurveTo(x + 33, 370, x + 22, 362);
        ctx.quadraticCurveTo(x + 11, 354, x, 362);
        ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x, 370);
        ctx.quadraticCurveTo(x + 11, 362, x + 22, 370);
        ctx.quadraticCurveTo(x + 33, 378, x + 44, 370);
        ctx.lineTo(x + 44, 376);
        ctx.quadraticCurveTo(x + 33, 384, x + 22, 376);
        ctx.quadraticCurveTo(x + 11, 368, x, 376);
        ctx.closePath(); ctx.fill();
      }

      // LA BARRACA DE LA PLAYA, con su techo de paja y la sombrilla al lado
      repetir(ctx, cam, 296, 0.54, (x, i) => {
        const bx = x + 40, base = 382;
        ctx.fillStyle = "#c2a060";                      // el mostrador
        ctx.fillRect(bx, base - 26, 74, 26);
        ctx.fillStyle = "#8a6a3a";
        ctx.fillRect(bx, base - 26, 74, 4);
        ctx.fillStyle = elige(["#c0392b", "#2f8a5a", "#e8902c"], i);
        ctx.fillRect(bx + 6, base - 18, 62, 8);         // la franja pintada
        ctx.fillStyle = "#b5934a";                      // el techo de paja
        ctx.beginPath();
        ctx.moveTo(bx - 10, base - 26);
        ctx.lineTo(bx + 37, base - 50);
        ctx.lineTo(bx + 84, base - 26);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(110,86,42,.34)";
        for (let k = 0; k < 6; k++) ctx.fillRect(bx - 4 + k * 14, base - 32, 10, 3);
        const sx = bx + 98;                             // la sombrilla
        ctx.fillStyle = "#8a6a3a";
        ctx.fillRect(sx, base - 34, 3, 34);
        ctx.fillStyle = elige(["#e8c45a", "#3f7fc0"], i);
        ctx.beginPath(); ctx.ellipse(sx + 1, base - 34, 20, 7, 0, Math.PI, 0); ctx.fill();
      });

      // LOS COCOS en el borde del paseo
      repetir(ctx, cam, 94, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = "#6b4a2a";
        for (let k = 0; k < 3; k++) {
          ctx.beginPath(); ctx.arc(bx + k * 8, base - 5, 5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "#8a6a3a";
        ctx.fillRect(bx - 3, base - 1, 24, 2);
      });
      ctx.fillStyle = "#c2b89a";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el calor que tiembla sobre el mosaico
      for (let i = 0; i < 16; i++) {
        const x = (i * 59 + Math.sin(t / 23 + i) * 8) % 1000 - 40;
        ctx.fillStyle = "rgba(255,246,210,.10)";
        ctx.fillRect(x, 350 + ((i * 9) % 28), 28, 2);
      }
      // y las flores del ipê, que caen todo el tiempo
      for (let i = 0; i < 22; i++) {
        const x = (i * 83 + t * 0.7 + Math.sin(t / 17 + i) * 14) % 1040 - 40;
        const y = (i * 61 + t * 1.5) % 420;
        ctx.fillStyle = i % 3 ? "rgba(238,186,56,.60)" : "rgba(226,146,196,.52)";
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },

  egeo: {
    nombre: "Grecia",
    cielo: [[0, "#1f7ac4"], [0.4, "#6fb0d8"], [0.7, "#e4e6dc"], [0.8, "#2e3230"], [1, "#141a18"]],
    suelo: { cara: "#e6e0d2", borde: "#f6f2e8", tierra: "#8a7f68", plataforma: "#c2b89c", plataformaBorde: "#3f7fb5" },
    acento: "#2f7fb5",

    bichos: ["columna", "lechuza", "anfora", "corintio", "rayo", "olivo"],
    nombresBichos: [
      "La Columna que Afirma sin Demostrar",
      "La Lechuza que Cree lo que Lee",
      "El Ánfora del Fijo Medio al Revés",
      "El Casco de la Etapa Equivocada",
      "El Rayo de la Relación Directa",
      "El Olivo del Costo Total que Baja",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "oraculo",
    nombreJefe: "El Oráculo que Responde sin Demostrar",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol del Egeo, que no perdona
      ctx.fillStyle = "rgba(255,250,222,.24)";
      ctx.beginPath(); ctx.arc(642, 62, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,240,.90)";
      ctx.beginPath(); ctx.arc(642, 62, 23, 0, Math.PI * 2); ctx.fill();

      // alguna nube suelta, pocas y finitas
      repetir(ctx, cam, 388, 0.03, (x, i) => {
        const by = 44 + ((i * 57) % 44);
        ctx.fillStyle = "rgba(252,252,248,.40)";
        ctx.fillRect(x, by, 104, 7);
        ctx.fillRect(x + 22, by - 5, 58, 5);
      });

      // LAS OTRAS ISLAS en el horizonte, achatadas por la distancia
      repetir(ctx, cam, 296, 0.04, (x, i) => {
        const base = 318, alto = 30 + ((i * 37) % 26);
        ctx.fillStyle = "rgba(126,142,150,.46)";
        ctx.beginPath();
        ctx.moveTo(x - 40, base);
        ctx.quadraticCurveTo(x + 58, base - alto, x + 158, base);
        ctx.closePath(); ctx.fill();
      });

      // EL PUEBLO BLANCO trepado al acantilado, con sus cúpulas azules
      repetir(ctx, cam, 238, 0.12, (x, i) => {
        const bx = x + 20, base = 306;
        /* la roca del acantilado sobre la que se apoya todo */
        ctx.fillStyle = "rgba(150,136,112,.70)";
        ctx.beginPath();
        ctx.moveTo(bx - 30, base);
        ctx.lineTo(bx + 10, base - 56);
        ctx.lineTo(bx + 120, base - 48);
        ctx.lineTo(bx + 170, base);
        ctx.closePath(); ctx.fill();
        /* las casitas cúbicas, apiladas en escalones */
        for (let k = 0; k < 7; k++) {
          const px = bx + k * 22 - 10;
          const alto = 24 + ((k * 13 + i * 7) % 16);
          const py = base - 30 - ((k * 11 + i * 5) % 22);
          ctx.fillStyle = elige(["#ece5d4", "#e4dccb", "#f2ebdd"], k + i);
          ctx.fillRect(px, py, 26, alto);
          ctx.fillStyle = "rgba(140,128,106,.26)";
          ctx.fillRect(px, py, 26, 2);
          ctx.fillStyle = "#2f7fb5";                   // la puerta o la ventana, azul
          ctx.fillRect(px + 9, py + alto - 11, 8, 11);
          if ((k + i) % 3 === 0) {                     // y cada tanto, LA CÚPULA
            ctx.fillStyle = "#2f7fb5";
            ctx.beginPath();
            ctx.moveTo(px + 1, py);
            ctx.quadraticCurveTo(px + 13, py - 26, px + 25, py);
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = "#f6f2e8";
            ctx.fillRect(px + 12, py - 24, 3, 7);      // la crucecita
            ctx.fillRect(px + 10, py - 22, 7, 3);
          }
        }
      });

      // EL MOLINO DE LAS CÍCLADAS, blanco y con su techo de paja
      repetir(ctx, cam, 412, 0.2, (x, i) => {
        const bx = x + 150, base = 306;
        ctx.fillStyle = "#f6f2e8";
        ctx.fillRect(bx, base - 44, 30, 44);
        ctx.fillStyle = "#8a7246";                      // el techo cónico
        ctx.beginPath();
        ctx.moveTo(bx - 5, base - 44);
        ctx.lineTo(bx + 15, base - 64);
        ctx.lineTo(bx + 35, base - 44);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(140,128,106,.30)";
        ctx.fillRect(bx + 11, base - 30, 8, 10);
        ctx.strokeStyle = "rgba(90,80,62,.72)";         // las aspas
        ctx.lineWidth = 2;
        const giro = t / 90;
        for (let k = 0; k < 6; k++) {
          const ang = giro + (k / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(bx + 15, base - 54);
          ctx.lineTo(bx + 15 + Math.cos(ang) * 19, base - 54 + Math.sin(ang) * 19);
          ctx.stroke();
        }
        ctx.lineWidth = 1;
      });

      // EL SUELO: del pie del pueblo al sendero, sin cortes. En el medio va EL
      // MAR EGEO, que es de ese azul y de ningún otro
      ctx.fillStyle = "#9a8f74";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#1f6fa8";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#2f8ec0";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 7);
      for (let i = 0; i < 32; i++) {                    // las crestas blancas
        const x = (i * 56 - cam * 0.17) % 1060 - 60;
        ctx.fillStyle = "rgba(244,250,250,.46)";
        ctx.fillRect(x, 327 + ((i * 11) % 13), 22, 2);
        ctx.fillStyle = "rgba(14,52,80,.26)";
        ctx.fillRect(x + 12, 337 + ((i * 7) % 9), 16, 2);
      }
      ctx.fillStyle = "#d9d2c0";                        // el sendero encalado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#e8e2d2";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 30; i++) {                    // las juntas pintadas de blanco
        const x = (i * 38 - cam * 0.5) % 1000 - 40;
        ctx.strokeStyle = "rgba(252,250,244,.90)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, 356);
        ctx.quadraticCurveTo(x + 10, 364, x + 20, 356);
        ctx.quadraticCurveTo(x + 30, 348, x + 38, 358);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + 4, 372);
        ctx.quadraticCurveTo(x + 14, 378, x + 24, 372);
        ctx.stroke();
        ctx.lineWidth = 1;
      }

      // LA TERRAZA DEL CAFÉ: mesas y sillas azules bajo la pérgola
      repetir(ctx, cam, 288, 0.54, (x, i) => {
        const bx = x + 40, base = 382;
        ctx.fillStyle = "#f6f2e8";                      // el muro bajo del fondo
        ctx.fillRect(bx, base - 30, 92, 30);
        ctx.fillStyle = "#2f7fb5";
        ctx.fillRect(bx, base - 30, 92, 3);
        ctx.fillStyle = "#8a7246";                      // la pérgola de cañas
        ctx.fillRect(bx - 4, base - 46, 100, 4);
        for (let k = 0; k < 7; k++) ctx.fillRect(bx + 2 + k * 14, base - 46, 3, 8);
        ctx.fillStyle = "#6b5a3a";
        ctx.fillRect(bx - 2, base - 46, 4, 46); ctx.fillRect(bx + 92, base - 46, 4, 46);
        for (const px of [14, 56]) {                    // la mesita y sus dos sillas
          ctx.fillStyle = "#2f7fb5";
          ctx.fillRect(bx + px, base - 16, 18, 3);
          ctx.fillRect(bx + px + 8, base - 13, 3, 13);
          ctx.fillRect(bx + px - 7, base - 14, 5, 14);
          ctx.fillRect(bx + px + 20, base - 14, 5, 14);
        }
      });

      // LAS BUGANVILLAS, que es lo único que le pone color a tanto blanco
      repetir(ctx, cam, 92, 0.78, (x, i) => {
        const bx = x + 18, base = 382;
        ctx.fillStyle = "#f2ece0";
        ctx.fillRect(bx, base - 10, 14, 10);
        ctx.fillStyle = "#2f7fb5";
        ctx.fillRect(bx - 1, base - 12, 16, 3);
        ctx.fillStyle = "#4a7a3a";
        ctx.fillRect(bx + 3, base - 16, 9, 5);
        ctx.fillStyle = elige(["#c0397a", "#d44a8a", "#b02f6a"], i);
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          ctx.arc(bx + 2 + k * 4, base - 19 - ((k * 5) % 7), 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.fillStyle = "#cfc8b4";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el meltemi, que sopla de costado y levanta polvo del sendero
      for (let i = 0; i < 24; i++) {
        const x = (i * 77 + t * 3.1) % 1040 - 40;
        ctx.fillStyle = "rgba(246,242,232,.30)";
        ctx.fillRect(x, 356 + ((i * 13) % 22), 9, 1);
      }
      // y el brillo del sol picando sobre el agua
      for (let i = 0; i < 18; i++) {
        const x = (i * 59 + Math.sin(t / 15 + i) * 11) % 1020 - 40;
        ctx.fillStyle = "rgba(255,253,236,.40)";
        ctx.fillRect(x, 322 + ((i * 7) % 24), 4, 2);
      }
    },
  },

  /* =========================================================
     INGLATERRA — Londres en una mañana de llovizna: la torre del
     reloj, el puente de dos torres, la rueda, el Támesis y las casas
     de ladrillo. Va de gris porque los bichos casi todos son rojos.
     ========================================================= */
  londres: {
    nombre: "Inglaterra",
    cielo: [[0, "#4e5a70"], [0.38, "#8792a4"], [0.64, "#c4c8cc"], [0.8, "#34343a"], [1, "#1c1c20"]],
    suelo: { cara: "#5e6068", borde: "#8a8c94", tierra: "#3a3638", plataforma: "#8a4a3a", plataformaBorde: "#d4ccbc" },
    acento: "#c8262a",

    bichos: ["paraguas", "teterauk", "cabina", "buzon", "taxinegro", "guardia"],
    nombresBichos: [
      "El Paraguas que Ve Costos Fijos en el Largo Plazo",
      "La Tetera que Cree que el CMg Nunca Sube",
      "La Cabina que Cree que el Costo Total Baja",
      "El Buzón que Confunde Tangencia con Mínimo",
      "El Taxi que Cree que el CMg También Envuelve",
      "El Guardia que Mueve Todas las Curvas",
    ],
    andares: ["vuela", "salta", "guardia", "salta", "veloz", "patrulla"],
    jefe: "relojtorre",
    nombreJefe: "El Reloj que Cuenta las Máquinas",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol, que apenas se adivina detrás de las nubes
      ctx.fillStyle = "rgba(240,236,224,.20)";
      ctx.beginPath(); ctx.arc(590, 92, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(246,242,232,.55)";
      ctx.beginPath(); ctx.arc(590, 92, 18, 0, Math.PI * 2); ctx.fill();

      // las nubes bajas, en bandas largas y grises
      repetir(ctx, cam, 300, 0.04, (x, i) => {
        const by = 38 + ((i * 47) % 70);
        ctx.fillStyle = "rgba(222,226,232,.34)";
        ctx.fillRect(x, by, 150, 12);
        ctx.fillRect(x + 26, by - 9, 92, 10);
        ctx.fillStyle = "rgba(90,98,114,.20)";
        ctx.fillRect(x + 10, by + 12, 130, 4);
      });

      // LA RUEDA a lo lejos, con sus cabinas colgando
      repetir(ctx, cam, 980, 0.07, (x) => {
        const cx = x + 760, cy = 226, rr = 66;
        ctx.strokeStyle = "rgba(200,206,216,.70)";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 1;
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2 + t / 900;
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); ctx.stroke();
          ctx.fillStyle = "rgba(214,220,228,.85)";
          ctx.fillRect(cx + Math.cos(a) * rr - 3, cy + Math.sin(a) * rr - 2, 7, 5);
        }
        ctx.fillStyle = "rgba(160,166,178,.80)";               // las patas
        ctx.beginPath();
        ctx.moveTo(cx - 34, 306); ctx.lineTo(cx, cy); ctx.lineTo(cx + 6, cy);
        ctx.lineTo(cx - 24, 306); ctx.closePath(); ctx.fill();
      });

      // EL PARLAMENTO y LA TORRE DEL RELOJ: la fachada gótica larga con
      // sus agujas, y la torre con la esfera, que es la que da el nombre
      repetir(ctx, cam, 640, 0.11, (x) => {
        const bx = x + 40, base = 306;
        ctx.fillStyle = "#8f8a7c";                              // la fachada larga
        ctx.fillRect(bx, base - 52, 250, 52);
        ctx.fillStyle = "rgba(70,66,60,.30)";                   // las ventanas en hilera
        for (let px = bx + 8; px < bx + 244; px += 12) ctx.fillRect(px, base - 42, 4, 16);
        ctx.fillStyle = "#8f8a7c";                              // las agujitas del techo
        for (let px = bx + 4; px < bx + 250; px += 22) {
          ctx.beginPath();
          ctx.moveTo(px, base - 52); ctx.lineTo(px + 4, base - 66); ctx.lineTo(px + 8, base - 52);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#9a9484";                              // la torre grande del otro lado
        ctx.fillRect(bx + 200, base - 104, 40, 104);
        const tx = bx + 262;                                    // LA TORRE DEL RELOJ
        ctx.fillStyle = "#a39c8a";
        ctx.fillRect(tx, base - 150, 26, 150);
        ctx.fillStyle = "rgba(70,66,60,.26)";
        for (let py = base - 130; py < base - 10; py += 14) ctx.fillRect(tx + 5, py, 16, 6);
        ctx.fillStyle = "#b0a894";                              // el cuerpo de la esfera
        ctx.fillRect(tx - 3, base - 190, 32, 40);
        ctx.fillStyle = "#efe6cc";                              // la esfera
        ctx.beginPath(); ctx.arc(tx + 13, base - 170, 12, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#3a342c"; ctx.lineWidth = 2;         // las dos agujas cruzadas
        ctx.beginPath();
        ctx.moveTo(tx + 6, base - 177); ctx.lineTo(tx + 20, base - 163);
        ctx.moveTo(tx + 6, base - 163); ctx.lineTo(tx + 20, base - 177);
        ctx.stroke(); ctx.lineWidth = 1;
        ctx.fillStyle = "#6a6458";                              // el chapitel
        ctx.beginPath();
        ctx.moveTo(tx - 3, base - 190); ctx.lineTo(tx + 13, base - 232); ctx.lineTo(tx + 29, base - 190);
        ctx.closePath(); ctx.fill();
        ctx.fillRect(tx + 12, base - 244, 2, 12);
      });

      // EL PUENTE DE DOS TORRES, con la pasarela de arriba
      repetir(ctx, cam, 760, 0.17, (x) => {
        const bx = x + 470, base = 312;
        ctx.fillStyle = "#6a7488";                              // el tablero
        ctx.fillRect(bx - 40, base - 20, 260, 8);
        for (const d of [0, 140]) {
          ctx.fillStyle = "#8a8f9c";                            // las dos torres
          ctx.fillRect(bx + d, base - 92, 40, 92);
          ctx.fillStyle = "rgba(60,64,76,.36)";
          ctx.fillRect(bx + d + 14, base - 64, 12, 34);
          ctx.fillStyle = "#6a7488";
          for (const e of [0, 30]) {                            // los torreoncitos
            ctx.fillRect(bx + d + e, base - 106, 10, 14);
            ctx.beginPath();
            ctx.moveTo(bx + d + e - 1, base - 106); ctx.lineTo(bx + d + e + 5, base - 118);
            ctx.lineTo(bx + d + e + 11, base - 106); ctx.closePath(); ctx.fill();
          }
        }
        ctx.fillStyle = "#5a7aa0";                              // la pasarela alta, celeste
        ctx.fillRect(bx + 40, base - 84, 100, 8);
        ctx.strokeStyle = "rgba(90,122,160,.80)";               // y las cadenas a la orilla
        ctx.beginPath();
        ctx.moveTo(bx - 40, base - 20); ctx.quadraticCurveTo(bx - 14, base - 30, bx, base - 70);
        ctx.moveTo(bx + 180, base - 70); ctx.quadraticCurveTo(bx + 194, base - 30, bx + 220, base - 20);
        ctx.stroke();
      });

      // EL TÁMESIS, gris y con los reflejos cortados por la llovizna
      ctx.fillStyle = "#4a5a6a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 34);
      ctx.fillStyle = "#5c6e80";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 28; i++) {
        const x = (i * 61 - cam * 0.14) % 1060 - 60;
        ctx.fillStyle = "rgba(220,226,234,.24)";
        ctx.fillRect(x, 314 + ((i * 9) % 20), 24, 2);
      }

      // LAS CASAS DE LADRILLO en hilera, con ventanas blancas y chimeneas
      repetir(ctx, cam, 132, 0.30, (x, i) => {
        const alto = 54 + ((i * 31) % 20), base = 344;
        ctx.fillStyle = elige(["#7a4a3e", "#8a5446", "#6e4238", "#94604e"], i);
        ctx.fillRect(x, base - alto, 60, alto);
        ctx.fillStyle = "rgba(40,24,20,.22)";                   // las hiladas del ladrillo
        for (let py = base - alto + 4; py < base; py += 6) ctx.fillRect(x, py, 60, 1);
        ctx.fillStyle = "#e8e2d4";                              // las ventanas de guillotina
        for (const d of [8, 36]) {
          ctx.fillRect(x + d, base - alto + 10, 14, 16);
          ctx.fillStyle = "rgba(60,70,84,.55)";
          ctx.fillRect(x + d + 2, base - alto + 12, 10, 5);
          ctx.fillRect(x + d + 2, base - alto + 19, 10, 5);
          ctx.fillStyle = "#e8e2d4";
        }
        ctx.fillStyle = elige(["#1e2a3a", "#2a3a2a", "#4a1e22"], i);  // la puerta de color
        ctx.fillRect(x + 24, base - 22, 12, 22);
        ctx.fillStyle = "#5a3a32";                              // las chimeneas
        ctx.fillRect(x + 10, base - alto - 12, 10, 12);
        ctx.fillRect(x + 42, base - alto - 9, 8, 9);
        ctx.fillStyle = "#b85a3a";
        ctx.fillRect(x + 11, base - alto - 15, 3, 3); ctx.fillRect(x + 15, base - alto - 15, 3, 3);
      });

      // LA VEREDA y LA PISTA, que es donde se pelea
      ctx.fillStyle = "#8a8c90";
      ctx.fillRect(0, 344, CFG.ANCHO_VISTA, 6);
      ctx.fillStyle = "#4a4c52";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 24; i++) {                            // la línea discontinua del centro
        const x = (i * 52 - cam * 0.5) % 1040 - 40;
        ctx.fillStyle = "rgba(240,236,224,.55)";
        ctx.fillRect(x, 365, 26, 2);
      }

      // LOS FAROLES de hierro y las bancas del malecón, al frente
      repetir(ctx, cam, 210, 0.62, (x, i) => {
        const bx = x + 60, base = 382;
        ctx.fillStyle = "#24262c";
        ctx.fillRect(bx, base - 60, 4, 60);
        ctx.fillRect(bx - 4, base - 4, 12, 4);
        ctx.fillRect(bx - 6, base - 66, 16, 6);
        ctx.fillStyle = "rgba(255,226,150,.80)";                // la luz que sigue prendida
        ctx.fillRect(bx - 3, base - 72, 10, 6);
        ctx.fillStyle = "rgba(255,226,150,.12)";
        ctx.beginPath(); ctx.arc(bx + 2, base - 69, 14, 0, Math.PI * 2); ctx.fill();
        if (i % 2 === 0) {                                      // una banca de por medio
          ctx.fillStyle = "#3a2e26";
          ctx.fillRect(bx + 40, base - 14, 46, 4);
          ctx.fillRect(bx + 40, base - 24, 46, 3);
          ctx.fillStyle = "#24262c";
          ctx.fillRect(bx + 42, base - 14, 3, 14); ctx.fillRect(bx + 81, base - 14, 3, 14);
        }
      });
      ctx.fillStyle = "#34363c";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la llovizna fina, que cae inclinada y no para nunca
      ctx.fillStyle = "rgba(220,228,240,.30)";
      for (let i = 0; i < 70; i++) {
        const x = (i * 53 + t * 1.2) % 860 - 30;
        const y = (i * 97 + t * 6) % 420;
        ctx.fillRect(x, y, 1, 7);
        ctx.fillRect(x - 1, y + 7, 1, 3);
      }
      // y las palomas que cruzan bajo, entre la torre y el puente
      for (let i = 0; i < 4; i++) {
        const x = (i * 263 + t * 1.4) % 1060 - 60;
        const y = 120 + ((i * 47) % 70) + Math.sin(t / 17 + i) * 6;
        const ala = Math.sin(t / 6 + i * 1.7) * 3;
        ctx.fillStyle = "rgba(70,74,86,.80)";
        ctx.fillRect(x, y, 6, 3);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 6, y - ala, 5, 2);
      }
    },
  },

  /* =========================================================
     ESTADOS UNIDOS — Nueva York: los rascacielos, los taxis y la
     línea de montaje. Se trae del nivel de Estados Unidos de Eco 2.
     ========================================================= */
  manhattan: {
    nombre: "Estados Unidos",
    cielo: [[0, "#2b6fae"], [0.4, "#7fa8c4"], [0.7, "#e8d8bc"], [0.8, "#2e2a26"], [1, "#141210"]],
    suelo: { cara: "#6b6a66", borde: "#8a8884", tierra: "#3a3632", plataforma: "#8a6a3a", plataformaBorde: "#e8b41c" },
    acento: "#c0392b",

    bichos: ["hamburguesa", "carrito", "beisbol", "cohete", "dolar", "fichador"],
    nombresBichos: [
      "La Hamburguesa que No Suma los Exponentes",
      "El Carrito que Arma Mal la Línea de Montaje",
      "La Pelota que No Lee el Costo Medio",
      "El Cohete que Saca la Raíz al Revés",
      "El Dólar que Compra de los Dos",
      "El Fichador que Cree que el Corto Nunca Gana",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "aguila",
    nombreJefe: "El Águila que Arma el Costo de Largo Plazo",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol bajo del atardecer, metido entre las torres
      ctx.fillStyle = "rgba(255,226,170,.26)";
      ctx.beginPath(); ctx.arc(152, 120, 56, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,240,206,.82)";
      ctx.beginPath(); ctx.arc(152, 120, 22, 0, Math.PI * 2); ctx.fill();

      // las nubes largas del río
      repetir(ctx, cam, 342, 0.03, (x, i) => {
        const by = 34 + ((i * 53) % 52);
        ctx.fillStyle = "rgba(246,242,236,.42)";
        ctx.fillRect(x, by, 132, 8);
        ctx.fillRect(x + 26, by - 6, 78, 6);
      });

      // LA ESTATUA en su isla, chiquita y lejos, que es como se la ve de verdad
      repetir(ctx, cam, 846, 0.05, (x, i) => {
        const bx = x + 120, base = 318;
        ctx.fillStyle = "rgba(118,132,124,.72)";
        ctx.fillRect(bx - 12, base - 26, 26, 26);          // el pedestal
        ctx.fillRect(bx - 6, base - 44, 14, 18);
        ctx.fillStyle = "rgba(136,176,158,.86)";           // el verdín de la estatua
        ctx.fillRect(bx - 4, base - 70, 10, 26);           // el cuerpo
        ctx.fillRect(bx - 7, base - 58, 4, 12);            // el brazo de la tabla
        ctx.fillRect(bx + 5, base - 82, 3, 14);            // el brazo de la antorcha
        ctx.fillRect(bx - 3, base - 78, 8, 8);             // la cabeza
        for (let k = 0; k < 5; k++) {                      // la corona de puntas
          ctx.fillRect(bx - 4 + k * 3, base - 82 - (k % 2 ? 3 : 2), 2, 3);
        }
        ctx.fillStyle = "rgba(255,226,140,.92)";
        ctx.fillRect(bx + 4, base - 86, 5, 5);             // la llama
      });

      // LOS RASCACIELOS, con sus ventanas encendidas y el tanque de agua arriba
      repetir(ctx, cam, 94, 0.12, (x, i) => {
        const bx = x, base = 318;
        const alto = 92 + ((i * 47) % 128);
        ctx.fillStyle = elige(["#53585e", "#474c52", "#5d636a"], i);
        ctx.fillRect(bx, base - alto, 40, alto);
        ctx.fillStyle = "rgba(28,30,34,.40)";
        ctx.fillRect(bx, base - alto, 40, 3);
        for (let py = base - alto + 8; py < base - 8; py += 11) {   // las ventanas
          for (let px = bx + 4; px < bx + 36; px += 9) {
            ctx.fillStyle = ((px + py + i) % 5) < 2
              ? "rgba(255,226,150,.82)" : "rgba(60,70,80,.52)";
            ctx.fillRect(px, py, 5, 6);
          }
        }
        if (i % 3 === 0) {                                 // EL TANQUE DE AGUA del techo
          ctx.fillStyle = "#6b4a2a";
          ctx.fillRect(bx + 12, base - alto - 15, 16, 12);
          ctx.beginPath();
          ctx.moveTo(bx + 10, base - alto - 15);
          ctx.lineTo(bx + 20, base - alto - 23);
          ctx.lineTo(bx + 30, base - alto - 15);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#4a3420";
          for (const d of [13, 19, 25]) ctx.fillRect(bx + d, base - alto - 3, 2, 3);
        }
      });

      // LAS CASAS DE PIEDRA ROJIZA, con su escalinata y la escalera de incendios
      repetir(ctx, cam, 104, 0.22, (x, i) => {
        const bx = x, base = 318;
        const alto = 58 + ((i * 23) % 22);
        ctx.fillStyle = elige(["#8a4e3c", "#7a4434", "#945847"], i);
        ctx.fillRect(bx, base - alto, 44, alto);
        ctx.fillStyle = "rgba(40,30,24,.34)";
        ctx.fillRect(bx, base - alto, 44, 4);
        ctx.fillStyle = "rgba(236,230,214,.60)";           // las ventanas altas
        for (let py = base - alto + 11; py < base - 20; py += 17) {
          ctx.fillRect(bx + 6, py, 11, 12);
          ctx.fillRect(bx + 27, py, 11, 12);
        }
        ctx.strokeStyle = "rgba(34,32,30,.56)";            // LA ESCALERA DE INCENDIOS
        ctx.lineWidth = 1;
        for (let py = base - alto + 9; py < base - 14; py += 17) {
          ctx.beginPath();
          ctx.moveTo(bx + 3, py + 14); ctx.lineTo(bx + 41, py + 14); ctx.stroke();
          for (let px = bx + 5; px < bx + 40; px += 6) {
            ctx.beginPath(); ctx.moveTo(px, py + 14); ctx.lineTo(px, py + 9); ctx.stroke();
          }
        }
        ctx.fillStyle = "#3a2e26";
        ctx.fillRect(bx + 17, base - 19, 12, 19);          // la puerta
        ctx.fillStyle = "#6b6a66";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 14 - k, base - 4 + k, 18 + k * 2, 2);   // la escalinata
      });

      // EL SUELO: del pie de las casas al asfalto, sin cortes. En el medio va
      // EL RÍO con el puente colgante, que es la postal de la ciudad
      ctx.fillStyle = "#3f6b42";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#2f5a74";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#3f7290";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 28; i++) {
        const x = (i * 62 - cam * 0.16) % 1060 - 60;
        ctx.fillStyle = "rgba(226,238,244,.26)";
        ctx.fillRect(x, 330 + ((i * 11) % 14), 20, 2);
      }
      /* el puente: dos torres de piedra y los cables entre ellas */
      for (let i = 0; i < 4; i++) {
        const bx = (i * 300 - cam * 0.16) % 1200 - 180;
        ctx.strokeStyle = "rgba(226,222,210,.66)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx, 330);
        ctx.quadraticCurveTo(bx + 70, 348, bx + 140, 330);
        ctx.stroke();
        for (let k = 14; k < 130; k += 14) {
          const t2 = k / 140;
          const y = 330 + 36 * t2 * (1 - t2) * 2;
          ctx.beginPath(); ctx.moveTo(bx + k, y); ctx.lineTo(bx + k, 344); ctx.stroke();
        }
        ctx.lineWidth = 1;
        ctx.fillStyle = "rgba(188,166,140,.88)";           // las torres
        for (const d of [0, 140]) {
          ctx.fillRect(bx + d - 5, 318, 11, 28);
          ctx.fillStyle = "rgba(60,54,46,.42)";
          ctx.fillRect(bx + d - 3, 326, 3, 8); ctx.fillRect(bx + d + 1, 326, 3, 8);
          ctx.fillStyle = "rgba(188,166,140,.88)";
        }
        ctx.fillStyle = "rgba(146,128,106,.80)";
        ctx.fillRect(bx - 6, 344, 152, 3);                 // el tablero
      }
      ctx.fillStyle = "#4e4c48";                           // el asfalto
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#6b6a66";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 24; i++) {                       // la línea discontinua
        const x = (i * 46 - cam * 0.5) % 1020 - 40;
        ctx.fillStyle = "rgba(240,224,140,.70)";
        ctx.fillRect(x, 368, 22, 3);
      }

      // EL DINER de la esquina, con su neón y sus banquetas
      repetir(ctx, cam, 300, 0.54, (x, i) => {
        const bx = x + 40, base = 382, alto = 48;
        const techo = base - alto;
        ctx.fillStyle = "#cfd4d8";                         // el cuerpo de chapa
        ctx.fillRect(bx, techo, 98, alto);
        ctx.fillStyle = "#c0392b";
        ctx.fillRect(bx, techo, 98, 7);                    // la franja roja
        ctx.fillStyle = "#3f7fb5";
        ctx.fillRect(bx, techo + 7, 98, 4);
        ctx.fillStyle = "rgba(252,226,150,.86)";           // los ventanales encendidos
        for (const px of [8, 40, 72]) ctx.fillRect(bx + px, techo + 18, 22, 20);
        ctx.fillStyle = "rgba(48,44,40,.46)";
        for (const px of [8, 40, 72]) ctx.fillRect(bx + px, techo + 27, 22, 2);
        ctx.fillStyle = elige(["#e8542c", "#3f9ac0"], i);  // el cartel de neón
        ctx.fillRect(bx + 24, techo - 16, 50, 13);
        ctx.fillStyle = "rgba(252,248,236,.80)";
        for (let px = bx + 28; px < bx + 70; px += 7) ctx.fillRect(px, techo - 12, 4, 5);
        ctx.fillStyle = "#6b6a66";
        ctx.fillRect(bx + 46, techo - 3, 6, 3);
      });

      // LOS HIDRANTES y la boca del subterráneo
      repetir(ctx, cam, 98, 0.78, (x, i) => {
        const bx = x + 18, base = 382;
        ctx.fillStyle = "#c0392b";
        ctx.fillRect(bx + 2, base - 13, 7, 13);            // el hidrante
        ctx.fillRect(bx, base - 9, 11, 4);
        ctx.fillRect(bx + 3, base - 16, 5, 3);
        if (i % 3 === 0) {                                 // la escalera del subte
          ctx.fillStyle = "#2e3a34";
          ctx.fillRect(bx + 28, base - 22, 26, 22);
          ctx.fillStyle = "#4a5a50";
          ctx.fillRect(bx + 31, base - 19, 20, 19);
          ctx.fillStyle = "#1e2a24";
          ctx.fillRect(bx + 50, base - 34, 3, 16);         // el poste con el globo
          ctx.fillStyle = "#5f9a4a";
          ctx.beginPath(); ctx.arc(bx + 52, base - 36, 4, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.fillStyle = "#5a5854";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el vapor que sale de las alcantarillas, que no para nunca
      for (let i = 0; i < 10; i++) {
        const x = (i * 163 - 40) % 1000;
        const subida = (t * 0.9 + i * 37) % 70;
        ctx.fillStyle = "rgba(228,228,226,." + (24 - Math.round(subida / 5)) + ")";
        ctx.fillRect(x, 372 - subida, 14 + Math.round(subida / 5), 6);
      }
      // y el resplandor del atardecer colándose entre las torres
      for (let i = 0; i < 12; i++) {
        const x = (i * 71 + Math.sin(t / 28 + i) * 6) % 1000 - 40;
        ctx.fillStyle = "rgba(255,226,170,.09)";
        ctx.fillRect(x, 120 + ((i * 17) % 160), 3, 40);
      }
    },
  },

  /* =========================================================
     TURQUÍA — se trae del nivel de Turquía de Economía 2. Va por el
     Gran Bazar: mil puestos, la misma mercadería y un solo precio.
     ========================================================= */
  bosforo: {
    nombre: "Turquía",
    cielo: [[0, "#3f7fae"], [0.4, "#8fb2c4"], [0.7, "#ecd8b4"], [0.8, "#322c26"], [1, "#16120e"]],
    suelo: { cara: "#c2a87a", borde: "#e0c89a", tierra: "#6b5438", plataforma: "#a07a4a", plataformaBorde: "#2f6f8a" },
    acento: "#2f6f8a",

    bichos: ["aerostato", "alfombra", "lampara", "romana", "derviche", "vaso"],
    nombresBichos: [
      "El Aerostato que Cree que Cero Es Nada",
      "La Alfombra que Quiere Vender Más Cara",
      "La Lámpara que Se Asusta sin Motivo",
      "La Romana que No Ve el Precio en el Margen",
      "El Derviche que Cree que Maximizar Es Ganar",
      "El Vaso que Se Mueve por el Alquiler",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "sultan",
    nombreJefe: "El Sultán que Quiere Poner el Precio",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol bajo sobre el estrecho
      ctx.fillStyle = "rgba(255,230,180,.26)";
      ctx.beginPath(); ctx.arc(196, 96, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,242,214,.84)";
      ctx.beginPath(); ctx.arc(196, 96, 23, 0, Math.PI * 2); ctx.fill();

      // las nubes finas del atardecer
      repetir(ctx, cam, 324, 0.03, (x, i) => {
        const by = 38 + ((i * 49) % 56);
        ctx.fillStyle = "rgba(250,242,232,.44)";
        ctx.fillRect(x, by, 122, 9);
        ctx.fillRect(x + 24, by - 6, 72, 6);
      });

      // LAS COLINAS de la otra orilla, apiladas de casas chiquitas
      repetir(ctx, cam, 272, 0.05, (x, i) => {
        const base = 318, alto = 54 + ((i * 37) % 32);
        ctx.fillStyle = "rgba(142,128,110,.60)";
        ctx.beginPath();
        ctx.moveTo(x - 36, base);
        ctx.quadraticCurveTo(x + 58, base - alto, x + 152, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(216,200,174,.54)";
        for (let k = 0; k < 9; k++) {
          ctx.fillRect(x + 6 + k * 15, base - 10 - ((k * 13) % Math.max(10, alto - 16)), 10, 10);
        }
      });

      // LA MEZQUITA: la cúpula grande con sus medias cúpulas y los dos alminares
      repetir(ctx, cam, 468, 0.12, (x, i) => {
        const bx = x + 70, base = 318;
        ctx.fillStyle = "#cbbda0";
        ctx.fillRect(bx, base - 56, 98, 56);                   // el cuerpo
        ctx.fillStyle = "rgba(118,104,82,.30)";
        for (let px = bx + 8; px < bx + 92; px += 16) ctx.fillRect(px, base - 40, 9, 24);
        /* las medias cúpulas de los costados */
        for (const d of [16, 66]) {
          ctx.fillStyle = "#9aa8a0";
          ctx.beginPath();
          ctx.moveTo(bx + d, base - 56);
          ctx.quadraticCurveTo(bx + d + 8, base - 84, bx + d + 16, base - 56);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#8a9a94";                             // LA CÚPULA grande
        ctx.beginPath();
        ctx.moveTo(bx + 28, base - 62);
        ctx.quadraticCurveTo(bx + 49, base - 116, bx + 70, base - 62);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#e8c45a";                             // la media luna
        ctx.fillRect(bx + 48, base - 100, 3, 10);
        ctx.beginPath(); ctx.arc(bx + 49, base - 103, 4, 0.6, 5.0); ctx.fill();
        for (const d of [-14, 104]) {                          // los dos alminares
          ctx.fillStyle = "#d4c7aa";
          ctx.fillRect(bx + d, base - 118, 11, 118);
          ctx.fillStyle = "#9aa8a0";                           // el balconcito
          ctx.fillRect(bx + d - 2, base - 78, 15, 5);
          ctx.beginPath();                                      // el capirote
          ctx.moveTo(bx + d - 2, base - 118);
          ctx.lineTo(bx + d + 5, base - 136);
          ctx.lineTo(bx + d + 13, base - 118);
          ctx.closePath(); ctx.fill();
        }
      });

      // LAS CASAS DE MADERA del barrio viejo, con sus voladizos
      repetir(ctx, cam, 116, 0.22, (x, i) => {
        const bx = x, base = 318;
        const alto = 52 + ((i * 19) % 18);
        ctx.fillStyle = elige(["#c08a5a", "#a86a4a", "#d0a070", "#8a6a52"], i);
        ctx.fillRect(bx, base - alto, 46, alto);
        ctx.fillStyle = "rgba(60,44,32,.38)";                  // el alero
        ctx.fillRect(bx - 4, base - alto - 5, 54, 6);
        ctx.fillStyle = elige(["#c08a5a", "#a86a4a", "#d0a070"], i + 1);
        ctx.fillRect(bx - 5, base - alto + 14, 56, 13);        // EL VOLADIZO
        ctx.fillStyle = "rgba(246,238,220,.66)";
        for (let px = bx - 2; px < bx + 48; px += 11) ctx.fillRect(px, base - alto + 17, 7, 8);
        ctx.fillStyle = "rgba(246,238,220,.56)";
        for (let py = base - alto + 32; py < base - 16; py += 15) {
          ctx.fillRect(bx + 7, py, 10, 11);
          ctx.fillRect(bx + 28, py, 10, 11);
        }
        ctx.fillStyle = "#5a3e2a";
        ctx.fillRect(bx + 18, base - 16, 11, 16);
      });

      // EL SUELO: del pie de las casas al adoquín, sin cortes. En el medio va
      // EL BÓSFORO, que es el que parte la ciudad en dos continentes
      ctx.fillStyle = "#6b7a4a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#2f6f8a";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#3f8aa4";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 6);
      for (let i = 0; i < 30; i++) {
        const x = (i * 60 - cam * 0.17) % 1060 - 60;
        ctx.fillStyle = "rgba(236,246,248,.34)";
        ctx.fillRect(x, 328 + ((i * 11) % 14), 22, 2);
        ctx.fillStyle = "rgba(22,58,74,.24)";
        ctx.fillRect(x + 12, 338 + ((i * 7) % 8), 16, 2);
      }
      ctx.fillStyle = "#c2a87a";                               // el adoquín del muelle
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#e0c89a";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 42; i++) {
        const x = (i * 38 - cam * 0.5) % 1000 - 40;
        ctx.fillStyle = "rgba(96,76,48,.18)";
        ctx.fillRect(x, 358 + ((i * 11) % 18), 12, 4);
      }

      // EL PUESTO DEL BAZAR, con su toldo a rayas y sus cajones de especias
      repetir(ctx, cam, 294, 0.54, (x, i) => {
        const bx = x + 40, base = 382;
        ctx.fillStyle = "#6b4a2a";                             // los parantes
        ctx.fillRect(bx, base - 46, 4, 46);
        ctx.fillRect(bx + 86, base - 46, 4, 46);
        for (let k = 0; k < 9; k++) {                          // el toldo a rayas
          ctx.fillStyle = k % 2 ? "#a8302a" : "#e8dcc0";
          ctx.fillRect(bx - 4 + k * 11, base - 52, 11, 11);
        }
        ctx.fillStyle = "#8a6a3a";                             // el tablón
        ctx.fillRect(bx - 2, base - 24, 92, 5);
        for (let k = 0; k < 5; k++) {                          // los conos de especias
          const px = bx + 6 + k * 17;
          ctx.fillStyle = elige(["#c9622a", "#d9a22c", "#8a3a2a", "#6b8a3a", "#a8602a"], i + k);
          ctx.beginPath();
          ctx.moveTo(px, base - 24);
          ctx.lineTo(px + 6, base - 36);
          ctx.lineTo(px + 12, base - 24);
          ctx.closePath(); ctx.fill();
        }
      });

      // LOS GATOS DE ESTAMBUL, echados donde les da el sol
      repetir(ctx, cam, 104, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = elige(["#9a8a7a", "#6b5a4a", "#c2b2a0"], i);
        ctx.beginPath(); ctx.ellipse(bx + 8, base - 5, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 16, base - 8, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(bx + 13, base - 13, 2, 3);                // las orejas
        ctx.fillRect(bx + 17, base - 13, 2, 3);
        ctx.fillRect(bx - 3, base - 9, 6, 2);                  // la cola
        ctx.fillStyle = "rgba(40,34,28,.70)";
        ctx.fillRect(bx + 18, base - 9, 1, 1);
      });
      ctx.fillStyle = "#a8906a";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // las gaviotas del estrecho, que siguen a los ferris
      for (let i = 0; i < 5; i++) {
        const x = (i * 211 + t * 1.5) % 1040 - 60;
        const y = 92 + ((i * 47) % 56) + Math.sin(t / 17 + i) * 9;
        const ala = Math.sin(t / 8 + i * 1.5) * 4;
        ctx.fillStyle = "rgba(250,250,246,.80)";
        ctx.fillRect(x, y, 5, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 5, y - ala, 5, 2);
      }
      // y el vapor del té que sube de los puestos
      for (let i = 0; i < 7; i++) {
        const x = (i * 149 + 30) % 1000 - 40;
        const subida = (t * 0.8 + i * 29) % 56;
        ctx.fillStyle = "rgba(240,238,230,." + (20 - Math.round(subida / 4)) + ")";
        ctx.fillRect(x, 356 - subida, 9 + Math.round(subida / 8), 4);
      }
    },
  },
  cafetero: {
    nombre: "Colombia",
    cielo: [[0, "#4a7fae"], [0.38, "#9ec2d4"], [0.66, "#f0e0c0"], [0.8, "#2a2620"], [1, "#14110e"]],
    suelo: { cara: "#6b6a5e", borde: "#8d8a78", tierra: "#46443a", plataforma: "#7a6a52", plataformaBorde: "#3f7fc0" },
    acento: "#3f7fc0",

    bichos: ["mula", "vueltiao", "arepa", "acordeon", "grano", "orquidea"],
    nombresBichos: [
      "La Mula que No Se Va del Mercado",
      "El Vueltiao que Espera Ganar de Más",
      "La Arepa que Cree que Nadie Entra",
      "El Acordeón que Cree que Nadie Sale",
      "El Grano que Se Cree Dueño del Precio",
      "La Orquídea que Mueve una Curva Sola",
    ],
    andares: ["patrulla", "guardia", "salta", "veloz", "vuela"],
    jefe: "eldorado",
    nombreJefe: "El Dorado que Cree que el Beneficio Dura",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de la mañana, que todavía no quema
      ctx.fillStyle = "rgba(255,236,196,.22)";
      ctx.beginPath(); ctx.arc(178, 92, 56, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,246,222,.82)";
      ctx.beginPath(); ctx.arc(178, 92, 20, 0, Math.PI * 2); ctx.fill();

      // LA NEBLINA que se queda colgada entre las lomas
      repetir(ctx, cam, 332, 0.03, (x, i) => {
        const by = 52 + ((i * 47) % 62);
        ctx.fillStyle = "rgba(246,242,236,.42)";
        ctx.fillRect(x, by, 146, 9);
        ctx.fillRect(x + 34, by - 7, 84, 6);
      });

      // LA CORDILLERA, dos filas de lomas verdes una detrás de la otra
      repetir(ctx, cam, 286, 0.06, (x, i) => {
        const base = 318, alto = 172 + ((i * 41) % 76);
        ctx.fillStyle = "rgba(92,118,92,.62)";
        ctx.beginPath();
        ctx.moveTo(x - 48, base);
        ctx.quadraticCurveTo(x + 62, base - alto, x + 168, base);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 214, 0.11, (x, i) => {
        const base = 318, alto = 116 + ((i * 29) % 60);
        ctx.fillStyle = "rgba(68,104,70,.78)";
        ctx.beginPath();
        ctx.moveTo(x - 36, base);
        ctx.quadraticCurveTo(x + 48, base - alto, x + 128, base);
        ctx.closePath(); ctx.fill();
      });

      // LAS PALMAS DE CERA del Cocora: flaquísimas, altísimas, y no hay otra
      // palmera en el mundo que se vea así
      repetir(ctx, cam, 132, 0.16, (x, i) => {
        const base = 318, alto = 118 + ((i * 37) % 46);
        const bx = x + 28;
        ctx.fillStyle = "#d8cfae";                             // el tronco blanquecino
        ctx.fillRect(bx, base - alto, 5, alto);
        ctx.fillStyle = "rgba(120,108,80,.40)";                // los anillos
        for (let py = base - alto + 12; py < base - 10; py += 14) ctx.fillRect(bx, py, 5, 2);
        ctx.fillStyle = elige(["#3f7a46", "#356a3c", "#48884e"], i);
        const cy = base - alto;
        for (const [dx, dy] of [[-26, 6], [-18, -6], [0, -12], [18, -6], [26, 6], [-12, 10], [14, 10]]) {
          ctx.beginPath();                                      // cada penacho
          ctx.moveTo(bx + 2, cy + 3);
          ctx.quadraticCurveTo(bx + dx * 0.6, cy + dy - 4, bx + dx, cy + dy + 5);
          ctx.quadraticCurveTo(bx + dx * 0.6, cy + dy + 2, bx + 2, cy + 7);
          ctx.closePath(); ctx.fill();
        }
      });

      // LAS CASAS DE SALENTO: blancas, con las puertas y los balcones pintados
      // de todos los colores que se les ocurrieron
      repetir(ctx, cam, 118, 0.30, (x, i) => {
        const base = 318, alto = 52 + ((i * 31) % 20);
        ctx.fillStyle = "#d6c6ae";                             // la pared encalada
        ctx.fillRect(x, base - alto, 54, alto);
        ctx.fillStyle = elige(["#c0392b", "#2f6f8a", "#3f8a4a", "#e0a02a", "#8a4a9a"], i);
        ctx.fillRect(x - 4, base - alto - 6, 62, 7);           // el alero pintado
        ctx.fillRect(x + 4, base - alto + 10, 46, 5);          // la baranda del balcón
        for (let px = x + 6; px < x + 48; px += 9) ctx.fillRect(px, base - alto + 14, 3, 9);
        const puerta = elige(["#2f6f8a", "#c0392b", "#3f8a4a", "#e0a02a", "#8a4a9a"], i + 2);
        ctx.fillStyle = puerta;
        ctx.fillRect(x + 21, base - 18, 13, 18);               // la puerta
        ctx.fillRect(x + 6, base - 30, 10, 11);                // y las ventanas
        ctx.fillRect(x + 38, base - 30, 10, 11);
        ctx.fillStyle = "rgba(60,48,36,.26)";
        ctx.fillRect(x + 27, base - 10, 2, 3);
      });

      // EL SUELO. De arriba abajo: la franja del cafetal, las terrazas de
      // tierra roja y, donde se pelea, el adoquín de piedra del pueblo.
      ctx.fillStyle = "#3f6b3a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#8a4430";                               // LA TIERRA ROJA
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 26);
      ctx.fillStyle = "#9c5038";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 30; i++) {                           // los surcos del cafetal
        const x = (i * 56 - cam * 0.16) % 1080 - 60;
        ctx.fillStyle = "rgba(48,86,48,.62)";
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          ctx.ellipse(x + k * 13, 324 + ((i + k) % 3) * 6, 7, 5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = "#55564a";                               // el cordón de la vereda
      ctx.fillRect(0, 344, CFG.ANCHO_VISTA, 5);
      ctx.fillStyle = "#6b6a5e";                               // EL ADOQUÍN
      ctx.fillRect(0, 349, CFG.ANCHO_VISTA, 33);
      ctx.fillStyle = "#7d7c6e";
      ctx.fillRect(0, 349, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 48; i++) {                           // las juntas de las piedras
        const x = (i * 34 - cam * 0.5) % 1000 - 40;
        ctx.fillStyle = "rgba(40,40,34,.24)";
        ctx.fillRect(x, 356 + ((i * 13) % 20), 13, 2);
      }

      // LOS SACOS DE YUTE apilados en la vereda, esperando el camión
      repetir(ctx, cam, 268, 0.58, (x, i) => {
        const bx = x + 34, base = 382;
        ctx.fillStyle = "#4a3a24";                             // la tarima
        ctx.fillRect(bx - 6, base - 6, 58, 5);
        for (const [dx, dy, w] of [[0, 6, 22], [24, 6, 22], [12, 24, 22]]) {
          ctx.fillStyle = elige(["#8a7a56", "#786a48", "#968660"], i + dx);
          ctx.fillRect(bx + dx, base - dy - 18, w, 18);
          ctx.fillStyle = "rgba(90,74,44,.34)";                // la costura de arriba
          ctx.fillRect(bx + dx, base - dy - 18, w, 3);
          ctx.fillRect(bx + dx + 7, base - dy - 12, 8, 2);
        }
      });

      // Y LOS CANASTOS de mimbre, volcados donde cayeron
      repetir(ctx, cam, 146, 0.74, (x, i) => {
        const bx = x + 18, base = 382;
        ctx.fillStyle = elige(["#6b5638", "#5e4a30", "#776040"], i);
        ctx.beginPath();
        ctx.moveTo(bx, base);
        ctx.lineTo(bx + 3, base - 13);
        ctx.lineTo(bx + 19, base - 13);
        ctx.lineTo(bx + 22, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(70,52,28,.40)";
        for (let py = base - 11; py < base - 1; py += 4) ctx.fillRect(bx + 3, py, 16, 2);
        ctx.fillStyle = elige(["#53421c", "#473818"], i);
        ctx.fillRect(bx + 1, base - 15, 20, 3);                // el borde
      });
      ctx.fillStyle = "#56564a";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // LAS MARIPOSAS AMARILLAS, que acá vienen de Macondo
      for (let i = 0; i < 7; i++) {
        const x = (i * 157 + t * 1.1) % 1040 - 50;
        const y = 150 + ((i * 53) % 150) + Math.sin(t / 11 + i * 1.3) * 16;
        const ala = Math.abs(Math.sin(t / 5 + i)) * 4 + 1;
        ctx.fillStyle = "rgba(244,206,58,.90)";
        ctx.fillRect(x, y, 2, 3);
        ctx.fillRect(x - 1 - ala, y - 1, ala, 4);
        ctx.fillRect(x + 2, y - 1, ala, 4);
      }
      // y la neblina baja que va cruzando el valle
      for (let i = 0; i < 9; i++) {
        const x = (i * 139 - t * 0.5) % 1060 - 60;
        const y = 236 + ((i * 37) % 54);
        ctx.fillStyle = "rgba(240,240,232,." + (10 + ((i * 3) % 8)) + ")";
        ctx.fillRect(x, y, 86, 7);
      }
    },
  },

  /* =========================================================
     INDIA — se trae del nivel de India de Economía 2. Va por el algodón
     y los telares: muchos talleres iguales, y a cada uno le toca sacar
     la cuenta de cuánto producir.
     ========================================================= */
  agra: {
    nombre: "India",
    cielo: [[0, "#2f4a7a"], [0.35, "#7a84a0"], [0.62, "#f2c48a"], [0.8, "#2a241e"], [1, "#141010"]],
    suelo: { cara: "#9a5a42", borde: "#c07a56", tierra: "#5a3a2a", plataforma: "#8a6a4a", plataformaBorde: "#d8ccb8" },
    acento: "#d8ccb8",

    bichos: ["rickshaw", "elefante", "vaca", "barrilete", "samosa", "colador"],
    nombresBichos: [
      "El Rickshaw que No Despeja la q",
      "El Elefante que Se Olvida de la Manada",
      "La Vaca que Multiplica Antes de Despejar",
      "El Barrilete que No Resta el Costo",
      "La Samosa que Elige la q Menor",
      "El Colador que Cierra por Perder Poco",
    ],
    andares: ["veloz", "patrulla", "guardia", "vuela", "salta"],
    jefe: "maharaja",
    nombreJefe: "El Marajá de los Telares",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol que recién sale sobre el río Yamuna
      ctx.fillStyle = "rgba(255,222,170,.24)";
      ctx.beginPath(); ctx.arc(214, 108, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,238,206,.86)";
      ctx.beginPath(); ctx.arc(214, 108, 21, 0, Math.PI * 2); ctx.fill();

      // la neblina fina del amanecer, en bandas largas
      repetir(ctx, cam, 348, 0.03, (x, i) => {
        const by = 44 + ((i * 53) % 58);
        ctx.fillStyle = "rgba(248,238,224,.40)";
        ctx.fillRect(x, by, 138, 8);
        ctx.fillRect(x + 30, by - 7, 80, 6);
      });

      // EL TAJ MAHAL: el zócalo, los cuatro alminares, el iwán y la cúpula de
      // cebolla con sus dos chhatris. Va en la capa de más atrás, bien arriba
      // de donde caminan los bichos, para que ningún bicho claro se le pierda
      // encima (la vaca y el turbante del jefe son casi del mismo marfil).
      repetir(ctx, cam, 520, 0.11, (x, i) => {
        const bx = x + 64, base = 312;
        ctx.fillStyle = "#a89580";                              // el zócalo de mármol
        ctx.fillRect(bx - 22, base - 12, 188, 12);
        for (const d of [-16, 150]) {                           // los cuatro alminares
          ctx.fillStyle = "#cdc0ad";
          ctx.fillRect(bx + d, base - 116, 10, 104);
          ctx.fillStyle = "rgba(120,108,96,.34)";               // los tres balconcitos
          for (const h of [40, 66, 92]) ctx.fillRect(bx + d - 2, base - h, 14, 4);
          ctx.fillStyle = "#bfb09c";                            // la cupulita de arriba
          ctx.beginPath();
          ctx.moveTo(bx + d - 2, base - 116);
          ctx.quadraticCurveTo(bx + d + 5, base - 134, bx + d + 12, base - 116);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#d6c9b5";                              // el cuerpo central
        ctx.fillRect(bx + 16, base - 92, 102, 80);
        ctx.fillStyle = "rgba(118,104,92,.38)";                 // el iwán, el arco grande
        ctx.beginPath();
        ctx.moveTo(bx + 54, base - 12);
        ctx.lineTo(bx + 54, base - 56);
        ctx.quadraticCurveTo(bx + 67, base - 78, bx + 80, base - 56);
        ctx.lineTo(bx + 80, base - 12);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(118,104,92,.28)";                 // y los arcos chicos del costado
        for (const d of [26, 94]) {
          ctx.beginPath();
          ctx.moveTo(bx + d, base - 20);
          ctx.lineTo(bx + d, base - 44);
          ctx.quadraticCurveTo(bx + d + 7, base - 58, bx + d + 14, base - 44);
          ctx.lineTo(bx + d + 14, base - 20);
          ctx.closePath(); ctx.fill();
        }
        for (const d of [20, 100]) {                            // las dos chhatris
          ctx.fillStyle = "#c6b8a4";
          ctx.fillRect(bx + d, base - 104, 16, 12);
          ctx.beginPath();
          ctx.moveTo(bx + d - 2, base - 104);
          ctx.quadraticCurveTo(bx + d + 8, base - 122, bx + d + 18, base - 104);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#ddd1bd";                              // LA CÚPULA DE CEBOLLA
        ctx.beginPath();
        ctx.moveTo(bx + 40, base - 88);
        ctx.bezierCurveTo(bx + 36, base - 134, bx + 60, base - 150, bx + 67, base - 150);
        ctx.bezierCurveTo(bx + 74, base - 150, bx + 98, base - 134, bx + 94, base - 88);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#a89580";                              // el cuello y el pináculo
        ctx.fillRect(bx + 63, base - 164, 4, 16);
        ctx.beginPath(); ctx.arc(bx + 65, base - 166, 4, 0, Math.PI * 2); ctx.fill();
      });

      // LOS CIPRESES del jardín, en dos hileras hacia el fondo
      repetir(ctx, cam, 96, 0.19, (x, i) => {
        const alto = 46 + ((i * 23) % 20), base = 318;
        ctx.fillStyle = elige(["#2a4a34", "#33563c", "#243f2c"], i);
        ctx.beginPath();
        ctx.moveTo(x + 12, base - alto);
        ctx.quadraticCurveTo(x + 22, base - alto / 2, x + 17, base);
        ctx.lineTo(x + 7, base);
        ctx.quadraticCurveTo(x + 2, base - alto / 2, x + 12, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#4a2a1a";
        ctx.fillRect(x + 11, base - 5, 3, 5);
      });

      // LAS CASAS PINTADAS de la ciudad vieja, con sus jaalis y sus terrazas
      repetir(ctx, cam, 124, 0.30, (x, i) => {
        const alto = 50 + ((i * 29) % 22), base = 318;
        ctx.fillStyle = elige(["#c4645a", "#d4786a", "#b8564a", "#d8906a"], i);
        ctx.fillRect(x, base - alto, 52, alto);
        ctx.fillStyle = "rgba(248,238,224,.58)";                // el filete blanco de la cornisa
        ctx.fillRect(x - 3, base - alto - 4, 58, 5);
        ctx.fillStyle = "rgba(248,238,224,.44)";                // la jaali: la celosía calada
        for (let px = x + 5; px < x + 48; px += 8) {
          for (let py = base - alto + 10; py < base - 14; py += 10) ctx.fillRect(px, py, 5, 6);
        }
        ctx.fillStyle = elige(["#8a3a34", "#6b2a24"], i);       // el portal
        ctx.fillRect(x + 20, base - 16, 12, 16);
        if (i % 3 === 0) {                                      // y a veces un chhatri en la azotea
          ctx.fillStyle = "rgba(224,214,198,.72)";
          ctx.fillRect(x + 16, base - alto - 14, 20, 10);
          ctx.beginPath();
          ctx.moveTo(x + 14, base - alto - 14);
          ctx.quadraticCurveTo(x + 26, base - alto - 28, x + 38, base - alto - 14);
          ctx.closePath(); ctx.fill();
        }
      });

      // EL SUELO. De arriba hacia abajo: el césped del charbagh, el espejo de
      // agua que refleja al Taj, y el patio de arenisca roja donde se pelea.
      ctx.fillStyle = "#4a6a3a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#3a6a8a";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 26);
      ctx.fillStyle = "#4e82a4";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 26; i++) {                            // el reflejo temblando
        const x = (i * 64 - cam * 0.14) % 1080 - 60;
        ctx.fillStyle = "rgba(240,232,220,.30)";
        ctx.fillRect(x, 324 + ((i * 9) % 12), 26, 2);
        ctx.fillStyle = "rgba(22,52,70,.22)";
        ctx.fillRect(x + 14, 334 + ((i * 7) % 6), 18, 2);
      }
      ctx.fillStyle = "#a89580";                                // el bordillo de mármol
      ctx.fillRect(0, 344, CFG.ANCHO_VISTA, 5);
      ctx.fillStyle = "#9a5a42";                                // LA ARENISCA ROJA
      ctx.fillRect(0, 349, CFG.ANCHO_VISTA, 33);
      ctx.fillStyle = "#b06a4e";
      ctx.fillRect(0, 349, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 46; i++) {                            // las juntas de las lajas
        const x = (i * 36 - cam * 0.5) % 1000 - 40;
        ctx.fillStyle = "rgba(70,40,28,.20)";
        ctx.fillRect(x, 356 + ((i * 13) % 20), 14, 2);
      }

      // LOS RANGOLIS dibujados con polvo de color sobre las lajas
      repetir(ctx, cam, 158, 0.56, (x, i) => {
        const cx = x + 40, cy = 374;
        for (let k = 3; k >= 1; k--) {
          ctx.fillStyle = elige(["rgba(232,146,60,.52)", "rgba(216,86,120,.48)",
            "rgba(240,210,90,.50)", "rgba(110,170,200,.46)"], i + k);
          ctx.beginPath(); ctx.ellipse(cx, cy, k * 7, k * 3, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "rgba(250,244,230,.60)";
        ctx.beginPath(); ctx.ellipse(cx, cy, 3, 2, 0, 0, Math.PI * 2); ctx.fill();
      });

      // EL PUESTO DE TELAS: el bastidor con los rollos apilados y dos piezas
      // colgando, que es lo primero que se ve en cualquier bazar de acá
      repetir(ctx, cam, 306, 0.62, (x, i) => {
        const bx = x + 46, base = 382;
        ctx.fillStyle = "#5a3a22";                              // los parantes y el travesaño
        ctx.fillRect(bx, base - 54, 4, 54);
        ctx.fillRect(bx + 80, base - 54, 4, 54);
        ctx.fillRect(bx, base - 56, 84, 4);
        for (let k = 0; k < 3; k++) {                           // las piezas que cuelgan
          ctx.fillStyle = elige(["rgba(216,56,100,.66)", "rgba(240,180,50,.66)",
            "rgba(70,150,160,.66)", "rgba(140,80,180,.64)"], i + k);
          ctx.fillRect(bx + 8 + k * 26, base - 52, 18, 30 + ((k * 11) % 14));
        }
        ctx.fillStyle = "#7a5230";                              // el tablón
        ctx.fillRect(bx - 3, base - 18, 90, 4);
        for (let k = 0; k < 4; k++) {                           // y los rollos apilados
          ctx.fillStyle = elige(["#c4304a", "#e0a02a", "#2a7a8a", "#6b3a9a", "#d85a2a"], i + k * 3);
          ctx.fillRect(bx + 4 + k * 21, base - 14, 18, 7);
          ctx.fillStyle = "rgba(250,244,230,.40)";
          ctx.fillRect(bx + 4 + k * 21, base - 14, 18, 2);
        }
      });
      ctx.fillStyle = "#8a4a34";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // los loros verdes, que cruzan en bandada y chillan al amanecer
      for (let i = 0; i < 6; i++) {
        const x = (i * 181 + t * 1.9) % 1060 - 60;
        const y = 86 + ((i * 41) % 62) + Math.sin(t / 15 + i) * 8;
        const ala = Math.sin(t / 7 + i * 1.4) * 4;
        ctx.fillStyle = "rgba(118,196,86,.88)";
        ctx.fillRect(x, y, 6, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 6, y - ala, 5, 2);
        ctx.fillStyle = "rgba(220,70,60,.80)";                  // el pico rojo
        ctx.fillRect(x + 6, y, 2, 2);
      }
      // y el polvo que flota en la luz rasante del amanecer
      for (let i = 0; i < 16; i++) {
        const x = (i * 71 + t * 0.4) % 1020 - 40;
        const y = 180 + ((i * 53) % 140) + Math.sin(t / 23 + i * 0.7) * 11;
        ctx.fillStyle = "rgba(250,232,198,." + (12 + ((i * 3) % 10)) + ")";
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },

  /* =========================================================
     MARTE — arranca el modo galaxia en el examen final. En la colonia
     hay una sola empresa que vende oxígeno: el monopolio de manual.
     Es el mismo planeta que el del nivel de Marte de Economía 2.
     ========================================================= */
  marte: {
    nombre: "Marte",
    cielo: [[0, "#05040e"], [0.45, "#1a0e2a"], [0.72, "#5a2a2a"], [0.82, "#3a1a14"], [1, "#1a0c08"]],
    suelo: { cara: "#a8502e", borde: "#d0784a", tierra: "#5a2a18", plataforma: "#6a7488", plataformaBorde: "#9fe0f0" },
    acento: "#9fe0f0",

    bichos: ["alien", "ovni", "astronauta", "satelite", "meteorito", "robotin"],
    nombresBichos: [
      "El Marciano que Cree que Acepta el Precio",
      "El Ovni que Quiere Cobrar un Billón",
      "El Astronauta que No Duplica la Pendiente",
      "El Satélite que Persigue el Ingreso Máximo",
      "El Meteorito que Espera el Beneficio Cero",
      "El Robotín que Vende en el Tramo Inelástico",
    ],
    andares: ["salta", "vuela", "patrulla", "vuela", "veloz", "guardia"],
    jefe: "emperador",
    nombreJefe: "El Dueño del Oxígeno",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // las estrellas, que titilan y casi no se mueven con la cámara
      for (let i = 0; i < 90; i++) {
        const x = ((i * 97 - cam * 0.02) % 860 + 860) % 860 - 30;
        const y = (i * 53) % 230;
        const brillo = 0.35 + 0.35 * Math.abs(Math.sin(t / 40 + i));
        ctx.fillStyle = `rgba(240,240,255,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
      }

      // una nebulosa morada, muy al fondo
      ctx.fillStyle = "rgba(140,80,200,.10)";
      ctx.beginPath(); ctx.ellipse(560, 90, 220, 50, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(80,140,220,.08)";
      ctx.beginPath(); ctx.ellipse(620, 110, 140, 30, -0.2, 0, Math.PI * 2); ctx.fill();

      // LA TIERRA, chiquita y azul: la que manda la tasa
      ctx.fillStyle = "rgba(90,160,240,.25)";
      ctx.beginPath(); ctx.arc(160, 80, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#3a7ad0";
      ctx.beginPath(); ctx.arc(160, 80, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#5ab060";
      ctx.fillRect(150, 72, 9, 6); ctx.fillRect(163, 82, 8, 7); ctx.fillRect(154, 88, 5, 3);
      ctx.fillStyle = "rgba(255,255,255,.55)";
      ctx.fillRect(148, 66, 12, 2); ctx.fillRect(160, 92, 10, 2);

      // las dos lunas, Fobos y Deimos
      ctx.fillStyle = "#b8a898";
      ctx.beginPath(); ctx.ellipse(420 - (cam * 0.03) % 900, 60, 9, 7, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#9a8a7a";
      ctx.beginPath(); ctx.arc(700 - (cam * 0.025) % 900, 140, 5, 0, Math.PI * 2); ctx.fill();

      // las montañas lejanas y el volcán gigante
      repetir(ctx, cam, 700, 0.06, (x) => {
        ctx.fillStyle = "#4a2018";
        ctx.beginPath();
        ctx.moveTo(x + 40, 300); ctx.lineTo(x + 230, 212); ctx.lineTo(x + 290, 206);
        ctx.lineTo(x + 480, 300); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#2a100c";
        ctx.fillRect(x + 236, 206, 48, 6);
      });
      repetir(ctx, cam, 300, 0.14, (x, i) => {
        const alto = 40 + ((i * 29) % 30);
        ctx.fillStyle = elige(["#6a2a1a", "#5a2416", "#702e1c"], i);
        ctx.beginPath();
        ctx.moveTo(x, 306); ctx.lineTo(x + 80, 306 - alto); ctx.lineTo(x + 170, 306); ctx.closePath(); ctx.fill();
      });

      // EL SUELO de la llanura, con cráteres
      ctx.fillStyle = "#8a3a22";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 76);
      ctx.fillStyle = "#a04a2c";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 170, 0.4, (x, i) => {
        const r = 10 + ((i * 7) % 12);
        ctx.fillStyle = "rgba(40,14,8,.35)";
        ctx.beginPath(); ctx.ellipse(x + 60, 330 + ((i * 13) % 20), r, r / 3, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(220,140,90,.25)";
        ctx.fillRect(x + 60 - r, 328 + ((i * 13) % 20), r, 2);
      });

      // LOS DOMOS de la colonia, con las ventanitas prendidas
      repetir(ctx, cam, 260, 0.32, (x, i) => {
        const bx = x + 40, base = 352, r = 34 + ((i * 11) % 14);
        ctx.fillStyle = "rgba(160,220,240,.22)";
        ctx.beginPath(); ctx.arc(bx + r, base, r, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = "rgba(200,240,255,.55)";
        ctx.beginPath(); ctx.arc(bx + r, base, r, Math.PI, 0); ctx.stroke();
        ctx.fillStyle = "#5a6478";
        ctx.fillRect(bx - 4, base, 2 * r + 8, 6);
        ctx.fillStyle = "#3a4458";
        ctx.fillRect(bx + r - 12, base - 22, 24, 22);
        ctx.fillStyle = (t / 30 + i) % 4 < 3 ? "#f2d24a" : "#7a6a2a";
        ctx.fillRect(bx + r - 8, base - 18, 6, 5); ctx.fillRect(bx + r + 2, base - 18, 6, 5);
        if (i % 2 === 0) {                                   // la antena con su luz roja
          ctx.fillStyle = "#8a92a6";
          ctx.fillRect(bx + 2 * r + 12, base - 46, 2, 46);
          ctx.fillStyle = (t / 20) % 2 < 1 ? "#ff4a4a" : "#6a1a1a";
          ctx.fillRect(bx + 2 * r + 10, base - 50, 6, 4);
        }
      });

      // las rocas sueltas del frente
      repetir(ctx, cam, 120, 0.62, (x, i) => {
        ctx.fillStyle = elige(["#5a2414", "#6a2c18", "#4a1c10"], i);
        ctx.fillRect(x + 20, 372, 14 + (i % 3) * 6, 8);
        ctx.fillRect(x + 24, 368, 8 + (i % 3) * 4, 4);
      });
      ctx.fillStyle = "#4a1c10";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el polvo rojo que arrastra el viento
      for (let i = 0; i < 40; i++) {
        const x = (i * 71 + t * 2.2) % 900 - 50;
        const y = 160 + ((i * 37) % 220) + Math.sin(t / 30 + i) * 6;
        ctx.fillStyle = "rgba(230,140,90,.30)";
        ctx.fillRect(x, y, 3, 1);
      }
      // y de vez en cuando cruza una estrella fugaz
      const f = t % 400;
      if (f < 40) {
        const x = 900 - f * 18, y = 40 + f * 3;
        ctx.fillStyle = "rgba(255,255,255,.8)";
        ctx.fillRect(x, y, 3, 2);
        ctx.fillStyle = "rgba(255,255,255,.3)";
        ctx.fillRect(x + 3, y - 1, 16, 1);
      }
    },
  },

  /* =========================================================
     SATURNO — segunda parada del modo galaxia del final. Es el mismo
     mundo del nivel de Saturno de Economía 2. Se camina sobre Titán,
     su luna, con el planeta y sus anillos llenando el cielo, lagos de
     metano, niebla anaranjada y cristales de hielo.
     ========================================================= */
  saturno: {
    nombre: "Saturno",
    cielo: [[0, "#0a0614"], [0.4, "#2a1a3a"], [0.68, "#8a5a3a"], [0.8, "#4a3020"], [1, "#1e140c"]],
    suelo: { cara: "#b08a5a", borde: "#e0b878", tierra: "#5a4028", plataforma: "#4a5a7a", plataformaBorde: "#e8b86a" },
    acento: "#e8b86a",

    bichos: ["anillo", "sonda", "asteroide", "cristal", "gusano", "medusa"],
    nombresBichos: [
      "El Anillo que Cree que el IMg Es el Precio",
      "La Sonda que No Ve que Se Produce Menos",
      "El Asteroide que No Ve la Pérdida Social",
      "El Cristal que Confunde los Excedentes",
      "El Gusano que Se Asusta con el Costo Fijo",
      "La Medusa que No Arma su Canasta",
    ],
    andares: ["vuela", "salta", "patrulla", "guardia", "veloz", "vuela"],
    jefe: "reysaturno",
    nombreJefe: "El Rey del Oxígeno de Titán",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // las estrellas
      for (let i = 0; i < 70; i++) {
        const x = ((i * 89 - cam * 0.02) % 860 + 860) % 860 - 30;
        const y = (i * 41) % 200;
        const brillo = 0.3 + 0.3 * Math.abs(Math.sin(t / 50 + i * 1.3));
        ctx.fillStyle = `rgba(250,240,230,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 1, 1);
      }

      // SATURNO y sus anillos, enormes, llenando medio cielo
      const sx = 520 - (cam * 0.015) % 200, sy = 120;
      ctx.fillStyle = "rgba(232,184,106,.18)";                  // el anillo de atrás
      ctx.beginPath(); ctx.ellipse(sx, sy, 210, 40, -0.25, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#d8a860";                                // el planeta con sus bandas
      ctx.beginPath(); ctx.arc(sx, sy, 92, 0, Math.PI * 2); ctx.fill();
      ctx.save();
      ctx.beginPath(); ctx.arc(sx, sy, 92, 0, Math.PI * 2); ctx.clip();
      for (let k = 0; k < 8; k++) {
        ctx.fillStyle = elige(["rgba(200,140,80,.6)", "rgba(240,200,140,.5)", "rgba(170,110,60,.5)"], k);
        ctx.fillRect(sx - 100, sy - 92 + k * 24, 200, 10 + (k % 3) * 4);
      }
      ctx.fillStyle = "rgba(20,10,20,.35)";                     // la sombra del lado nocturno
      ctx.beginPath(); ctx.arc(sx + 40, sy + 20, 92, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = "rgba(240,210,150,.75)";                // los anillos de adelante
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(sx, sy, 180, 32, -0.25, 0, Math.PI); ctx.stroke();
      ctx.strokeStyle = "rgba(200,160,110,.6)";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(sx, sy, 205, 38, -0.25, 0, Math.PI); ctx.stroke();
      ctx.lineWidth = 1;

      // la niebla anaranjada de Titán, en bandas
      repetir(ctx, cam, 320, 0.05, (x, i) => {
        ctx.fillStyle = "rgba(230,150,80,.14)";
        ctx.fillRect(x, 220 + ((i * 31) % 40), 220, 10);
      });

      // las colinas de hielo y roca
      repetir(ctx, cam, 280, 0.12, (x, i) => {
        const alto = 50 + ((i * 23) % 30);
        ctx.fillStyle = elige(["#5a4030", "#4a3424", "#6a4a34"], i);
        ctx.beginPath();
        ctx.moveTo(x, 310); ctx.quadraticCurveTo(x + 80, 310 - alto * 2, x + 190, 310);
        ctx.closePath(); ctx.fill();
      });

      // EL LAGO DE METANO, oscuro y quieto, con los anillos reflejados
      ctx.fillStyle = "#2a2a3a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 30);
      for (let i = 0; i < 20; i++) {
        const x = (i * 63 - cam * 0.14) % 1000 - 40;
        ctx.fillStyle = "rgba(232,184,106,.22)";
        ctx.fillRect(x, 314 + ((i * 7) % 16), 22, 2);
      }

      // la orilla y LOS CRISTALES DE HIELO
      ctx.fillStyle = "#8a6a44";
      ctx.fillRect(0, 336, CFG.ANCHO_VISTA, 46);
      repetir(ctx, cam, 150, 0.35, (x, i) => {
        const bx = x + 30, base = 360, h = 24 + ((i * 13) % 26);
        ctx.fillStyle = elige(["rgba(160,220,240,.75)", "rgba(190,230,250,.7)", "rgba(130,200,230,.75)"], i);
        ctx.beginPath();
        ctx.moveTo(bx, base); ctx.lineTo(bx + 7, base - h); ctx.lineTo(bx + 14, base); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(bx + 10, base); ctx.lineTo(bx + 16, base - h * 0.6); ctx.lineTo(bx + 22, base); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.6)";
        ctx.fillRect(bx + 6, base - h + 6, 2, h / 2);
      });

      // las rocas del frente
      repetir(ctx, cam, 110, 0.6, (x, i) => {
        ctx.fillStyle = elige(["#5a4028", "#4a3420"], i);
        ctx.fillRect(x + 30, 372, 12 + (i % 3) * 5, 8);
      });
      ctx.fillStyle = "#4a3420";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la nieve de metano, lenta y dorada
      for (let i = 0; i < 45; i++) {
        const x = (i * 83 + Math.sin(t / 40 + i) * 20) % 860 - 30;
        const y = (i * 61 + t * 0.6) % 420;
        ctx.fillStyle = "rgba(250,220,170,.45)";
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },

  /* =========================================================
     JÚPITER — tercera parada del modo galaxia. Se camina sobre Europa,
     la luna helada, con Júpiter y su gran mancha roja en el cielo, Ío
     echando volcanes a lo lejos y el hielo rajado bajo los pies. Cada
     luna es un mercado distinto: el terreno de la discriminación.
     ========================================================= */
  jupiter: {
    nombre: "Júpiter",
    cielo: [[0, "#04060e"], [0.45, "#141a30"], [0.7, "#2a3a5a"], [0.8, "#3a4a5a"], [1, "#141c24"]],
    suelo: { cara: "#c8d8e0", borde: "#eef6fa", tierra: "#6a7a88", plataforma: "#8a5a3a", plataformaBorde: "#f2c84a" },
    acento: "#e8763a",

    bichos: ["lentes", "boleto", "cajota", "escalera", "dni", "lunita"],
    nombresBichos: [
      "Los Lentes que Buscan un Excedente que No Queda",
      "El Boleto que Ve Pérdida donde No Hay",
      "La Cajota que No Reconoce el Descuento",
      "La Escalera que Discrimina sin Diferencias",
      "El DNI que No Sabe Quién Paga Más",
      "La Lunita que Multiplica en vez de Sumar",
    ],
    andares: ["guardia", "veloz", "patrulla", "salta", "guardia", "vuela"],
    jefe: "jupiterino",
    nombreJefe: "El Señor de las Lunas",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // las estrellas
      for (let i = 0; i < 80; i++) {
        const x = ((i * 101 - cam * 0.02) % 860 + 860) % 860 - 30;
        const y = (i * 47) % 210;
        const brillo = 0.3 + 0.35 * Math.abs(Math.sin(t / 45 + i * 0.9));
        ctx.fillStyle = `rgba(230,240,255,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 1, 1);
      }

      // JÚPITER, gigante, con sus franjas y la gran mancha roja girando
      const jx = 250 - (cam * 0.012) % 160, jy = 150, jr = 120;
      ctx.save();
      ctx.beginPath(); ctx.arc(jx, jy, jr, 0, Math.PI * 2); ctx.clip();
      for (let k = 0; k < 14; k++) {
        ctx.fillStyle = elige(["#d8b490", "#c08a5a", "#ead2b0", "#a86a44", "#e0c4a0"], k);
        ctx.fillRect(jx - jr, jy - jr + k * 18, 2 * jr, 18);
      }
      const mx = jx + ((t * 0.15) % 260) - 130;                 // la mancha roja se va moviendo
      ctx.fillStyle = "#b8442a";
      ctx.beginPath(); ctx.ellipse(mx, jy + 34, 26, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(240,200,170,.5)";
      ctx.beginPath(); ctx.ellipse(mx, jy + 34, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(10,10,30,.35)";                     // el lado de la noche
      ctx.beginPath(); ctx.arc(jx + 60, jy + 10, jr, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // ÍO a lo lejos, amarillo, con un volcán que escupe azufre
      const ix = 640 - (cam * 0.03) % 300, iy = 70;
      ctx.fillStyle = "#e8c84a";
      ctx.beginPath(); ctx.arc(ix, iy, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c86a2a";
      ctx.fillRect(ix - 6, iy - 4, 4, 4); ctx.fillRect(ix + 4, iy + 5, 5, 3);
      const sube = (t % 60) / 60;
      ctx.fillStyle = `rgba(150,180,255,${(0.6 - sube * 0.6).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(ix + 2, iy - 16 - sube * 18, 3 + sube * 6, 0, Math.PI * 2); ctx.fill();

      // las crestas de hielo lejanas
      repetir(ctx, cam, 260, 0.12, (x, i) => {
        const alto = 30 + ((i * 19) % 30);
        ctx.fillStyle = elige(["#8aa0b4", "#7a90a6", "#9ab0c4"], i);
        ctx.beginPath();
        ctx.moveTo(x, 306); ctx.lineTo(x + 50, 306 - alto); ctx.lineTo(x + 70, 306 - alto + 8);
        ctx.lineTo(x + 140, 306); ctx.closePath(); ctx.fill();
      });

      // LA LLANURA DE HIELO de Europa, con las grietas rojizas
      ctx.fillStyle = "#b0c4d2";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 76);
      ctx.fillStyle = "#d4e4ee";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 140, 0.35, (x, i) => {
        ctx.strokeStyle = "rgba(160,80,50,.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, 318 + (i % 3) * 10);
        ctx.lineTo(x + 40, 326 + ((i * 7) % 12));
        ctx.lineTo(x + 90, 316 + ((i * 11) % 18));
        ctx.lineTo(x + 140, 330);
        ctx.stroke();
        ctx.lineWidth = 1;
      });

      // los géiseres de agua que salen por las grietas
      repetir(ctx, cam, 330, 0.45, (x, i) => {
        const bx = x + 80, fase = ((t + i * 37) % 90) / 90;
        ctx.fillStyle = "#e8f4fa";
        ctx.fillRect(bx - 6, 356, 12, 4);
        if (fase < 0.6) {
          const h = 20 + fase * 70;
          ctx.fillStyle = `rgba(220,240,255,${(0.7 - fase).toFixed(2)})`;
          ctx.fillRect(bx - 2, 356 - h, 4, h);
          ctx.beginPath(); ctx.arc(bx, 356 - h, 6 + fase * 6, 0, Math.PI * 2); ctx.fill();
        }
      });

      // los bloques de hielo del frente
      repetir(ctx, cam, 120, 0.6, (x, i) => {
        ctx.fillStyle = elige(["#d8eaf4", "#c0d6e4", "#e8f4fa"], i);
        ctx.fillRect(x + 20, 368, 16 + (i % 3) * 6, 12);
        ctx.fillStyle = "rgba(255,255,255,.7)";
        ctx.fillRect(x + 22, 370, 4, 4);
      });
      ctx.fillStyle = "#8aa0b4";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // escarcha que brilla y flota
      for (let i = 0; i < 35; i++) {
        const x = (i * 97 + t * 0.5) % 860 - 30;
        const y = 120 + ((i * 53) % 260) + Math.sin(t / 25 + i) * 5;
        const b = 0.3 + 0.4 * Math.abs(Math.sin(t / 15 + i));
        ctx.fillStyle = `rgba(230,245,255,${b.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },

  /* =========================================================
     NEPTUNO — cuarta parada del modo galaxia. Un mercado flotante en
     órbita: cientos de tiendas con letreros de neón que venden casi lo
     mismo, cada una con su sabor. Neptuno azul y sus vientos al fondo.
     ========================================================= */
  neptuno: {
    nombre: "Neptuno",
    cielo: [[0, "#02030a"], [0.45, "#0a1430"], [0.72, "#14285a"], [0.8, "#1a2440"], [1, "#0a1020"]],
    suelo: { cara: "#5a6478", borde: "#8a94a8", tierra: "#2a3040", plataforma: "#3a2a5a", plataformaBorde: "#e85ac8" },
    acento: "#5ae0f0",

    bichos: ["botella", "letrero", "cajero", "burbuja", "calamar", "tritoncito"],
    nombresBichos: [
      "La Botella que Se Cree Idéntica",
      "El Letrero que No Pone su Precio",
      "El Cajero que Espera Ganar Siempre",
      "La Burbuja que No Ve la Pérdida Social",
      "El Calamar que Busca la Escala Mínima",
      "El Tritoncito que Iguala Precio y Costo Marginal",
    ],
    andares: ["salta", "guardia", "patrulla", "vuela", "veloz", "salta"],
    jefe: "neptunio",
    nombreJefe: "El Administrador de la Estación",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // las estrellas
      for (let i = 0; i < 80; i++) {
        const x = ((i * 93 - cam * 0.02) % 860 + 860) % 860 - 30;
        const y = (i * 43) % 220;
        const brillo = 0.3 + 0.35 * Math.abs(Math.sin(t / 40 + i * 1.1));
        ctx.fillStyle = `rgba(220,235,255,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 1, 1);
      }

      // NEPTUNO, azul profundo, con sus vientos blancos que corren
      const nx = 600 - (cam * 0.012) % 140, ny = 130, nr = 100;
      ctx.save();
      ctx.beginPath(); ctx.arc(nx, ny, nr, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = "#2a5ac0"; ctx.fillRect(nx - nr, ny - nr, 2 * nr, 2 * nr);
      for (let k = 0; k < 7; k++) {
        ctx.fillStyle = elige(["rgba(60,120,220,.7)", "rgba(30,70,170,.6)", "rgba(80,150,240,.5)"], k);
        ctx.fillRect(nx - nr, ny - nr + k * 30, 2 * nr, 14);
      }
      const v = (t * 0.6) % 260;                                // las nubes blancas que viajan
      ctx.fillStyle = "rgba(240,250,255,.7)";
      ctx.fillRect(nx - nr + v - 60, ny - 30, 40, 4);
      ctx.fillRect(nx - nr + ((v + 120) % 260) - 60, ny + 22, 30, 3);
      ctx.fillStyle = "#14286a";                                // la gran mancha oscura
      ctx.beginPath(); ctx.ellipse(nx - 20, ny + 4, 18, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(5,10,30,.4)";
      ctx.beginPath(); ctx.arc(nx + 50, ny + 20, nr, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // LAS NAVES de los clientes que llegan y se van (libre entrada y salida)
      for (let i = 0; i < 4; i++) {
        const x = ((i * 240 + t * (1 + i * 0.3)) % 1000) - 100;
        const y = 70 + i * 34;
        ctx.fillStyle = "rgba(200,210,230,.85)";
        ctx.fillRect(x, y, 14, 4);
        ctx.fillStyle = "rgba(255,180,80,.8)";
        ctx.fillRect(x - 4, y + 1, 4, 2);
      }

      // LAS TORRES de la estación, al fondo
      repetir(ctx, cam, 240, 0.12, (x, i) => {
        const alto = 90 + ((i * 37) % 60), base = 310;
        ctx.fillStyle = elige(["#1a2238", "#202a44", "#161c30"], i);
        ctx.fillRect(x + 40, base - alto, 34, alto);
        ctx.fillRect(x + 34, base - alto - 8, 46, 8);
        for (let py = base - alto + 10; py < base - 8; py += 14) {
          ctx.fillStyle = (py + i * 7 + Math.floor(t / 30)) % 3 === 0 ? "#f2d24a" : "rgba(90,224,240,.5)";
          ctx.fillRect(x + 46, py, 6, 5); ctx.fillRect(x + 60, py, 6, 5);
        }
      });

      // EL PISO de la plataforma, metálico
      ctx.fillStyle = "#3a4256";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 76);
      ctx.fillStyle = "#5a6478";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 30; i++) {
        const x = (i * 40 - cam * 0.5) % 1200 - 40;
        ctx.fillStyle = "rgba(10,14,24,.4)";
        ctx.fillRect(x, 310, 2, 70);
      }

      // LAS TIENDAS con letreros de neón: todas venden casi lo mismo
      repetir(ctx, cam, 180, 0.35, (x, i) => {
        const bx = x + 20, base = 362;
        const neon = elige(["#e85ac8", "#5ae0f0", "#f2d24a", "#7ae08a", "#ff7a4a"], i);
        ctx.fillStyle = "#242c40";
        ctx.fillRect(bx, base - 44, 70, 44);
        ctx.fillStyle = "#141a2a";
        ctx.fillRect(bx + 8, base - 30, 54, 30);
        ctx.fillStyle = neon;                                   // el letrero prende y apaga
        ctx.globalAlpha = (t / 20 + i) % 6 < 5 ? 0.95 : 0.35;
        ctx.fillRect(bx + 6, base - 54, 58, 10);
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#141a2a";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 12 + k * 13, base - 52, 7, 6);
        ctx.fillStyle = neon;                                   // la botella de la vitrina, de otro color
        ctx.fillRect(bx + 30, base - 24, 8, 16);
        ctx.fillRect(bx + 32, base - 28, 4, 4);
      });

      // las cajas y barandas del frente
      repetir(ctx, cam, 130, 0.6, (x, i) => {
        ctx.fillStyle = elige(["#4a5266", "#3a4256"], i);
        ctx.fillRect(x + 20, 368, 18, 12);
        ctx.fillStyle = "rgba(90,224,240,.6)";
        ctx.fillRect(x + 20, 368, 18, 2);
      });
      ctx.fillStyle = "#2a3040";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // chispas de neón que flotan en el aire de la estación
      for (let i = 0; i < 30; i++) {
        const x = (i * 89 + t * 0.7) % 860 - 30;
        const y = 150 + ((i * 51) % 220) + Math.sin(t / 20 + i) * 6;
        const c = ["232,90,200", "90,224,240", "242,210,74"][i % 3];
        ctx.fillStyle = `rgba(${c},${(0.3 + 0.4 * Math.abs(Math.sin(t / 12 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },

  /* =========================================================
     VENUS — quinta parada del modo galaxia. El planeta del efecto
     invernadero: nubes ácidas amarillas, un cielo anaranjado que casi
     no deja ver, fábricas de la colonia echando humo y un sol enorme.
     ========================================================= */
  venus: {
    nombre: "Venus",
    cielo: [[0, "#3a2010"], [0.35, "#8a5020"], [0.62, "#d89a40"], [0.8, "#6a4020"], [1, "#2a180a"]],
    suelo: { cara: "#8a6a3a", borde: "#b8904a", tierra: "#4a3418", plataforma: "#5a4a5a", plataformaBorde: "#c8d84a" },
    acento: "#c8d84a",

    bichos: ["nubeacida", "chimenea", "cigarro", "fuegos", "farola", "mango"],
    nombresBichos: [
      "La Nube que Cree que Se Produce de Menos",
      "La Chimenea que Pide un Subsidio",
      "El Cigarro que No Ve al Tercero",
      "Los Fuegos que No Saben que Son Públicos",
      "La Farola que Nadie Quiere Prender",
      "El Mango que No Sabe Negociar",
    ],
    andares: ["vuela", "guardia", "patrulla", "salta", "guardia", "salta"],
    jefe: "pigou",
    nombreJefe: "El Gobernador de los Impuestos Verdes",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol, grande y borroso detrás de las nubes
      ctx.fillStyle = "rgba(255,230,160,.18)";
      ctx.beginPath(); ctx.arc(620, 90, 90, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,240,190,.55)";
      ctx.beginPath(); ctx.arc(620, 90, 36, 0, Math.PI * 2); ctx.fill();

      // LAS NUBES ÁCIDAS, en capas que se mueven a distinta velocidad
      for (let capa = 0; capa < 3; capa++) {
        repetir(ctx, cam + t * (0.3 + capa * 0.25), 300, 0.05 + capa * 0.04, (x, i) => {
          const y = 40 + capa * 55 + ((i * 23) % 20);
          ctx.fillStyle = ["rgba(220,200,90,.30)", "rgba(200,160,60,.32)", "rgba(180,130,50,.35)"][capa];
          ctx.beginPath(); ctx.ellipse(x + 100, y, 120, 18, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(x + 60, y - 10, 60, 14, 0, 0, Math.PI * 2); ctx.fill();
        });
      }

      // los volcanes y las montañas lejanas
      repetir(ctx, cam, 360, 0.1, (x, i) => {
        const alto = 70 + ((i * 29) % 40);
        ctx.fillStyle = elige(["#5a3418", "#4a2c14", "#643a1c"], i);
        ctx.beginPath();
        ctx.moveTo(x, 306); ctx.lineTo(x + 120, 306 - alto); ctx.lineTo(x + 150, 306 - alto);
        ctx.lineTo(x + 270, 306); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,120,40,.6)";                  // la lava en la cima
        ctx.fillRect(x + 122, 306 - alto, 26, 3);
      });

      // LAS FÁBRICAS de la colonia, con el humo que molesta a los vecinos
      repetir(ctx, cam, 300, 0.25, (x, i) => {
        const bx = x + 60, base = 330;
        ctx.fillStyle = "#3a2a20";
        ctx.fillRect(bx, base - 50, 90, 50);
        ctx.fillRect(bx + 10, base - 90, 14, 40);
        ctx.fillRect(bx + 60, base - 76, 12, 26);
        ctx.fillStyle = "#f2c84a";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 8 + k * 20, base - 34, 10, 8);
        for (let k = 0; k < 4; k++) {                            // el humo que sube y se va
          const f = ((t * 0.5 + k * 25 + i * 13) % 100) / 100;
          ctx.fillStyle = `rgba(110,100,80,${(0.55 - f * 0.5).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(bx + 17 + f * 40, base - 96 - f * 60, 6 + f * 14, 0, Math.PI * 2); ctx.fill();
        }
      });

      // EL SUELO rocoso y caliente
      ctx.fillStyle = "#6a4a26";
      ctx.fillRect(0, 330, CFG.ANCHO_VISTA, 52);
      ctx.fillStyle = "#8a6232";
      ctx.fillRect(0, 330, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 150, 0.4, (x, i) => {                    // las grietas con brillo de lava
        ctx.strokeStyle = "rgba(255,110,40,.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 10, 344 + (i % 3) * 6); ctx.lineTo(x + 50, 350); ctx.lineTo(x + 90, 342 + ((i * 7) % 10));
        ctx.stroke();
        ctx.lineWidth = 1;
      });

      // LAS FAROLAS de la colonia, el bien público que nadie quiere pagar
      repetir(ctx, cam, 200, 0.6, (x, i) => {
        const bx = x + 50, base = 382;
        ctx.fillStyle = "#2a2420";
        ctx.fillRect(bx, base - 56, 4, 56);
        ctx.fillRect(bx - 6, base - 60, 16, 5);
        ctx.fillStyle = "rgba(255,240,170,.9)";
        ctx.fillRect(bx - 4, base - 56, 12, 4);
        ctx.fillStyle = "rgba(255,240,170,.12)";
        ctx.beginPath(); ctx.arc(bx + 2, base - 52, 18, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#3a2810";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la lluvia ácida, fina y amarilla, que se evapora antes de tocar el piso
      for (let i = 0; i < 55; i++) {
        const x = (i * 67 + t * 0.8) % 860 - 30;
        const y = (i * 89 + t * 4) % 320;
        ctx.fillStyle = `rgba(210,220,90,${(0.45 - y / 900).toFixed(2)})`;
        ctx.fillRect(x, y, 1, 6);
      }
    },
  },
};

/** Pinta el cielo del tema (degradado vertical). */
export function pintarCielo(ctx, tema) {
  const g = ctx.createLinearGradient(0, 0, 0, CFG.ALTO_VISTA);
  (TEMAS[tema] || TEMAS.puerto).cielo.forEach(([p, c]) => g.addColorStop(p, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CFG.ANCHO_VISTA, CFG.ALTO_VISTA);
}

/** Dibuja un bloque de suelo o plataforma con los colores del tema. */
export function pintarTile(ctx, tema, tipo, px, py) {
  const p = (TEMAS[tema] || TEMAS.puerto).suelo;
  if (tipo === "suelo") {
    ctx.fillStyle = p.cara; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = p.borde; ctx.fillRect(px, py, T, 6);
    ctx.fillStyle = "rgba(0,0,0,.16)";
    ctx.fillRect(px + 4, py + 12, 8, 5); ctx.fillRect(px + 20, py + 21, 7, 5);
  } else if (tipo === "tierra") {
    ctx.fillStyle = p.tierra; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = "rgba(0,0,0,.14)";
    ctx.fillRect(px + 6, py + 7, 6, 5); ctx.fillRect(px + 19, py + 18, 6, 5);
  } else { // plataforma
    ctx.fillStyle = p.plataforma; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = p.plataformaBorde; ctx.fillRect(px, py, T, 5);
    ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(px, py + T - 4, T, 4);
  }
}
