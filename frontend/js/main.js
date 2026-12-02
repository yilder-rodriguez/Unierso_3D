/* =====================================================================
   UNIVERSO 3D — main.js
   Director de la historia:
   INTRO → SISTEMA SOLAR (explorar) → TIERRA → 💥 EXPLOSIÓN
   → VACÍO → COLAPSO → ✨ BIG BANG → GALAXIA CON SU NOMBRE
   ===================================================================== */
import * as THREE from "three";
import { gsap } from "gsap";
import { crearMotor, detectarCalidad } from "./motor.js";
import { crearSistemaSolar } from "./sistemaSolar.js";
import { crearExplosion } from "./explosion.js";
import { crearBigBang } from "./bigbang.js";
import { crearAudio } from "./audio.js";
import {
  $, esperar, decir, destello, mostrar, crearEtiquetas,
  mostrarPanel, ocultarPanel, crearMenu, marcarMenu, avisar,
} from "./ui.js";

/* ---------- 1. Dedicatoria (link personalizado o parámetros de la URL) ---------- */
async function obtenerDedicatoria() {
  const q = new URLSearchParams(location.search);
  const base = {
    para: q.get("para") || "ti",
    de: q.get("de") || "",
    mensaje: q.get("msg") || "eres mi universo entero",
  };
  const id = q.get("d");
  if (id) {
    try {
      const r = await fetch(`/api/dedicatorias/${encodeURIComponent(id)}`);
      if (r.ok) Object.assign(base, await r.json());
    } catch { /* sin backend: usamos lo de la URL */ }
  }
  for (const k of ["para", "de", "mensaje"]) base[k] = String(base[k]).trim().slice(0, 120);
  return base;
}

/* ---------- 2. Arranque ---------- */
const calidad = detectarCalidad();
const audio = crearAudio();
let motor, sistema, explosion, bigbang, etiquetas, dedicatoria;
let modo = "intro";          // intro | explorar | historia | final

async function iniciar() {
  const barra = $("#barraCarga");
  const textoCarga = $("#textoCarga");
  const progreso = (v) => {
    barra.style.transform = `scaleX(${v})`;
    textoCarga.textContent = `${Math.round(v * 100)}%`;
  };

  try {
    dedicatoria = await obtenerDedicatoria();
    $("#introPara").textContent = dedicatoria.para;
    document.title = `Un universo para ${dedicatoria.para} ✦`;
    progreso(0.1);

    const datos = await (await fetch("data/planetas.json")).json();
    progreso(0.2);

    motor = crearMotor($("#lienzo"), calidad);
    sistema = crearSistemaSolar(motor, datos, calidad);
    explosion = crearExplosion(motor, calidad);
    bigbang = crearBigBang(motor, calidad);
    progreso(0.35);

    // compila los shaders ahora para que no se congele después
    motor.renderer.compile(motor.scene, motor.camera);
    progreso(0.45);

    await audio.cargar((v) => progreso(0.45 + v * 0.55));
    progreso(1);

    prepararInteraccion(datos);
    await esperar(400);
    $("#intro").classList.add("listo");
  } catch (err) {
    console.error(err);
    textoCarga.textContent = "Error al cargar. Abre la página con un servidor (Live Server o uvicorn).";
  }
}

