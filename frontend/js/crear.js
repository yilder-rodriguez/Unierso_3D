/* =====================================================================
   UNIVERSO 3D — crear.js
   Formulario para crear un link personalizado.
   Con backend: guarda en la base de datos y da un link corto (?d=abc123).
   Sin backend (Live Server): arma el link con parámetros en la URL.
   ===================================================================== */
const $ = (s) => document.querySelector(s);
const form = $("#formulario");

// contadores de caracteres
for (const [campo, contador, max] of [["#para", "#cPara", 40], ["#mensaje", "#cMensaje", 120], ["#de", "#cDe", 40]]) {
  const el = $(campo);
  const actualizar = () => ($(contador).textContent = `${el.value.length}/${max}`);
  el.addEventListener("input", actualizar);
  actualizar();
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const datos = Object.fromEntries(new FormData(form));
  const boton = form.querySelector("button");
  boton.disabled = true;
  boton.textContent = "Creando…";

  let url;
  try {
    const r = await fetch("/api/dedicatorias", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });
    if (!r.ok) throw new Error(await r.text());
    url = (await r.json()).url;
  } catch {
    // sin backend: link con parámetros
    const base = new URL("index.html", location.href);
    base.searchParams.set("para", datos.para);
    base.searchParams.set("msg", datos.mensaje);
    if (datos.de) base.searchParams.set("de", datos.de);
    url = base.href;
  }

  $("#link").href = url;
  $("#link").textContent = url;
  $("#whatsapp").href = `https://wa.me/?text=${encodeURIComponent(`Te hice algo ✦ ábrelo con audífonos: ${url}`)}`;
  $("#resultado").hidden = false;
  boton.disabled = false;
  boton.textContent = "Crear otro link ✦";
});

$("#copiar").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("#link").href);
  $("#copiar").textContent = "¡Copiado! ✓";
  setTimeout(() => ($("#copiar").textContent = "Copiar"), 1800);
});
