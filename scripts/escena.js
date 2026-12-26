/**
 * escena.js — las partes cinematográficas del juego.
 *
 *  - introJefe(): viñetas estilo manga antes de pelear con el jefe del distrito.
 *  - animarPortada(): la escena que corre sola en la pantalla de inicio.
 *  - galeriaPersonajes(): las tarjetas con los bichos que el alumno va a encontrar.
 *
 * Nada de esto afecta a la lógica del juego: si se quita, el juego sigue andando.
 */
import { pintar, miniatura, medida } from "./sprites.js";
import { Audio } from "./audio.js";

/* ==============================================================
   1. VIÑETAS DEL JEFE
   ============================================================== */
const capa = document.getElementById("manga");

export function introJefe({ nombre, sprite, distrito, retos }, alTerminar) {
  let cerrado = false;
  const cerrar = () => {
    if (cerrado) return;
    cerrado = true;
    capa.classList.remove("visible");
    capa.hidden = true;
    capa.innerHTML = "";
    clearTimeout(temporizador);
    alTerminar();
  };

  capa.innerHTML = `
    <div class="manga-tiras">
      <div class="vineta v1">
        <div class="lineas"></div>
        <span class="texto">Algo grande se mueve al final de ${distrito}…</span>
      </div>
      <div class="vineta v2">
        <div class="lineas rapidas"></div>
        <span class="retrato" id="manga-jefe"></span>
        <span class="nombre">${nombre}</span>
      </div>
      <div class="vineta v3">
        <span class="retrato chico" id="manga-jose"></span>
        <span class="texto">«${retos} preguntas y cae.»</span>
      </div>
      <div class="estampa">¡A PELEAR!</div>
    </div>
    <button class="saltar">Saltar ▸</button>`;

  capa.querySelector("#manga-jefe").appendChild(miniatura(sprite, 5));
  capa.querySelector("#manga-jose").appendChild(miniatura("jose_quieto", 5));
  capa.hidden = false;
  setTimeout(() => capa.classList.add("visible"), 16);   // deja que aplique la transición

  // golpes de sonido acompañando cada viñeta
  [0, 550, 1100].forEach((ms, i) => setTimeout(() => Audio.tono(160 + i * 90, 0.18, "square", 0.05), ms));
  setTimeout(() => Audio.golpe(), 1750);

  capa.addEventListener("click", cerrar, { once: true });
  const temporizador = setTimeout(cerrar, 2900);
}

/* ==============================================================
   2. ESCENA ANIMADA DE LA PORTADA
   ============================================================== */
export function animarPortada(lienzo) {
  const ctx = lienzo.getContext("2d");
  const A = lienzo.width, H = lienzo.height;
  const SUELO = H - 26;
  let t = 0, corriendo = true;

  // objetos que cruzan la escena
  const monedas = [0, 1, 2].map((i) => ({ x: 180 + i * 260, y: SUELO - 74 }));
  const bichos = [
    { x: 320, sprite: "gaviota" },
    { x: 700, sprite: "cono" },
  ];

  function cuadro() {
    if (!corriendo) return;
    t++;
    const desp = t * 1.7;   // la escena se desplaza sola

    // cielo del amanecer
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#1b2b52"); g.addColorStop(0.6, "#4a6ea8"); g.addColorStop(1, "#f0b26b");
    ctx.fillStyle = g; ctx.fillRect(0, 0, A, H);

    // cerros y grúas al fondo
    for (let i = 0; i < 8; i++) {
      const x = (i * 190 - (desp * 0.25) % 190 + A + 190) % (A + 380) - 190;
      ctx.fillStyle = "#243b56";
      ctx.fillRect(x + 30, SUELO - 96, 7, 96);
      ctx.fillRect(x + 30, SUELO - 100, 74, 6);
      ctx.fillStyle = "#2f6b8f";
      ctx.fillRect(x + 110, SUELO - 34, 40, 20);
      ctx.fillStyle = "#c14a22";
      ctx.fillRect(x + 110, SUELO - 54, 40, 20);
    }

    // piso
    ctx.fillStyle = "#5d6b78"; ctx.fillRect(0, SUELO, A, H - SUELO);
    ctx.fillStyle = "#8fa3b0"; ctx.fillRect(0, SUELO, A, 5);
    for (let i = 0; i < 30; i++) {
      const x = (i * 61 - desp % 61 + A) % (A + 61) - 30;
      ctx.fillStyle = "rgba(0,0,0,.16)";
      ctx.fillRect(x, SUELO + 12, 9, 5);
    }

    // monedas girando
    monedas.forEach((m, i) => {
      const x = (m.x - desp % (A + 300) + A + 300) % (A + 300) - 60;
      const gira = Math.floor((t + i * 9) / 9) % 4;
      pintar(ctx, gira === 2 ? "moneda_b" : "moneda_a", x, m.y + Math.sin((t + i * 20) / 20) * 3);
    });

    // bichos con su globito
    bichos.forEach((b, i) => {
      const x = (b.x - desp % (A + 400) + A + 400) % (A + 400) - 60;
      const flota = Math.sin((t + i * 30) / 16) * 2;
      pintar(ctx, b.sprite, x, SUELO - 26 + flota, true);
      ctx.fillStyle = "rgba(18,16,42,.85)";
      ctx.fillRect(x + 8, SUELO - 44 + flota, 14, 12);
      ctx.fillStyle = "#ffd166";
      ctx.font = "bold 11px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText("?", x + 15, SUELO - 34 + flota);
      ctx.textAlign = "left";
    });

    // José corriendo en el sitio, con saltitos cada cierto rato
    const cicloSalto = t % 200;
    const salto = cicloSalto < 40 ? -Math.sin((cicloSalto / 40) * Math.PI) * 54 : 0;
    const enAire = salto < -1;
    const sprite = enAire ? "jose_salta" : (Math.floor(t / 6) % 2 ? "jose_paso_a" : "jose_paso_b");
    const m = medida(sprite);
    pintar(ctx, sprite, 96, SUELO - m.alto + salto);

    // garúa
    ctx.strokeStyle = "rgba(200,225,255,.30)"; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 40; i++) {
      const x = (i * 137 + t * 2.4) % (A + 40) - 20;
      const y = (i * 71 + t * 7) % H;
      ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 9);
    }
    ctx.stroke();

    requestAnimationFrame(cuadro);
  }
  cuadro();

  return () => { corriendo = false; };
}

/* ==============================================================
   3. TARJETAS DE PERSONAJES
   ============================================================== */
