/* ==========================================================================
   Amanda Machado | Psicóloga — comportamento
   Sem dependências. Carrega com `defer`.
   ========================================================================== */

(function () {
  "use strict";

  // ---------- Configuração (edite aqui) ----------
  // Número com DDI + DDD, somente dígitos. Ex.: 5562999998888
  var WA_NUMBER = "5562999999999";
  var WA_MESSAGE = "Olá, Amanda! Vi seu site e gostaria de saber mais sobre a psicoterapia e como agendar uma conversa.";
  // Endereço usado no mapa (somente quando o visitante clicar em "Carregar mapa").
  var MAP_QUERY = "Setor Bueno, Goiânia - GO";

  var root = document.documentElement;
  root.classList.add("js");

  // ---------- Links de WhatsApp com mensagem pré-preenchida ----------
  var waLink = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(WA_MESSAGE);
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.setAttribute("href", waLink);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
    // Registra a origem do clique (útil para medir qual botão converte mais)
    el.addEventListener("click", function () {
      if (window.dataLayer && typeof window.dataLayer.push === "function") {
        window.dataLayer.push({ event: "whatsapp_click", origem: el.getAttribute("data-wa") });
      }
    });
  });

  // ---------- Menu mobile ----------
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("is-open", open);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Fecha ao clicar em um link de navegação interna
    menu.querySelectorAll("a[href^='#']").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });

    // Fecha com a tecla Esc
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  // ---------- Animação de entrada ao rolar ----------
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    // Navegadores antigos: mostra tudo de imediato
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // ---------- Mapa sob demanda (evita cookies de terceiros antes do clique) ----------
  var mapButton = document.querySelector("[data-load-map]");
  if (mapButton) {
    mapButton.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.title = "Mapa: " + MAP_QUERY;
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.src = "https://www.google.com/maps?q=" + encodeURIComponent(MAP_QUERY) + "&output=embed";
      mapButton.parentNode.insertBefore(iframe, mapButton);
      mapButton.remove();
    });
  }

  // ---------- Aviso de cookies (LGPD) ----------
  var banner = document.querySelector(".cookie-banner");
  var acceptBtn = document.querySelector("[data-cookie-accept]");
  var CHAVE = "amanda_cookies_ok";

  function podeLer(chave) {
    try { return window.localStorage.getItem(chave); } catch (e) { return null; }
  }
  function podeGravar(chave, valor) {
    try { window.localStorage.setItem(chave, valor); } catch (e) { /* ignora */ }
  }

  if (banner && acceptBtn && !podeLer(CHAVE)) {
    banner.hidden = false;
    acceptBtn.addEventListener("click", function () {
      podeGravar(CHAVE, "1");
      banner.hidden = true;
    });
  }

  // ---------- Ano atual no rodapé ----------
  var ano = document.getElementById("ano");
  if (ano) { ano.textContent = String(new Date().getFullYear()); }
})();