/* ---------- 3. Interacción: tocar planetas, menú, botones ---------- */
function prepararInteraccion(datos) {
  const nombres = ["Sol", ...datos.planetas.map((p) => p.nombre)];
  const radios = { Sol: datos.sol.radio };
  datos.planetas.forEach((p) => (radios[p.nombre] = p.radio));

  etiquetas = crearEtiquetas(
    nombres.map((n) => ({ nombre: n, obtenerPos: () => sistema.posicionDe(n), radio: radios[n] })),
    motor.camera,
    visitar
  );
  motor.alActualizar(() => etiquetas.actualizar());
  crearMenu(nombres, visitar);

  // tocar un planeta en 3D (sin confundirlo con arrastrar la cámara)
  const ray = new THREE.Raycaster();
  const puntero = new THREE.Vector2();
  let inicio = null;
  const canvas = $("#lienzo");
  canvas.addEventListener("pointerdown", (e) => (inicio = { x: e.clientX, y: e.clientY }));
  canvas.addEventListener("pointerup", (e) => {
    if (modo !== "explorar" || !inicio) return;
    if (Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) > 6) return;
    puntero.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(puntero, motor.camera);
    const hit = ray.intersectObjects(sistema.clicables, false)[0];
    if (hit) visitar(hit.object.userData.nombre);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (modo !== "explorar") return;
    puntero.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(puntero, motor.camera);
    canvas.style.cursor = ray.intersectObjects(sistema.clicables, false).length ? "pointer" : "grab";
  });

  $("#btnEntrar").addEventListener("click", entrar, { once: true });
  $("#btnHistoria").addEventListener("click", historia);
  $("#btnVista").addEventListener("click", vistaGeneral);
  $("#btnSonido").addEventListener("click", () => {
    const s = audio.alternarSilencio();
    $("#btnSonido").textContent = s ? "🔇" : "🔊";
  });
  $("#btnRepetir").addEventListener("click", () => location.reload());
  $("#btnCompartir").addEventListener("click", compartir);
}

/* ---------- 4. Entrar al universo ---------- */
async function entrar() {
  await audio.desbloquear();
  audio.efecto("clic", 0.6);
  audio.musica("musica", 4, 0.65);
  $("#intro").classList.add("saliendo");
  setTimeout(() => $("#intro").remove(), 1400);

  audio.efecto("whoosh", 0.8, 0.8);
  await motor.moverA(new THREE.Vector3(0, 38, 78), new THREE.Vector3(0, 0, 0), 5, "power3.inOut");

  modo = "explorar";
  motor.controls.autoRotate = true;
  motor.controls.autoRotateSpeed = 0.25;
  mostrar("#hud");
  mostrar("#etiquetas");
  avisar(calidad.movil ? "Toca un planeta ✦" : "Haz clic en un planeta ✦");
  await esperar(5000);
  if (modo === "explorar") $("#btnHistoria").classList.add("pulsa");
}

/* ---------- 5. Visitar un planeta ---------- */
async function visitar(nombre) {
  if (modo !== "explorar") return;
  audio.efecto("whoosh", 0.55);
  motor.controls.autoRotate = false;
  marcarMenu(nombre);
  ocultarPanel();
  gsap.to(sistema.estado, { velocidad: 0.15, duration: 1.5 });

  const radio = nombre === "Sol" ? 4.2 : sistema.planetas.find((p) => p.datos.nombre === nombre).datos.radio;
  await motor.volarA(() => sistema.posicionDe(nombre), { distancia: radio * 4.2 + 2, duracion: 2.4 });

  const datos = nombre === "Sol" ? sistema.sol.userData : sistema.planetas.find((p) => p.datos.nombre === nombre).datos;
  mostrarPanel(datos, {
    esTierra: nombre === "Tierra",
    alVolver: vistaGeneral,
    alContinuar: historia,
  });
}

async function vistaGeneral() {
  if (modo !== "explorar") return;
  ocultarPanel();
  marcarMenu("");
  audio.efecto("whoosh", 0.5, 0.9);
  gsap.to(sistema.estado, { velocidad: 1, duration: 2 });
  await motor.moverA(new THREE.Vector3(0, 38, 78), new THREE.Vector3(0, 0, 0), 2.6);
  motor.controls.autoRotate = true;
}

/* =====================================================================
   6. LA HISTORIA
   ===================================================================== */