const FICHAS = [
  { sprite: "jose_quieto", nombre: "José", texto: "Tú. Corre, salta y responde." },
  { sprite: "gaviota", nombre: "La Gaviota que Cree que Economizar es Ahorrar", texto: "Callao: economizar no es guardar la plata, es usarla de la mejor manera. Si lo que más conviene es gastarla toda, economizar es gastarla toda." },
  { sprite: "brujula", nombre: "La Brújula que Apunta a la Segunda Mejor", texto: "Usa la definición 2 del costo de oportunidad, que solo acierta cuando ya se eligió la mejor opción. La definición de oro es la mejor de las DEJADAS DE LADO." },
  { sprite: "contenedor", nombre: "El Contenedor que Suma lo que No Se Suma", texto: "Apila todas las alternativas descartadas y las suma. No se puede: nadie hace dos cosas a la vez, así que solo se sacrifica UNA." },
  { sprite: "barril", nombre: "El Barril que Solo Mira lo que Entra", texto: "Compara ingresos en vez de beneficios contables. El restaurante criollo trae S/ 5 000, el ingreso más alto, y aun así deja menos que el chifa." },
  { sprite: "ancla", nombre: "El Ancla que No Resta el Costo de Oportunidad", texto: "Se queda en el beneficio contable y nunca llega al económico. El beneficio económico es lo que sirve para juzgar la decisión, no para contar la plata." },
  { sprite: "chaleco", nombre: "El Chaleco que Cree que Ganar Plata es Decidir Bien", texto: "Parodi ganó S/ 11 000 con la droguería y aun así se equivocó: su beneficio económico es −1 000 porque de profe UP sacaba 12 000." },
  { sprite: "submarino", nombre: "El Submarino que Suma los Empates", texto: "Cuando CR7 y Mbappé empatan en 999 útiles, suma los dos. El valor del costo de oportunidad es 999 y no se puede decir cuál es, pero es uno solo." },
  { sprite: "pulpo", nombre: "El Pulpo que Cree que lo Gratis No Cuesta", texto: "Jefe del Callao: jura que si no se gastó un sol no hay nada que descontar. Pero el costo económico es el costo contable MÁS el de oportunidad, y siempre hay costo de oportunidad." },
  { sprite: "paloma", nombre: "La Paloma que Cree que lo Regalado no Cuesta", texto: "La entrada de Lucía fue un regalo y ni siquiera se puede revender, pero ir igual cuesta: se pierde el otro concierto." },
  { sprite: "boleta", nombre: "La Boleta que Pesa Aunque ya Esté Pagada", texto: "Costo hundido: lo que ya se pagó y no se devuelve es igual en todas las alternativas, así que no debe pesar en la decisión." },
  { sprite: "candado", nombre: "El Candado que Cree que lo Propio Sale Gratis", texto: "El local es suyo y no paga alquiler, pero al ocuparlo deja de cobrar los S/ 5 000 que le daría alquilarlo." },
  { sprite: "cronometro", nombre: "El Cronómetro que Regala sus Horas", texto: "Tu hora vale. Cocinar no cuesta solo los insumos: cuesta los insumos más la hora que te toma." },
  { sprite: "cometa", nombre: "La Cometa que Solo Cuenta lo que es Plata", texto: "Si el enunciado te dice cuánto vale la tranquilidad de leer en el bus, ya está valorizada y suma como ingreso." },
  { sprite: "cono", nombre: "El Cono que se Olvida de Restar el Malestar", texto: "Las utilidades suman y las desutilidades restan, y solo en la alternativa donde aparecen." },
  { sprite: "almohada", nombre: "La Almohada que Cree que Dormir no Cuesta Nada", texto: "El costo de oportunidad casi nunca es nulo: no se mide por lo que puedes hacer dentro, sino por lo que dejas afuera." },
  { sprite: "combi", nombre: "La Combi Indecisa", texto: "Jefa del malecón: nunca escoge su ruta." },
  { sprite: "cuy", nombre: "Cuy Regateador", texto: "Confunde la demanda con la cantidad demandada." },
  { sprite: "torito", nombre: "El Torito de Pucará", texto: "Jefe de la plaza: no sabe igualar oferta con demanda." },
  { sprite: "flor", nombre: "La Flor Paradita", texto: "Vertical y orgullosa: pase lo que pase, la cantidad no se mueve." },
  { sprite: "ardilla", nombre: "La Ardilla Curvilínea", texto: "Jura que si no es recta, no es demanda." },
  { sprite: "monumento", nombre: "El Monumento Inamovible", texto: "Jefe de Jesús María: pendiente infinita y cero ganas de moverse." },
  { sprite: "globo", nombre: "El Globo Invertido", texto: "Confunde la pendiente con la pendiente inversa." },
  { sprite: "diana", nombre: "La Diana sin Punto", texto: "Tiene la pendiente lista, pero nunca encuentra el punto." },
  { sprite: "payaso", nombre: "El Payaso de las Máximas", texto: "Jefe de Lince: no distingue la máxima de las máximas disposiciones a pagar." },
  { sprite: "maletin", nombre: "El Maletín Deslizado", texto: "Cree que la curva se desplaza cuando solo cambia el precio." },
  { sprite: "corbata", nombre: "La Corbata Sustituta", texto: "Confunde los bienes sustitutos con los complementarios." },
  { sprite: "ejecutivo", nombre: "El Ejecutivo de las Expectativas", texto: "Jefe de San Isidro: olvida que las expectativas mueven las dos curvas." },
  { sprite: "parapente", nombre: "El Parapente sin Ajuste", texto: "Cree que del viejo equilibrio se salta al nuevo de un tirón." },
  { sprite: "tabla", nombre: "La Tabla Escasa", texto: "Confunde la escasez con la sobreproducción." },
  { sprite: "gato", nombre: "El Gato del Desequilibrio", texto: "Jefe de Miraflores: jura que la ley de la demanda dejó de cumplirse." },
  { sprite: "guitarra", nombre: "La Guitarra Multiplicada", texto: "Multiplica el precio por el número de consumidores e infla la economía." },
  { sprite: "aerosol", nombre: "El Aerosol Individual", texto: "Escribe Q donde va q, y al revés." },
  { sprite: "bohemio", nombre: "El Bohemio de los Suspiros", texto: "Jefe de Barranco: suma todas las demandas de una, sin fijarse en los tramos." },
  { sprite: "bote", nombre: "El Bote Multiplicado", texto: "Multiplica la oferta sin despejar la q: se le infla el precio." },
  { sprite: "red", nombre: "La Red sin Tramos", texto: "Junta a todos los vendedores de un tirón, aunque no hayan entrado todavía." },
  { sprite: "pescador", nombre: "El Pescador de los Tramos", texto: "Jefe de Chorrillos: nunca sabe quién zarpa primero al mercado." },
  { sprite: "carretilla", nombre: "La Carretilla Amontonada", texto: "Echa todas las demandas al mismo montón, sin mirar quién ya entró." },
  { sprite: "casco", nombre: "El Casco sin Comprobar", texto: "Despeja el precio y se va contento, sin revisar si cae en el tramo." },
  { sprite: "capataz", nombre: "El Capataz de los Dos Frentes", texto: "Jefe de Villa El Salvador: se pierde cuando la oferta y la demanda se parten a la vez." },
  { sprite: "zorro", nombre: "El Zorro de la Pendiente", texto: "Entrega la pendiente cuando le piden la elasticidad." },
  { sprite: "cantaro", nombre: "El Cántaro sin Signo", texto: "Se olvida de que la elasticidad precio siempre sale negativa." },
  { sprite: "sacerdote", nombre: "El Sacerdote del Oráculo", texto: "Jefe de Lurín: predice con un solo punto lo que pasa en toda la curva." },
  { sprite: "ola", nombre: "La Ola de Ida y Vuelta", texto: "Le sale una elasticidad distinta según de qué lado la midas." },
  { sprite: "boya", nombre: "La Boya Anclada", texto: "Se queda amarrada al punto de partida en vez de usar el promedio." },
  { sprite: "lobo", nombre: "El Lobo del Menos", texto: "Le pone signo menos a todo, hasta a la elasticidad de la oferta." },
  { sprite: "surfista", nombre: "El Campeón de Punta Rocas", texto: "Jefe de Punta Hermosa: gana campeonatos pero no sabe dónde nace su propia ola." },
  { sprite: "lancha", nombre: "La Lancha sin Signo", texto: "Calcula la elasticidad ingreso y se come el menos que separa lo normal de lo inferior." },
  { sprite: "yate", nombre: "El Yate Presumido", texto: "Se cree de lujo con cualquier elasticidad positiva, aunque no pase de 1." },
  { sprite: "chita", nombre: "La Chita del Precio", texto: "Le mueven el ingreso y ella responde con la elasticidad precio." },
  { sprite: "patron", nombre: "El Patrón que Mueve el Precio", texto: "Jefe de Pucusana: cuando suben los ingresos él también mueve el precio, y el precio debía quedarse quieto." },
  { sprite: "maniqui", nombre: "El Maniquí que se Mira", texto: "Le preguntan por el precio del bien de al lado y responde mirando el suyo." },
  { sprite: "carrete", nombre: "El Carrete Suelto", texto: "Jura que el hilo se vende solo, cuando siempre se va con la aguja." },
  { sprite: "tijera", nombre: "La Tijera del Signo", texto: "Corta el menos de la elasticidad y convierte complementarios en sustitutos." },
  { sprite: "jalador", nombre: "El Jalador de Gamarra", texto: "Jefe de La Victoria: te mete a cualquier galería sin saber si esa tienda le compite o le complementa." },
  { sprite: "percha", nombre: "La Percha sin Excedente", texto: "Cree que lo que ganó en la compra es lo que pagó, y no lo que se ahorró." },
  { sprite: "caja", nombre: "La Caja de la Cantidad de Más", texto: "Insiste en vender una unidad después de la cantidad transada, donde ya nadie gana." },
  { sprite: "etiqueta", nombre: "La Etiqueta al Revés", texto: "Confunde la máxima disposición a pagar con la mínima disposición para vender." },
  { sprite: "regateador", nombre: "El Regateador del Ajuste", texto: "Jefe del Cercado: ve que falta producto y baja el precio, justo al revés de lo que pide el ajuste." },
  { sprite: "garita", nombre: "La Garita de la Imposición", texto: "Cree que el impuesto lo paga aquel a quien se lo cobran, y ahí se queda." },
  { sprite: "barrera", nombre: "La Barrera Torcida", texto: "Al gravar una curva le tuerce la pendiente, cuando lo único que se mueve es el intercepto." },
  { sprite: "ticket", nombre: "El Ticket al Revés", texto: "Anota el precio de compra abajo y el de venta arriba, justo al revés." },
  { sprite: "cobrador", nombre: "El Cobrador sin Elasticidad", texto: "Jefe de Puente Piedra: jura que el impuesto siempre se parte mitad y mitad." },
  { sprite: "vale", nombre: "El Vale del Que Recibe", texto: "Cree que el beneficiado por el subsidio es el que tiene el papelito en la mano." },
  { sprite: "cucharon", nombre: "El Cucharón al Revés", texto: "Sirve el precio de compra arriba y el de venta abajo, como si fuera un impuesto." },
  { sprite: "plato", nombre: "El Plato sin Pérdida", texto: "Como el Estado está regalando plata, jura que acá no puede haber pérdida de eficiencia." },
  { sprite: "cocinera", nombre: "La Cocinera del Reparto", texto: "Jefa de Comas: reparte el subsidio mitad y mitad sin mirar quién es el más inelástico." },
  { sprite: "manta", nombre: "La Manta del Precio Fijo", texto: "Cree que con poner el precio bajo ya va a haber producto en la manta." },
  { sprite: "estante", nombre: "El Estante Vacío", texto: "Cuenta como transado lo que la gente quería llevarse, no lo poquito que quedó en el estante." },
  { sprite: "cartel", nombre: "El Cartel de los 200 Soles", texto: "Pone un tope por encima del precio de equilibrio y jura que cambió algo." },
  { sprite: "revendedor", nombre: "El Revendedor de Bajo el Puente", texto: "Jefe del Rímac: compra al precio tope y revende al del mercado negro, que sale carísimo." },
  { sprite: "reloj", nombre: "El Reloj Marcador de Vitarte", texto: "Marca un sueldo más alto y da por hecho que la planta va a contratar a más gente." },
  { sprite: "telar", nombre: "El Telar de una Sola Trama", texto: "Teje la misma conclusión para toda política: jura que todas bajan la cantidad transada." },
  { sprite: "planilla", nombre: "La Planilla de un Solo Objetivo", texto: "Firma la medida que cumple un objetivo y ni mira los otros dos que le encargaron." },
  { sprite: "ministro", nombre: "El Ministro de las Dos Medidas", texto: "Jefe de Ate: trae dos políticas, recomienda una sin dudarlo y nunca compara sus pérdidas." },
  { sprite: "hito", nombre: "El Hito del Uno", texto: "No sabe que la elasticidad 1 es la frontera, y le dice elástico a todo lo que pase de cero." },
  { sprite: "vagon", nombre: "El Vagón de la Cantidad Fija", texto: "Sale con los mismos pasajeros pase lo que pase con el precio: para él toda demanda es inelástica." },
  { sprite: "aceituna", nombre: "La Aceituna sin Valor Absoluto", texto: "Se queda con el signo menos de la elasticidad precio y termina comparando al revés." },
  { sprite: "aduanero", nombre: "El Aduanero de la Intervención", texto: "Jefe de Tacna: reparte la carga de cada política mitad y mitad sin mirar quién es más inelástico." },
  { sprite: "rocoto", nombre: "El Rocoto que No se Sacia", texto: "Sigue comiendo después de llenarse y jura que su utilidad total sigue subiendo." },
  { sprite: "sillar", nombre: "El Sillar Torcido", texto: "Dibuja la curva de indiferencia cóncava y encima deja que se crucen entre ellas." },
  { sprite: "camaron", nombre: "El Camarón de la Pendiente", texto: "Confunde la pendiente de la restricción presupuestaria con la de la curva de indiferencia." },
  { sprite: "picantera", nombre: "La Picantera de las Dos Canastas", texto: "Jefa de Arequipa: le pones dos canastas al frente y no es capaz de decir cuál prefiere." },
  { sprite: "siku", nombre: "El Siku que Toca Dos Veces", texto: "Zampoña de dos filas: hace que la curva de indiferencia toque la recta en dos puntos, cuando la óptima la toca una sola vez." },
  { sprite: "diablo", nombre: "El Diablo de los Cuernos Disparejos", texto: "Bailarín de la Candelaria: iguala la tasa marginal de sustitución con cualquier cosa menos con el ratio de precios." },
  { sprite: "chullo", nombre: "El Chullo del Sol Gastado", texto: "Ve que su canasta no es la óptima pero no sabe de cuál de los dos bienes comprar más." },
  { sprite: "tejedor", nombre: "El Tejedor de Taquile", texto: "Jefe de Puno: teje su canasta sin igualar nunca la felicidad que le da cada sol gastado." },
  { sprite: "arpa", nombre: "El Arpa sin su Violín", texto: "Ayacucho: el arpa sola no hace la danza, y él igual jura que su utilidad sube comprando más de un solo bien." },
  { sprite: "retablo", nombre: "El Retablo que Busca la Tangencia", texto: "En complementarios perfectos se pone a igualar la TMgS con el ratio de precios, donde la curva es una esquina y no hay tangencia." },
  { sprite: "huamanga", nombre: "La Piedra de Huamanga que No Cruza", texto: "Le dicen «es lo mismo 3 de X que 4 de Y» y se queda con los números donde estaban, sin cruzarlos." },
  { sprite: "arco", nombre: "El Arco del Bien Más Barato", texto: "En sustitutos perfectos se va por el que cuesta menos, en vez del que da más felicidad por sol." },
  { sprite: "cirio", nombre: "El Cirio del Eje Cambiado", texto: "Con las curvas de indiferencia horizontales jura que la utilidad se maximiza en el eje X." },
  { sprite: "danzante", nombre: "El Danzante de Tijeras", texto: "Jefe de Ayacucho: baila con las dos hojas, que es lo único que hace sonar la tijera, y aun así se equivoca al elegir la canasta." },
  { sprite: "mate", nombre: "El Mate a Medio Grabar", texto: "Huancayo: se lanza a resolver sin terminar de grabar qué tipo de preferencia tiene el consumidor." },
  { sprite: "papa", nombre: "La Papa de la Recetita Cambiada", texto: "Le aplica la tangencia a los casos atípicos y el versus a los típicos: siempre la receta del otro." },
  { sprite: "tren", nombre: "El Tren Macho sin Rumbo", texto: "Ve que la TMgS no calza con el ratio de precios y se queda parado sin saber de qué bien comprar más." },
  { sprite: "torre", nombre: "La Torre de las Dos Utilidades", texto: "Jura que dos canastas con distinta utilidad total pueden estar sobre la misma curva de indiferencia." },
  { sprite: "trucha", nombre: "La Trucha del Empate", texto: "Cuando la TMgS empata con el ratio de precios, insiste en que hay una sola canasta óptima." },
  { sprite: "caserita", nombre: "La Caserita de la Calle Real", texto: "Jefa de Huancayo: te arma la canasta a ojo y recién al final revisa si era la que más te convenía." },
  { sprite: "llave", nombre: "La Llave Equivocada", texto: "Marruecos: entra con la recetita del caso típico a un problema atípico. Antes de calcular hay que diagnosticar de qué caso se trata." },
  { sprite: "pesa", nombre: "La Pesa del Zoco", texto: "Compara el PMgL contra el PMgK a secas. Hay que dividir cada producto marginal entre SU precio antes de decidir." },
  { sprite: "alforja", nombre: "La Alforja del Burro", texto: "Al ajustar la canasta carga un solo lado: siempre se sube un factor y se BAJA el otro, para moverse sobre la misma isocuanta." },
  { sprite: "babucha", nombre: "La Babucha al Revés", texto: "Invierte el sentido del ajuste: si la TTS supera a w/r hay que ir hacia el trabajo, y si queda por debajo, hacia el capital." },
  { sprite: "tetera", nombre: "La Tetera que Sirve en el Vaso Equivocado", texto: "Reemplaza en la isocosto cuando el problema pedía la isocuanta. Lo decide el dato: presupuesto o meta de producción." },
  { sprite: "fez", nombre: "El Fez que No Cierra la Cuenta", texto: "Plantea bien la condición pero despeja mal, y el número que entrega no cumple ni la isocosto ni la isocuanta." },
  { sprite: "curtidor", nombre: "El Curtidor de Chouara", texto: "Jefe de Marruecos: mete la piel en la cuba que no era y después no entiende por qué le salió de otro color." },
  { sprite: "aspa", nombre: "El Aspa que No Lee la Señal", texto: "Holanda: no se fija en la palabra SIEMPRE, que es la que avisa que el caso es atípico, ni en si dice «L CON K» o «L O K»." },
  { sprite: "balde", nombre: "El Balde de Aalsmeer", texto: "Arma la función de complementarios sin pasar la producción a la jornada entera, y se olvida de invertir el cociente." },
  { sprite: "zueco", nombre: "El Zueco Desparejado", texto: "Mete la relación de complementariedad al revés en la isocosto y le salen dos jarrones por cada tulipán." },
  { sprite: "esclusa", nombre: "La Esclusa que Despeja de Más", texto: "En la triple igualdad despeja, cuando justamente ahí NO hay que despejar nada: la meta sola ya fija L y K." },
  { sprite: "subasta", nombre: "El Reloj de la Subasta", texto: "Aplica la propiedad del infiel cuando los productos marginales ya venían dados de frente, y termina invirtiéndolos sin motivo." },
  { sprite: "bomba", nombre: "La Bomba que Mira Solo el Precio", texto: "Con sustitutos compra el insumo más barato, sin dividir el producto marginal entre el precio para ver cuál rinde más por sol." },
  { sprite: "molinero", nombre: "El Molinero Mayor de Kinderdijk", texto: "Jefe de Holanda: firma el plan de producción sin mirar si el caso es típico o atípico, así que nunca sabe qué condición le toca." },
  { sprite: "abaco", nombre: "El Ábaco que No Lee Exponentes", texto: "China: mira una Cobb-Douglas y no se da cuenta de que el exponente de cada factor es su participación en la producción y su elasticidad." },
  { sprite: "balanza", nombre: "La Balanza que No Suma", texto: "Para saber el retorno a escala hay que SUMAR los exponentes, y ella se queda mirándolos de a uno." },
  { sprite: "guerrero", nombre: "El Guerrero de la Isocuanta", texto: "No sabe que la isocuanta es la curva de indiferencia del productor, ni leer su pendiente, que es la TTS." },
  { sprite: "molde", nombre: "El Molde del Isocosto", texto: "Confunde el isocosto con la isocuanta y termina reemplazando la condición en la ecuación equivocada." },
  { sprite: "sello", nombre: "El Sello al Revés", texto: "Aplica la condición de optimización invertida: cuando conviene contratar más trabajo, él alquila más máquinas." },
  { sprite: "maestro", nombre: "El Maestro de los Mil Guerreros", texto: "Jefe de China: tiene los tres modelos de problema encima y no sabe cuál le toca ni en qué ecuación reemplazar." },
  { sprite: "koinobori", nombre: "La Carpa de los Dos Plazos", texto: "Japón: ve una función con K y L sueltos y no se da cuenta de que, apenas le fijan el capital, el problema pasa a ser de CORTO plazo." },
  { sprite: "abanico", nombre: "El Abanico del Exponente", texto: "Mira la potencia de L y no sabe qué rendimiento le toca: mayor que 1 crecientes, entre 0 y 1 decrecientes, negativa negativos y justo 1 constantes." },
  { sprite: "daruma", nombre: "El Daruma de un Solo Ojo", texto: "Ve una tablita con un solo comportamiento y jura que la ley de rendimientos no se cumple, cuando solo está mirando una partecita de la curva." },
  { sprite: "linterna", nombre: "La Linterna del Caso Raro", texto: "Cree que el rendimiento marginal CONSTANTE es un caso normal, cuando es justamente el atípico: la potencia de L tiene que ser exactamente 1." },
  { sprite: "robot", nombre: "El Robot que Solo Ve K y L", texto: "Jura que la producción depende solo de las máquinas y los trabajadores, y se olvida de la tecnología, el capital humano, los recursos naturales y la tierra." },
  { sprite: "grabador", nombre: "El Grabador de las Treinta y Seis Vistas", texto: "Jefe de Japón: tiene treinta y seis láminas del mismo monte y sigue creyendo que son montañas distintas." },
  { sprite: "harina", nombre: "El Saco de Harina Confundido", texto: "París: cree que los ingredientes son insumos, cuando en realidad son productos intermedios — se transforman en el proceso." },
  { sprite: "cofre", nombre: "El Cofre que se Cree Capital", texto: "Jura que el capital es el dinero, cuando en teoría del productor el capital son las MÁQUINAS." },
  { sprite: "boina", nombre: "La Boina del Más Capacitado", texto: "Anda buscando al trabajador más calificado, sin aceptar que los insumos son homogéneos: todos rinden igual." },
  { sprite: "croissant", nombre: "El Croissant del Primer Tramo", texto: "Se queda produciendo en el primer tramo, con el horno a medio usar y el producto marginal todavía por encima del medio." },
  { sprite: "gargola", nombre: "La Gárgola del Qmáx", texto: "Desde lo alto jura que siempre hay que producir en el máximo, como si los costos no existieran." },
  { sprite: "chef", nombre: "El Chef del Horno Lleno", texto: "Jefe de París: mete más panaderos de los que caben y no entiende por qué la producción le empieza a bajar." },
  { sprite: "esfinge", nombre: "La Esfinge que Manda a Optimizar", texto: "Egipto: para hallar el dato que falta te manda a optimizar, cuando basta con reemplazar el insumo fijo y despejar el otro." },
  { sprite: "momia", nombre: "La Momia del Insumo que No Se Mueve", texto: "Se olvida de lo que define al corto plazo: que hay al menos un insumo clavado, y que meterlo adentro vuelve la función de una sola variable." },
  { sprite: "papiro", nombre: "El Papiro que Confunde Marginal con Medio", texto: "Mezcla el PMgL, que es la PENDIENTE —cuánto suma el trabajador siguiente—, con el PMeL, que es un REPARTO: Q dividido entre L." },
  { sprite: "ojo", nombre: "El Ojo que No Ve la Diferencia", texto: "Cree que «atípico» quiere decir raro. Atípico es que el PMgL sea CONSTANTE; típico es que suba, baje o se haga negativo." },
  { sprite: "escarabajo", nombre: "El Escarabajo que Empuja al Infinito", texto: "Con perfectamente complementarios y un capital fijo hay un TOPE: pasado el punto de corte, el trabajador que entra aporta cero." },
  { sprite: "camello", nombre: "El Camello del Alquiler que No Se Paga", texto: "Arma el costo total con los jornales nomás. El insumo fijo se paga ENTERO, se use o no se use: por eso se llama fijo." },
  { sprite: "faraon", nombre: "El Faraón de la Pirámide para Ayer", texto: "Jefe de Egipto: quiere la pirámide terminada ya y sigue mandando obreros a la misma rampa, sin fijarse en que las rampas son las que son." },
  { sprite: "sombrero", nombre: "El Sombrero del Costo que No Se Mueve", texto: "México: cree que el costo fijo sube al producir más. No se mueve: es una recta horizontal. Lo que baja es el costo fijo MEDIO." },
  { sprite: "taco", nombre: "El Taco que No Suma las Dos Capas", texto: "Arma el costo total con una sola capa. Son dos y se suman: CT = CF + CV, y la distancia entre las dos curvas es siempre el fijo." },
  { sprite: "pinata", nombre: "La Piñata que No Se Reparte", texto: "No ve que el costo medio es un REPARTO: el total dividido entre las unidades. Y que también sale sumando el fijo medio con el variable medio." },
  { sprite: "chile", nombre: "El Chile del Fijo Medio que No Baja", texto: "Cree que el costo fijo medio se queda quieto. Cae y cae —100, 50, 20, 10— acercándose al eje sin llegar nunca a cero." },
  { sprite: "maraca", nombre: "La Maraca que No Ve el Espejo", texto: "No se da cuenta de que la teoría de costos es la de producción en el espejo: CMg = w/PMgL y CVMe = w/PMeL, inversos los dos." },
  { sprite: "mascara", nombre: "La Máscara que No Sabe Dónde Cruza", texto: "El costo marginal corta al CVMe y al CMe justo en sus MÍNIMOS, y en ese orden. Mientras el marginal va por debajo, tira el promedio para abajo." },
  { sprite: "catrina", nombre: "La Catrina de la Tabla Completa", texto: "Jefe de México: tiene las siete columnas de la tabla y se le mezclan. El control es que el costo medio dé lo mismo por los dos caminos." },
  { sprite: "balon", nombre: "El Balón que Se Saltea la Receta", texto: "Brasil: quiere la función de costos sin pasar por los dos pasos de oro — armar la isocuanta con el K fijo, y recién ahí despejar la L y meterla en la isocosto." },
  { sprite: "tucan", nombre: "El Tucán que No Separa Fijo de Variable", texto: "Lee mal la función. El costo VARIABLE es el término que lleva Q; el FIJO es el que no tiene ninguna. En CT = 2Q + 45 son 2Q y 45." },
  { sprite: "tamborim", nombre: "El Tamborim que Quiere Derivar", texto: "Si la función es lineal, el costo marginal es el número que acompaña a Q y se lee de mirarla. Si no es lineal, el problema te lo tiene que dar." },
  { sprite: "chancleta", nombre: "La Chancleta que Cree que Atípico Es Raro", texto: "Atípico no quiere decir raro: quiere decir costo marginal CONSTANTE, que es lo que pasa cuando el producto marginal también lo es." },
  { sprite: "pluma", nombre: "La Pluma que Dibuja Us de Más", texto: "En el caso atípico no hay forma de U: el CMg y el CVMe son la misma recta horizontal, y el CTMe solo cae acercándose a ella por arriba." },
  { sprite: "capivara", nombre: "La Capivara del Intercepto Engañoso", texto: "Con factores independientes la función sale partida en dos tramos, y el costo fijo NO es el intercepto: es lo que se paga con Q = 0." },
  { sprite: "momo", nombre: "El Rei Momo del Tope Ignorado", texto: "Jefe de Brasil: manda producir cada vez más sin mirar que con perfectamente complementarios la función de costos tiene un tope, el que ponen las máquinas." },
  { sprite: "columna", nombre: "La Columna que Afirma sin Demostrar", texto: "Grecia: dice que el costo variable medio tiene que ver con el producto medio, pero no lo demuestra. Son tres pasos: wL, dividido entre Q, y dar vuelta la fracción." },
  { sprite: "lechuza", nombre: "La Lechuza que Cree lo que Lee", texto: "Se come lo que encuentra sin pedir sustento. Que el PMgL y el CMg van al revés es CIERTO, y se prueba en un renglón: CMg = w/PMgL." },
  { sprite: "anfora", nombre: "El Ánfora del Fijo Medio al Revés", texto: "Jura que el PMeK y el costo fijo medio van en el mismo sentido. Van al revés: CFMe = rK/Q = r/PMeK, así que si el PMeK sube, el CFMe baja." },
  { sprite: "corintio", nombre: "El Casco de la Etapa Equivocada", texto: "Se pierde en las etapas. En la II —del máximo del PMeL hasta PMgL = 0— el PMgL va por debajo del PMeL, o sea que el CMg va por ENCIMA del CVMe." },
  { sprite: "rayo", nombre: "El Rayo de la Relación Directa", texto: "Cree que si la pendiente de la función de producción sube, el costo marginal sube con ella. Es al revés: CMg = w/PMgL, así que cuando el PMgL sube, el CMg baja." },
  { sprite: "olivo", nombre: "El Olivo del Costo Total que Baja", texto: "Dice que al producir más bajan los costos TOTALES. Nunca bajan: el que baja primero y después sube es el MEDIO, porque el fijo se va diluyendo." },
  { sprite: "oraculo", nombre: "El Oráculo que Responde sin Demostrar", texto: "Jefe de Grecia: contesta cualquier comente con una frase ambigua. Acá no alcanza con decirlo: hay que mostrar de dónde sale." },
  { sprite: "paraguas", nombre: "El Paraguas que Ve Costos Fijos en el Largo Plazo", texto: "Inglaterra: se protege de un costo fijo que ya no existe. En el largo plazo K y L son variables: CT = CV y CMe = CVMe." },
  { sprite: "teterauk", nombre: "La Tetera que Cree que el CMg Nunca Sube", texto: "Con retornos crecientes el CMe baja, pero el CMg cae hasta su mínimo y sube antes de cruzar al CMe en su mínimo." },
  { sprite: "cabina", nombre: "La Cabina que Cree que el Costo Total Baja", texto: "En economías a escala el CT nunca cae: crece más lento que la producción. Lo que baja es el costo medio." },
  { sprite: "buzon", nombre: "El Buzón que Confunde Tangencia con Mínimo", texto: "La envolvente solo toca el mínimo de un CMe de corto plazo en el tramo de retornos constantes. En los demás, A no es B." },
  { sprite: "taxinegro", nombre: "El Taxi que Cree que el CMg También Envuelve", texto: "El CMe de largo plazo envuelve a los de corto, y el CT también. El CMg de largo plazo no envuelve a nadie." },
  { sprite: "guardia", nombre: "El Guardia que Mueve Todas las Curvas", texto: "En el corto plazo, si sube r solo se mueven el CF, el CFMe y el CMe. El CMg = w/PMgL se queda quieto." },
  { sprite: "relojtorre", nombre: "El Reloj que Cuenta las Máquinas", texto: "Jefe de Inglaterra: pregunta cuántas máquinas conviene tener. La respuesta es siempre la planta más barata para esa cantidad." },
  { sprite: "hamburguesa", nombre: "La Hamburguesa que No Suma los Exponentes", texto: "Estados Unidos: en una Cobb-Douglas se suman los exponentes. K^0,9·L^0,8 suma 1,7: retornos crecientes, aunque cada exponente sea menor que 1." },
  { sprite: "carrito", nombre: "El Carrito que Arma Mal la Línea de Montaje", texto: "Con complementarios perfectos se hace la triple igualdad: Q = L/2 = K da L = 2Q y K = Q, y recién ahí se mete en la isocosto." },
  { sprite: "beisbol", nombre: "La Pelota que No Lee el Costo Medio", texto: "CMe = 10 es constante, CMe = 10Q sube (retornos decrecientes) y CMe = 10/Q baja (retornos crecientes)." },
  { sprite: "cohete", nombre: "El Cohete que Saca la Raíz al Revés", texto: "Con q = [min(L; 2K)]^(1/2), Q = √L da L = Q². El costo queda 1,5Q² y el CMe sube." },
  { sprite: "dolar", nombre: "El Dólar que Compra de los Dos", texto: "Con sustitutos perfectos se compra SOLO el insumo que da más producto por sol. El otro va en cero." },
  { sprite: "fichador", nombre: "El Fichador que Cree que el Corto Nunca Gana", texto: "El CMg de largo plazo no envuelve a los de corto, y con retornos decrecientes el CMg de corto plazo queda por debajo." },
  { sprite: "aguila", nombre: "El Águila que Arma el Costo de Largo Plazo", texto: "Jefe de Estados Unidos: pide el CT de largo plazo de una línea de impresoras, de un caso típico y de unos sustitutos." },
  { sprite: "aerostato", nombre: "El Aerostato que Cree que Cero Es Nada", texto: "Turquía: beneficio económico cero no es no ganar nada. Es cubrir el costo de oportunidad: con 5000 contra 5000, el contable sigue siendo 5000." },
  { sprite: "alfombra", nombre: "La Alfombra que Quiere Vender Más Cara", texto: "Si el mercado vende a 50 y tú pides 80, con información perfecta nadie te compra. La empresa es precio aceptante." },
  { sprite: "lampara", nombre: "La Lámpara que Se Asusta sin Motivo", texto: "Si cae el ingreso y vendes un bien inferior, la demanda del mercado SUBE, y con ella el precio que recibes." },
  { sprite: "romana", nombre: "La Romana que No Ve el Precio en el Margen", texto: "En competencia perfecta P = IMg = IMe. Se produce donde P = CMg: si P > CMg conviene producir más; si P < CMg, menos." },
  { sprite: "derviche", nombre: "El Derviche que Cree que Maximizar Es Ganar", texto: "Una empresa puede maximizar y aun así perder: si CMe > P ≥ CVMe, el beneficio máximo es negativo, y moverse lo empeora." },
  { sprite: "vaso", nombre: "El Vaso que Se Mueve por el Alquiler", texto: "En el corto plazo, si sube r solo sube el CMe. El CMg no cambia, así que la producción óptima y la oferta se quedan igual." },
  { sprite: "sultan", nombre: "El Sultán que Quiere Poner el Precio", texto: "Jefe de Turquía: pide decidir si seguir abierto o suspender, y desarmar a quien cree que una empresa puede subir o bajar su precio." },
  { sprite: "mula", nombre: "La Mula que No Se Va del Mercado", texto: "Colombia: mezcla las dos reglas de cierre. En el CORTO plazo se aguanta mientras el precio cubra el variable medio; en el LARGO se va apenas el beneficio es negativo." },
  { sprite: "vueltiao", nombre: "El Vueltiao que Espera Ganar de Más", texto: "No se hace a la idea de que en el equilibrio de largo plazo el beneficio económico es CERO. No es que no se gane: es que no se gana más que en la mejor alternativa." },
  { sprite: "arepa", nombre: "La Arepa que Cree que Nadie Entra", texto: "Con el precio en 32 y el costo medio mínimo en 24 hay beneficio positivo, y eso se ve de afuera: entran fincas nuevas hasta que el precio vuelve a 24." },
  { sprite: "acordeon", nombre: "El Acordeón que Cree que Nadie Sale", texto: "La entrada libre va en los dos sentidos. Con el precio en 16 y el costo medio mínimo en 24 se pierde plata, así que salen fincas y el precio sube hasta volver a 24." },
  { sprite: "grano", nombre: "El Grano que Se Cree Dueño del Precio", texto: "Cada finca es precio-aceptante y ve una demanda horizontal. Pero que la de la EMPRESA sea perfectamente elástica no obliga a que la del MERCADO también lo sea." },
  { sprite: "orquidea", nombre: "La Orquídea que Mueve una Curva Sola", texto: "Si suben el salario o el alquiler, en el largo plazo suben el CMe Y el CMg a la vez, porque no queda ningún factor fijo donde esconder el costo." },
  { sprite: "eldorado", nombre: "El Dorado que Cree que el Beneficio Dura", texto: "Jefe de Colombia: está convencido de que el beneficio extraordinario no se acaba nunca, y de que la oferta de largo plazo siempre sale horizontal." },
  { sprite: "rickshaw", nombre: "El Rickshaw que No Despeja la q", texto: "India: la oferta de la empresa sale de P = CMg despejando q. Con CMg = 3q + 10, q = P/3 − 10/3." },
  { sprite: "elefante", nombre: "El Elefante que Se Olvida de la Manada", texto: "La oferta del mercado es la de una empresa por el número de empresas: con q = P − 10 y 30 empresas, Q = 30P − 300." },
  { sprite: "vaca", nombre: "La Vaca que Multiplica Antes de Despejar", texto: "Primero se despeja la q y recién se multiplica: de P = 164 − 20q con 40 personas sale Q = −2P + 328." },
  { sprite: "barrilete", nombre: "El Barrilete que No Resta el Costo", texto: "π = IT − CT. Con CT = 2,5q² + 10q y P = 20, q = 2, IT = 40, CT = 30 y π = 10." },
  { sprite: "samosa", nombre: "La Samosa que Elige la q Menor", texto: "Si P = CMg da dos valores, el óptimo es la q mayor, donde el CMg es creciente: de q = 3 y q = 5, se queda con 5." },
  { sprite: "colador", nombre: "El Colador que Cierra por Perder Poco", texto: "En el corto plazo se compara con el CF: si produciendo pierde 3 y cerrando pierde 30, sigue produciendo." },
  { sprite: "maharaja", nombre: "El Marajá de los Telares", texto: "Jefe de India: pide el problema completo, el equilibrio de largo plazo con CMg = CMe = P y la tablita de costos." },
  { sprite: "alien", nombre: "El Marciano que Cree que Acepta el Precio", texto: "Marte: en competencia perfecta la empresa es precio aceptante; el monopolio es precio decisor, porque su demanda es la del mercado." },
  { sprite: "ovni", nombre: "El Ovni que Quiere Cobrar un Billón", texto: "El monopolio pone el precio, pero no puede pasarse de la máxima disposición a pagar: el intercepto de la demanda." },
  { sprite: "astronauta", nombre: "El Astronauta que No Duplica la Pendiente", texto: "Con la demanda inversa lineal, el IMg tiene el mismo intercepto y el doble de pendiente: de p = −q + 3 sale IMg = −2q + 3." },
  { sprite: "satelite", nombre: "El Satélite que Persigue el Ingreso Máximo", texto: "El monopolio no produce donde el IT es máximo (IMg = 0), sino donde IMg = CMg, un poco antes." },
  { sprite: "meteorito", nombre: "El Meteorito que Espera el Beneficio Cero", texto: "Con barreras de entrada no llegan competidores: el beneficio positivo del corto plazo se mantiene en el largo plazo." },
  { sprite: "robotin", nombre: "El Robotín que Vende en el Tramo Inelástico", texto: "El monopolio no produce en el tramo inelástico: ahí el IMg es negativo, y subiendo el precio gana más vendiendo menos." },
  { sprite: "emperador", nombre: "El Dueño del Oxígeno", texto: "Jefe de Marte: pide la receta completa del monopolio: demanda de mercado, IMg, q óptima, precio y beneficio." },
  { sprite: "anillo", nombre: "El Anillo que Cree que el IMg Es el Precio", texto: "Saturno: en el monopolio la demanda de mercado es la de la empresa, y es igual al precio y al IMe. Pero el IMg queda por debajo." },
  { sprite: "sonda", nombre: "La Sonda que No Ve que Se Produce Menos", texto: "El monopolio produce donde IMg = CMg: menos cantidad y más precio que si se cruzaran la demanda y el CMg." },
  { sprite: "asteroide", nombre: "El Asteroide que No Ve la Pérdida Social", texto: "Las unidades entre lo que produce el monopolio y lo eficiente se pierden para todos: esa es la PES." },
  { sprite: "cristal", nombre: "El Cristal que Confunde los Excedentes", texto: "EC: debajo de la demanda y sobre el precio. EP: sobre el CMg y debajo del precio. Los dos hasta la cantidad transada." },
  { sprite: "gusano", nombre: "El Gusano que Se Asusta con el Costo Fijo", texto: "El costo fijo no mueve el CMg: la cantidad y el precio del monopolio no cambian, solo el beneficio." },
  { sprite: "medusa", nombre: "La Medusa que No Arma su Canasta", texto: "El plan de producción es la canasta óptima: con complementarios, la triple igualdad dice cuántos K y L usar." },
  { sprite: "reysaturno", nombre: "El Rey del Oxígeno de Titán", texto: "Jefe de Saturno: pide leer el gráfico del monopolio, sus áreas y por qué su beneficio dura en el largo plazo." },
  { sprite: "lentes", nombre: "Los Lentes que Buscan un Excedente que No Queda", texto: "Júpiter: con los lentes inteligentes el monopolio ve cuánto pagaría cada uno y le cobra justo eso. No queda excedente del consumidor: todo es del productor." },
  { sprite: "boleto", nombre: "El Boleto que Ve Pérdida donde No Hay", texto: "En el primer grado se vende hasta donde P = CMg, como en competencia perfecta. No hay pérdida de eficiencia social." },
  { sprite: "cajota", nombre: "La Cajota que No Reconoce el Descuento", texto: "Cobrar menos por comprar al por mayor es discriminación de segundo grado. El IMg queda como una escalera." },
  { sprite: "escalera", nombre: "La Escalera que Discrimina sin Diferencias", texto: "Si los dos grupos tienen la misma elasticidad, a los dos se les cobraría lo mismo: no se puede discriminar." },
  { sprite: "dni", nombre: "El DNI que No Sabe Quién Paga Más", texto: "En el tercer grado se separa a los clientes por grupos, y paga más el grupo más INELÁSTICO." },
  { sprite: "lunita", nombre: "La Lunita que Multiplica en vez de Sumar", texto: "En el primer grado el ingreso no es P × q: es toda el área debajo de la demanda hasta la cantidad vendida." },
  { sprite: "jupiterino", nombre: "El Señor de las Lunas", texto: "Jefe de Júpiter: le cobra distinto a cada luna. Pide las condiciones para discriminar, comparar ingresos y elegir la mejor estrategia." },
  { sprite: "botella", nombre: "La Botella que Se Cree Idéntica", texto: "Neptuno: en competencia monopolística los productos son DIFERENCIADOS: parecidos, pero no idénticos. Cada bebida cambia su sabor, color o etiqueta." },
  { sprite: "letrero", nombre: "El Letrero que No Pone su Precio", texto: "Aunque haya muchas tiendas, cada una tiene un pequeño poder por su producto diferenciado: es precio decisora, como un monopolio." },
  { sprite: "cajero", nombre: "El Cajero que Espera Ganar Siempre", texto: "En el corto plazo puede haber beneficio positivo, pero como hay libre entrada, llegan nuevas tiendas y en el largo plazo el beneficio es cero." },
  { sprite: "burbuja", nombre: "La Burbuja que No Ve la Pérdida Social", texto: "Hay PES en el corto y en el largo plazo, porque el precio queda por encima del CMg." },
  { sprite: "calamar", nombre: "El Calamar que Busca la Escala Mínima", texto: "La empresa no produce en su escala mínima eficiente (el mínimo del CMe): produce donde IMg = CMg, antes de llegar a ese punto." },
  { sprite: "tritoncito", nombre: "El Tritoncito que Iguala Precio y Costo Marginal", texto: "En el largo plazo, P = CMe > CMg. Solo en competencia perfecta P = CMe = CMg." },
  { sprite: "neptunio", nombre: "El Administrador de la Estación", texto: "Jefe de Neptuno: pide diferenciar las tres estructuras de mercado y leer el equilibrio de largo plazo." },
  { sprite: "nubeacida", nombre: "La Nube que Cree que Se Produce de Menos", texto: "Venus: una externalidad NEGATIVA que no se corrige, en la producción o en el consumo, hace producir MÁS de lo socialmente deseable." },
  { sprite: "chimenea", nombre: "La Chimenea que Pide un Subsidio", texto: "Una externalidad negativa se corrige con un IMPUESTO pigouviano, no con un subsidio. Y si la genera el productor, se le cobra a él." },
  { sprite: "cigarro", nombre: "El Cigarro que No Ve al Tercero", texto: "Una externalidad es un costo o beneficio que afecta a un tercero que no participa en la compra y venta." },
  { sprite: "fuegos", nombre: "Los Fuegos que No Saben que Son Públicos", texto: "Un bien público es no excluyente (no se puede cobrar) y no rival (dos personas lo usan a la vez sin estorbarse), como ver fuegos artificiales." },
  { sprite: "farola", nombre: "La Farola que Nadie Quiere Prender", texto: "Por los polizontes (free riders), ninguna empresa privada alumbra las calles: nadie le pagaría. Por eso lo provee el Estado." },
  { sprite: "mango", nombre: "El Mango que No Sabe Negociar", texto: "Coase funciona si las partes son pocas, los derechos de propiedad están claros y los costos de negociar son bajos." },
  { sprite: "pigou", nombre: "El Gobernador de los Impuestos Verdes", texto: "Jefe de Venus: pide decidir entre la solución privada (Coase) y la pública (impuestos, subsidios y regulaciones)." },
];

export function galeriaPersonajes(contenedor) {
  contenedor.innerHTML = "";
  FICHAS.forEach((f, i) => {
    const t = document.createElement("figure");
    t.className = "ficha";
    t.style.animationDelay = `${i * 90}ms`;
    t.appendChild(miniatura(f.sprite, 3));
    t.insertAdjacentHTML("beforeend",
      `<figcaption><b>${f.nombre}</b><span>${f.texto}</span></figcaption>`);
    contenedor.appendChild(t);
  });
}
