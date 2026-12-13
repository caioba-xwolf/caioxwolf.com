/* Autópsia da Venda — comportamento mínimo da página.
   Preço, checkout, UTMs, tracking opcional e ampliação de evidências. */
(function () {
  "use strict";

  var C = window.AUTOPSIA_CONFIG || {};
  var STORE_KEY = "adv_origem";

  /* ---------- Origem da visita (UTM e afins) ---------- */
  function coletarParametros() {
    var guardados = {};
    try { guardados = JSON.parse(sessionStorage.getItem(STORE_KEY) || "{}"); } catch (e) {}
    var extras = C.parametrosPreservados || [];
    var atuais = new URLSearchParams(window.location.search);
    var novos = {};
    atuais.forEach(function (valor, chave) {
      if (/^utm_/i.test(chave) || extras.indexOf(chave) !== -1) novos[chave] = valor;
    });
    // Parâmetros da visita atual têm prioridade sobre os guardados.
    var tudo = Object.assign({}, guardados, novos);
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(tudo)); } catch (e) {}
    return tudo;
  }

  function montarCheckout(base, params) {
    if (!base) return "";
    try {
      var url = new URL(base, window.location.href);
      Object.keys(params).forEach(function (k) {
        if (!url.searchParams.has(k)) url.searchParams.set(k, params[k]);
      });
      return url.toString();
    } catch (e) {
      return base;
    }
  }

  /* ---------- Preço ---------- */
  function formatarPreco(valor) {
    if (valor === null || valor === undefined || valor === "") return null;
    if (typeof valor === "string") return valor;
    return new Intl.NumberFormat("pt-BR", {
      style: "currency", currency: "BRL",
      minimumFractionDigits: 2, maximumFractionDigits: 2
    }).format(valor).replace(/ /g, " ");
  }

  function aplicarPreco() {
    var texto = formatarPreco(C.preco);
    document.querySelectorAll("[data-config='preco']").forEach(function (el) {
      if (texto) {
        el.textContent = texto;
        el.classList.remove("is-pending");
      } else {
        el.classList.add("is-pending");
      }
    });
  }

  /* ---------- Links de contato ---------- */
  function aplicarContatos() {
    var ig = C.instagram || {};
    document.querySelectorAll("[data-config='instagram']").forEach(function (a) {
      if (ig.url) a.href = ig.url;
      if (ig.handle) a.textContent = ig.handle;
    });
    if (C.prazoLancamento) {
      document.querySelectorAll("[data-config='prazo']").forEach(function (el) { el.textContent = C.prazoLancamento; });
    }

    /* Rodapé: links legais e suporte, só os preenchidos */
    var alvo = document.querySelector("[data-config='legal']");
    if (!alvo) return;
    var sup = C.suporte || {}, legal = C.legal || {}, itens = [];
    function link(href, texto) {
      var a = document.createElement("a");
      a.href = href; a.textContent = texto; a.rel = "noopener";
      return a;
    }
    if (legal.termosUrl) itens.push(link(legal.termosUrl, "Termos de uso"));
    if (legal.privacidadeUrl) itens.push(link(legal.privacidadeUrl, "Política de privacidade"));
    if (sup.whatsapp) itens.push(link("https://wa.me/" + encodeURIComponent(sup.whatsapp), "Suporte (WhatsApp)"));
    else if (sup.email) itens.push(link("mailto:" + sup.email, "Suporte: " + sup.email));
    if (legal.documento) { var s = document.createElement("span"); s.textContent = legal.documento; itens.push(s); }
    itens.forEach(function (el) { alvo.appendChild(el); });
    alvo.hidden = itens.length === 0;
  }

  /* ---------- Tracking opcional (só com IDs reais no config) ---------- */
  function track(evento, dados) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: evento }, dados || {}));
    if (typeof window.fbq === "function") window.fbq("track", evento, dados || {});
    if (typeof window.gtag === "function") window.gtag("event", evento, dados || {});
  }
  window.autopsiaTrack = track;

  function carregarTracking() {
    var t = C.tracking || {};
    if (t.gtmId) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      injetar("https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(t.gtmId));
    }
    if (t.ga4MeasurementId) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", t.ga4MeasurementId);
      injetar("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(t.ga4MeasurementId));
    }
    if (t.metaPixelId) {
      /* Snippet padrão do Meta Pixel */
      !function (f, b, e, v, n, t2, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t2 = b.createElement(e); t2.async = !0; t2.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t2, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", t.metaPixelId);
      window.fbq("track", "PageView");
    }
  }
  function injetar(src) {
    var s = document.createElement("script");
    s.async = true; s.src = src;
    document.head.appendChild(s);
  }

  /* ---------- CTA / checkout ---------- */
  function prepararCheckout(params) {
    var destino = montarCheckout(C.checkoutUrl, params);
    document.querySelectorAll("[data-checkout]").forEach(function (btn) {
      var aviso = document.querySelector("[data-checkout-pending]");
      if (destino) {
        btn.href = destino;
        if (aviso) aviso.hidden = true;
      } else if (aviso) {
        aviso.hidden = false;
      }
      btn.addEventListener("click", function (ev) {
        if (!destino) {
          ev.preventDefault();
          if (aviso) { aviso.hidden = false; aviso.scrollIntoView({ block: "center" }); aviso.focus({ preventScroll: true }); }
          console.warn("[Autópsia da Venda] checkoutUrl não configurada em assets/js/config.js");
          return;
        }
        track("InitiateCheckout", { content_name: "Autópsia da Venda", currency: "BRL", value: typeof C.preco === "number" ? C.preco : undefined });
      });
    });
  }

  /* ---------- Ampliar evidências ---------- */
  function prepararLightbox() {
    var dlg = document.getElementById("lightbox");
    if (!dlg || typeof dlg.showModal !== "function") return;
    var img = dlg.querySelector("img");
    document.querySelectorAll("[data-zoom]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        img.src = btn.getAttribute("data-zoom");
        img.alt = btn.getAttribute("data-alt") || "";
                dlg.showModal();
      });
    });
    dlg.addEventListener("click", function (ev) {
      if (ev.target === dlg || ev.target.closest("[data-lightbox-close]")) dlg.close();
    });
    dlg.addEventListener("close", function () { img.removeAttribute("src"); });
  }

  /* ---------- Início ---------- */
  var params = coletarParametros();
  aplicarPreco();
  aplicarContatos();
  carregarTracking();
  prepararCheckout(params);
  prepararLightbox();
  track("ViewContent", { content_name: "Autópsia da Venda" });
})();