async function historia() {
  if (modo === "historia" || modo === "final") return;
  modo = "historia";
  ocultarPanel();
  mostrar("#hud", false);
  mostrar("#etiquetas", false);
  motor.controls.autoRotate = false;
  gsap.to(sistema.estado, { velocidad: 0.12, opOrbitas: 0.05, duration: 2 });

  /* --- acto 1: mi mundo --- */
  // nos acercamos desde afuera de la órbita, viendo el día y la noche (con luces de ciudades)
  const lado = sistema.posicionDe("Tierra").clone().normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 1.25);
  audio.efecto("whoosh", 0.8);
  await motor.volarA(() => sistema.posicionDe("Tierra"), { distancia: 5.5, altura: 0.25, duracion: 3, direccion: lado });
  motor.bloquear(true);
  await decir("Este es mi mundo…", { duracion: 1600 });

  audio.efecto("latido", 0.9);
  motor.temblar(0.05);
  await esperar(900);
  audio.efecto("latido", 1);
  motor.temblar(0.08);
  await decir("Pero así sería mi universo sin ti…", { duracion: 1400, clase: "tension" });

  /* --- acto 2: 💥 explosión --- */
  const centro = sistema.posicionDe("Tierra").clone();
  motor.dejarDeSeguir();
  audio.efecto("boom", 1);
  destello("rgba(255, 210, 160, .7)", 1100);
  motor.temblar(1.4);
  sistema.ocultarPlaneta("Tierra");
  explosion.detonar(centro, 1);
  gsap.to(motor.bloom, { strength: 1.5, duration: 0.15, yoyo: true, repeat: 1 });

  // la cámara retrocede empujada por la onda
  const atras = centro.clone().add(lado.clone().setY(0).normalize().multiplyScalar(24)).add(new THREE.Vector3(0, 7, 0));
  motor.moverA(atras, centro, 4, "expo.out");
  await esperar(3500);

  /* --- acto 3: el vacío --- */
  sistema.apagar(5);
  gsap.to(motor.post.uSat, { value: 0, duration: 5 });
  audio.detenerMusica(4);
  audio.filtrar(350, 4);
  audio.musica("vacio", 4, 0.7);
  await decir("Sin luz.", { duracion: 900, clase: "gris" });
  await decir("Sin color.", { duracion: 900, clase: "gris" });
  await decir("Sin sentido.", { duracion: 1200, clase: "gris" });

  /* --- acto 4: todo colapsa --- */
  explosion.desvanecer(4);
  await motor.moverA(new THREE.Vector3(0, 25, 70), new THREE.Vector3(0, 0, 0), 3.5);
  motor.bloquear(true);
  audio.detenerMusica(5);
  await sistema.colapsar(4.5);
  await esperar(1800);

  /* --- acto 5: la singularidad late --- */
  motor.camera.position.set(0, 0.5, 10);
  motor.controls.target.set(0, 0, 0);
  audio.filtrar(20000, 0.1);
  bigbang.mostrarSingularidad();
  await esperar(2200);
  for (let i = 0; i < 3; i++) {
    bigbang.latir(1 + i * 0.4);
    audio.efecto("latido", 0.7 + i * 0.15, 1 + i * 0.06);
    motor.temblar(0.03 + i * 0.03);
    await esperar(1150 - i * 200);
  }
  await esperar(500);

  /* --- acto 6: ✨ BIG BANG --- */
  audio.efecto("bigbang", 1);
  destello("#ffffff", 2600);
  motor.temblar(1.0);
  gsap.set(motor.post.uSat, { value: 1 });
  bigbang.detonar();
  sistema.renacerEstrellas(8);
  setTimeout(() => audio.musica("renacer", 4, 0.75), 1800);

  const final = new THREE.Vector3(0, 17, 40);
  motor.moverA(final, new THREE.Vector3(0, 0, 0), 9, "power2.inOut");
  await esperar(3500);
  await decir("Pero contigo…", { duracion: 1400, clase: "luz" });
  await decir("mi universo vuelve a nacer.", { duracion: 1800, clase: "luz" });

  /* --- acto 7: su nombre en las estrellas --- */
  bigbang.formarNombre(dedicatoria.para, final, 5);
  await esperar(4500);

  modo = "final";
  $("#finalPara").textContent = dedicatoria.para;
  $("#finalMensaje").textContent = dedicatoria.mensaje;
  $("#finalDe").textContent = dedicatoria.de ? `— ${dedicatoria.de}` : "";
  mostrar("#final");
  motor.bloquear(false);
  motor.controls.autoRotate = true;
  motor.controls.autoRotateSpeed = 0.35;
}

/* ---------- 7. Compartir ---------- */
async function compartir() {
  const datos = { title: document.title, text: "Mira el universo que hice para ti ✦", url: location.href };
  try {
    if (navigator.share) await navigator.share(datos);
    else {
      await navigator.clipboard.writeText(location.href);
      avisar("Link copiado ✓");
    }
  } catch { /* cancelado */ }
}

iniciar();
