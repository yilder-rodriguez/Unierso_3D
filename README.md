<div align="center">

# ✦ Universo 3D ✦

### *"Así sería mi universo sin ti… pero contigo, mi universo vuelve a nacer."*

Un sistema solar en 3D para explorar, una Tierra que estalla y un Big Bang que escribe
**el nombre de la persona que más quieres** con estrellas.

<br />

[![Ver en vivo](https://img.shields.io/badge/✦_Ver_en_vivo-ff6fb5?style=for-the-badge)](https://yilder-rodriguez.github.io/Unierso_3D/)
[![Crear el tuyo](https://img.shields.io/badge/♥_Crear_el_tuyo-8f7bff?style=for-the-badge)](https://yilder-rodriguez.github.io/Unierso_3D/crear.html)

![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![GLSL](https://img.shields.io/badge/GLSL-5586A4?style=flat-square&logo=opengl&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

<br />

<img src="docs/capturas/galaxia.jpg" alt="Galaxia con el nombre escrito en estrellas" width="90%" />

</div>

---

## 🎬 La historia

| | Escena | Qué pasa |
|:-:|---|---|
| 🎧 | **Intro** | "Un universo para *[nombre]*". Pide ponerse audífonos. |
| ☀️ | **Sistema solar** | El Sol con plasma en movimiento y 8 planetas. Al tocar uno, la cámara vuela hasta él y aparece un dato real y un mensaje. |
| 🌍 | **La Tierra** | *"Este es mi mundo…"* Suena un latido y luego *"Pero así sería mi universo sin ti…"* |
| 💥 | **Explosión** | La Tierra se parte en pedazos incandescentes, sale una onda expansiva y la pantalla tiembla. |
| 🌑 | **El vacío** | Todo pierde el color: *"Sin luz. Sin color. Sin sentido."* Después el universo colapsa. |
| ✨ | **Big Bang** | Un punto de luz late 3 veces y explota en 120.000 partículas. |
| 💖 | **Renacer** | Se forma una galaxia espiral y **su nombre se escribe con estrellas**. |

<div align="center">
<img src="docs/capturas/sistema-solar.jpg" width="49%" />
<img src="docs/capturas/tierra.jpg" width="49%" />
<img src="docs/capturas/big-bang.jpg" width="49%" />
<img src="docs/capturas/galaxia.jpg" width="49%" />
</div>

---

## 💌 Crear un universo para alguien

1. Entra a **[crear.html](https://yilder-rodriguez.github.io/Unierso_3D/crear.html)**.
2. Escribe su nombre, tu mensaje y tu nombre.
3. Toca **"Enviar por WhatsApp"** ✦

Si prefieres, también puedes armar el link a mano:

```
https://yilder-rodriguez.github.io/Unierso_3D/?para=Valentina&msg=eres%20mi%20universo%20entero&de=Yilder
```

| Parámetro | Qué es |
|---|---|
| `para` | Nombre de la persona (sale en la intro y escrito en estrellas) |
| `msg` | Mensaje final |
| `de` | Tu nombre (opcional) |

<div align="center"><img src="docs/capturas/crear.jpg" width="280" /></div>

---

## 🧩 Tecnologías

| Lenguaje | Archivo | Para qué |
|---|---|---|
| **GLSL** | `frontend/js/shaders.js` | Shaders en la GPU: plasma del Sol, superficie de los planetas, nubes, luces de ciudades, anillos, ondas expansivas, Big Bang y post-proceso |
| **JavaScript** | `frontend/js/*.js` | Three.js, la historia, la cámara (GSAP), el audio (Web Audio API) y la interfaz |
| **HTML5 / CSS3** | `frontend/` | Interfaz con efecto vidrio, animaciones y diseño responsive (celular y PC) |
| **Python** | `scripts/generar_sonidos.py` | Crea **todos los sonidos** con síntesis matemática y los exporta a `.mp3` |
| **Python + FastAPI** | `backend/main.py` | API para links cortos personalizados (opcional) |
| **SQL** | `backend/schema.sql` | Base de datos SQLite de dedicatorias |
| **JSON** | `frontend/data/planetas.json` | Datos y mensajes de cada planeta |
| **Bash / Docker / YAML** | `scripts/`, `Dockerfile`, `.github/` | Correr en local, publicar con Docker y desplegar con GitHub Actions |

> 🎵 Todos los sonidos (música, latido, explosión, Big Bang) están **generados con código**, así que no tienen derechos de autor.

---

## 🚀 Correrlo en tu PC

```bash
git clone https://github.com/yilder-rodriguez/Unierso_3D.git
cd Unierso_3D
bash scripts/iniciar.sh
```

Después abre **http://localhost:8000**. Si solo quieres ver la página, abre `frontend/index.html` con la extensión **Live Server** de VS Code.

---

## ✏️ Personalizar

- **Mensajes de cada planeta:** en `frontend/data/planetas.json`, campo `"mensaje"`.
- **Frases de la historia:** en `frontend/js/main.js`, busca las líneas con `decir(`.
- **Colores de la galaxia:** en `frontend/js/bigbang.js` están `cDentro`, `cMedio` y `cFuera`.
- **Sonidos:** edita `scripts/generar_sonidos.py` y vuelve a correrlo, o reemplaza cualquier `.mp3` de `frontend/audio/`.

---

## 🌐 Publicación

- **GitHub Pages** (automático): cada `push` a `main` vuelve a publicar la carpeta `frontend/` con GitHub Actions.
- **Railway** (opcional, con backend y links cortos): el `Dockerfile` ya está listo. Agrega un volumen en `/app/datos` para que la base de datos no se borre con cada deploy.

---

<div align="center">

Hecho con 💖 y mucho código por **Yilder Rodriguez** · CodeFusion YD

*Si te gustó, regálale una ⭐ al repo.*

</div>
