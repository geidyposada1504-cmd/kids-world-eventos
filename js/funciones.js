/* ==========================================================
   Fiesta Mágica - Funciones JavaScript
   ========================================================== */
document.addEventListener("DOMContentLoaded", function () {

  // ---------- Año actual en el pie de página ----------
  const anio = document.getElementById("anioActual");
  if (anio) anio.textContent = new Date().getFullYear();

  // ---------- Barra de navegación y botón "volver arriba" al hacer scroll ----------
  const navbar = document.querySelector(".navbar-eventos");
  const btnArriba = document.getElementById("btnArriba");
  window.addEventListener("scroll", function () {
    const bajo = window.scrollY > 300;
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 50);
    if (btnArriba) btnArriba.style.display = bajo ? "block" : "none";
  });
  if (btnArriba) btnArriba.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // ---------- Animación de aparición al hacer scroll ----------
  const animados = document.querySelectorAll(".aparecer");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.15 });
    animados.forEach((el) => obs.observe(el));
  } else {
    animados.forEach((el) => el.classList.add("visible"));
  }

  // ---------- Contadores animados (página de inicio) ----------
  document.querySelectorAll(".contador").forEach(function (c) {
    const meta = parseInt(c.dataset.meta, 10);
    let actual = 0;
    const paso = Math.max(1, Math.ceil(meta / 60));
    const t = setInterval(function () {
      actual += paso;
      if (actual >= meta) { actual = meta; clearInterval(t); }
      c.textContent = actual;
    }, 25);
  });

  // ---------- Mostrar / ocultar contraseña ----------
  document.querySelectorAll(".btn-ver-clave").forEach(function (b) {
    b.addEventListener("click", function () {
      const campo = document.getElementById(b.dataset.target);
      const oculto = campo.type === "password";
      campo.type = oculto ? "text" : "password";
      b.innerHTML = oculto ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
    });
  });

  // ---------- Inicio de sesión (modal) ----------
  // Usuario de prueba: admin / 1234
  // También permite ingresar con usuarios creados en registro.html (guardados en el navegador)
  const formLogin = document.getElementById("formLogin");
  if (formLogin) {
    formLogin.addEventListener("submit", function (e) {
      e.preventDefault();
      const error = document.getElementById("loginError");
      error.classList.add("d-none");
      if (!formLogin.checkValidity()) { formLogin.classList.add("was-validated"); return; }

      const usuario = document.getElementById("loginUsuario").value.trim();
      const clave = document.getElementById("loginClave").value;
      const registrados = leerUsuarios();
      const valido = (usuario === "admin" && clave === "1234") ||
                     registrados.some((u) => u.usuario === usuario && u.clave === clave);

      if (!valido) {
        error.textContent = "Usuario o contraseña incorrectos.";
        error.classList.remove("d-none");
        return;
      }
      document.getElementById("nombreSesion").textContent = usuario;
      bootstrap.Modal.getOrCreateInstance(document.getElementById("modalLogin")).hide();
      formLogin.reset();
      formLogin.classList.remove("was-validated");
      bootstrap.Modal.getOrCreateInstance(document.getElementById("modalListado")).show();
    });
  }

  // ---------- Cerrar sesión ----------
  const btnCerrar = document.getElementById("btnCerrarSesion");
  if (btnCerrar) btnCerrar.addEventListener("click", function () {
    bootstrap.Modal.getOrCreateInstance(document.getElementById("modalListado")).hide();
  });

  // ---------- Buscador de la tabla de aprendices ----------
  const buscar = document.getElementById("buscarTabla");
  if (buscar) buscar.addEventListener("input", function () {
    const texto = buscar.value.toLowerCase();
    document.querySelectorAll("#tablaAprendices tbody tr").forEach(function (fila) {
      fila.style.display = fila.textContent.toLowerCase().includes(texto) ? "" : "none";
    });
  });

  // ---------- Formulario de contacto ----------
  const formContacto = document.getElementById("formContacto");
  if (formContacto) {
    formContacto.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!formContacto.checkValidity()) { formContacto.classList.add("was-validated"); return; }
      const nombre = document.getElementById("cNombre").value.trim();
      const ok = document.getElementById("contactoOk");
      ok.innerHTML = '<i class="bi bi-check-circle"></i> ¡Gracias, ' + escaparHTML(nombre) + '! Recibimos tu mensaje y te contactaremos pronto.';
      ok.classList.remove("d-none");
      formContacto.reset();
      formContacto.classList.remove("was-validated");
    });
  }

  // ---------- Formulario de registro ----------
  const formRegistro = document.getElementById("formRegistro");
  if (formRegistro) {
    const clave = document.getElementById("rClave");
    const clave2 = document.getElementById("rClave2");

    function validarCoincidencia() {
      clave2.setCustomValidity(clave2.value !== clave.value || clave2.value === "" ? "No coinciden" : "");
    }
    clave.addEventListener("input", function () { validarCoincidencia(); medirClave(clave.value); });
    clave2.addEventListener("input", validarCoincidencia);

    formRegistro.addEventListener("submit", function (e) {
      e.preventDefault();
      validarCoincidencia();
      if (!formRegistro.checkValidity()) { formRegistro.classList.add("was-validated"); return; }

      const nuevo = {
        nombre: document.getElementById("rNombre").value.trim(),
        documento: document.getElementById("rDocumento").value.trim(),
        correo: document.getElementById("rCorreo").value.trim(),
        usuario: document.getElementById("rUsuario").value.trim(),
        clave: clave.value
      };
      const lista = leerUsuarios();
      if (lista.some((u) => u.usuario === nuevo.usuario) || nuevo.usuario === "admin") {
        alertaRegistro("warning", "El usuario <strong>" + escaparHTML(nuevo.usuario) + "</strong> ya existe. Elige otro.");
        return;
      }
      lista.push(nuevo);
      guardarUsuarios(lista);
      alertaRegistro("success", '<i class="bi bi-check-circle"></i> ¡Registro exitoso, ' + escaparHTML(nuevo.nombre) + '! Ya puedes iniciar sesión con tu usuario.');
      formRegistro.reset();
      formRegistro.classList.remove("was-validated");
      medirClave("");
    });
    formRegistro.addEventListener("reset", function () { formRegistro.classList.remove("was-validated"); medirClave(""); });
  }

  function alertaRegistro(tipo, html) {
    const a = document.getElementById("registroOk");
    a.className = "alert alert-" + tipo + " mt-3";
    a.innerHTML = html;
  }

  // ---------- Medidor de seguridad de contraseña ----------
  function medirClave(v) {
    const barra = document.getElementById("barraClave");
    const texto = document.getElementById("textoClave");
    if (!barra) return;
    let p = 0;
    if (v.length >= 6) p++;
    if (/[A-Z]/.test(v)) p++;
    if (/[0-9]/.test(v)) p++;
    if (/[^A-Za-z0-9]/.test(v)) p++;
    const niveles = [["0%", "", "Seguridad de la contraseña"], ["25%", "bg-danger", "Débil"],
                     ["50%", "bg-warning", "Regular"], ["75%", "bg-info", "Buena"], ["100%", "bg-success", "Muy segura"]];
    const n = niveles[v ? Math.max(p, 1) : 0];
    barra.style.width = n[0];
    barra.className = "progress-bar " + n[1];
    texto.textContent = n[2];
  }

  // ---------- Filtro de servicios (productos.html) ----------
  document.querySelectorAll(".btn-filtro").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".btn-filtro").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      const f = b.dataset.filtro;
      document.querySelectorAll(".item-servicio").forEach(function (item) {
        item.style.display = (f === "todos" || item.dataset.categoria === f) ? "" : "none";
      });
    });
  });

  // ---------- Galería en modal ----------
  const modalGaleria = document.getElementById("modalGaleria");
  if (modalGaleria) modalGaleria.addEventListener("show.bs.modal", function (e) {
    const origen = e.relatedTarget;
    document.getElementById("imgGaleria").src = origen.dataset.img;
    document.getElementById("imgGaleria").alt = origen.dataset.titulo;
    document.getElementById("tituloGaleria").textContent = origen.dataset.titulo;
  });

  // ---------- Utilidades ----------
  function leerUsuarios() {
    try { return JSON.parse(localStorage.getItem("usuariosFiesta")) || []; } catch (e) { return []; }
  }
  function guardarUsuarios(lista) {
    try { localStorage.setItem("usuariosFiesta", JSON.stringify(lista)); } catch (e) { /* sin almacenamiento */ }
  }
  function escaparHTML(t) {
    const d = document.createElement("div"); d.textContent = t; return d.innerHTML;
  }
});
