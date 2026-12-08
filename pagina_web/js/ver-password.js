/*
  ver-password.js - Botón "ojo" para mostrar u ocultar contraseñas
  -----------------------------------------------------------------
  Se incluye en cualquier página con campos <input type="password">.
  No hay que cambiar el HTML: el script envuelve cada campo y le agrega
  un botón a la derecha. Los id de los campos no cambian, así que los
  demás scripts (login.js, registro.js...) siguen funcionando igual.
*/
(function () {
  const OJO_ABIERTO =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const OJO_CERRADO =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1"/>' +
    '<path d="M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';

  // Estilos propios para no depender de la hoja de cada página.
  const estilo = document.createElement("style");
  estilo.textContent =
    ".vp-envoltura{position:relative;display:block;width:100%}" +
    ".vp-envoltura>input{padding-right:46px!important}" +
    ".vp-boton{position:absolute;top:50%;right:6px;transform:translateY(-50%);" +
    "display:flex;align-items:center;justify-content:center;width:34px;height:34px;" +
    "padding:0;border:0;border-radius:8px;background:transparent;color:#6B7A66;cursor:pointer}" +
    ".vp-boton:hover{color:#2F5D27;background:rgba(47,93,39,.08)}" +
    ".vp-boton:focus-visible{outline:2px solid #4C9A2A;outline-offset:1px}";
  document.head.appendChild(estilo);

  document.querySelectorAll('input[type="password"]').forEach((campo) => {
    const envoltura = document.createElement("span");
    envoltura.className = "vp-envoltura";
    campo.parentNode.insertBefore(envoltura, campo);
    envoltura.appendChild(campo);

    const boton = document.createElement("button");
    boton.type = "button"; // que no envíe el formulario
    boton.className = "vp-boton";
    envoltura.appendChild(boton);

    function pintar(visible) {
      boton.innerHTML = visible ? OJO_CERRADO : OJO_ABIERTO;
      const texto = visible ? "Ocultar contraseña" : "Mostrar contraseña";
      boton.setAttribute("aria-label", texto);
      boton.title = texto;
      boton.setAttribute("aria-pressed", visible ? "true" : "false");
    }
    pintar(false);

    boton.addEventListener("click", () => {
      const visible = campo.type === "password";
      campo.type = visible ? "text" : "password";
      pintar(visible);
      campo.focus();
    });

    // Al enviar el formulario se vuelve a ocultar (el navegador no la guarda como texto).
    if (campo.form) {
      campo.form.addEventListener("submit", () => {
        campo.type = "password";
        pintar(false);
      });
    }
  });
})();
