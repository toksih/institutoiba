/**
 * Instituto Brasileiro Amando (IBA)
 * Configuração centralizada de WhatsApp, filtros de projetos e menu mobile.
 */
(function () {
  "use strict";

  // Número oficial do WhatsApp do cliente (formato internacional sem símbolos)
  // Exibido no material como: (92) 9927-8058
  const WHATSAPP_NUMBER = "559299278058";

  /**
   * Monta a URL oficial do WhatsApp com mensagem codificada.
   * @param {string} message
   * @returns {string}
   */
  function buildWhatsAppUrl(message) {
    const cleanText = (message || "Olá! Gostaria de mais informações.").trim();
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(cleanText)}`;
  }

  /**
   * Aplica o link direto do WhatsApp em todos os botões com [data-wa-message].
   */
  function bindWhatsAppLinks() {
    const waButtons = document.querySelectorAll("[data-wa-message]");
    waButtons.forEach((btn) => {
      const msg = btn.getAttribute("data-wa-message");
      btn.setAttribute("href", buildWhatsAppUrl(msg));
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener noreferrer");
    });
  }

  /**
   * Menu mobile responsivo.
   */
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    if (!toggle || !mobileNav) return;

    const icon = toggle.querySelector("i");

    function closeMenu() {
      mobileNav.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      if (icon) {
        icon.classList.remove("bi-x-lg");
        icon.classList.add("bi-list");
      }
    }

    toggle.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      if (isOpen) {
        closeMenu();
      } else {
        mobileNav.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
        if (icon) {
          icon.classList.remove("bi-list");
          icon.classList.add("bi-x-lg");
        }
      }
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /**
   * Filtro rápido por categoria de projeto.
   */
  function initProjectFilters() {
    const tabs = document.querySelectorAll(".filter-tab");
    const cards = document.querySelectorAll(".project-card");
    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.getAttribute("data-filter");

        tabs.forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");

        cards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const shouldShow = filter === "all" || category === filter;
          card.hidden = !shouldShow;
        });
      });
    });
  }

  /**
   * Seleção opcional de serviço específico no card MEI – Apoio ao Empreendedor.
   * Ao clicar em um serviço, o botão de agendamento já inclui o serviço escolhido na mensagem.
   */
  function initMeiServiceSelector() {
    const list = document.getElementById("meiServiceList");
    const ctaBtn = document.getElementById("meiCtaBtn");
    if (!list || !ctaBtn) return;

    const defaultMsg =
      "Olá! Gostaria de informações e agendamento para o serviço MEI – Apoio ao Empreendedor do Instituto Brasileiro Amando.";
    const items = list.querySelectorAll("li[data-service]");

    function toggleService(item) {
      const alreadySelected = item.classList.contains("is-selected");

      items.forEach((el) => {
        el.classList.remove("is-selected");
        el.setAttribute("aria-pressed", "false");
      });

      if (alreadySelected) {
        ctaBtn.setAttribute("data-wa-message", defaultMsg);
        ctaBtn.setAttribute("href", buildWhatsAppUrl(defaultMsg));
        return;
      }

      item.classList.add("is-selected");
      item.setAttribute("aria-pressed", "true");
      const serviceName = item.getAttribute("data-service");
      const customMsg = `Olá! Gostaria de informações e agendamento para o serviço "${serviceName}" (MEI – Apoio ao Empreendedor) do Instituto Brasileiro Amando.`;

      ctaBtn.setAttribute("data-wa-message", customMsg);
      ctaBtn.setAttribute("href", buildWhatsAppUrl(customMsg));
    }

    items.forEach((item) => {
      item.addEventListener("click", () => toggleService(item));
      item.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleService(item);
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindWhatsAppLinks();
    initMobileMenu();
    initProjectFilters();
    initMeiServiceSelector();
  });
})();

