/* ==========================================================
   main.js — cabeçalho, rodapé, menu mobile e utilidades globais.
   Cabeçalho e rodapé são montados aqui para existirem em um único
   lugar (funciona em file://, sem servidor).
   ========================================================== */

window.PH_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1"/><circle cx="9" cy="10" r="1.6"/><path d="M3 17l5-4 4 3 3-2 6 4"/></svg>';

/* ----------------------------------------------------------
   Microsoft Clarity (mapa de calor e gravações).
   Cole o ID do projeto (Clarity → Settings → Setup) em CLARITY_ID.
   Vazio = Clarity desligado. Não roda ao abrir o arquivo localmente.
   Para separar participantes, use links com ?p=P1, ?p=P2...: o código
   fica salvo na aba e é enviado ao Clarity como a tag "participante".
   ---------------------------------------------------------- */
(function () {
  const CLARITY_ID = "";
  if (!CLARITY_ID || location.protocol === "file:") return;
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", CLARITY_ID);

  let participante = new URLSearchParams(location.search).get("p");
  try {
    if (participante) sessionStorage.setItem("participante", participante);
    else participante = sessionStorage.getItem("participante");
  } catch (e) { /* armazenamento indisponível: segue sem guardar */ }
  if (participante) window.clarity("set", "participante", participante.slice(0, 20));
})();

(function () {
  const NAV = [
    ["empresa", "empresa.html", "Empresa"],
    ["produtos", "produtos.html", "Produtos"],
    ["faq", "faq.html", "FAQ"]
  ];
  const page = document.body.dataset.page || "";
  // O detalhe de produto pertence à seção Produtos
  const section = page === "produto" ? "produtos" : page;

  const headerHTML = `
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <div class="container header-inner">
      <a class="logo" href="index.html" aria-label="Projetec Montenegro — Home">
        <img src="assets/logo.png" alt="Projetec Montenegro Ltda.">
      </a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="nav-list" aria-label="Abrir menu">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-list" id="nav-list">
        ${NAV.map(([id, href, label]) =>
          `<li><a class="nav-link" href="${href}"${id === section ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}
        <li class="nav-cta"><a class="btn btn--accent" href="contato.html"${section === "contato" ? ' aria-current="page"' : ""}>Envie seu projeto <span class="arrow">↗</span></a></li>
      </ul>
    </div>`;

  const footerHTML = `
    <div class="stripes"></div>
    <div class="container footer-grid">
      <div>
        <a class="footer-logo" href="index.html"><img src="assets/logo.png" alt="Projetec Montenegro Ltda."></a>
        <p><strong>Projetec Montenegro Ltda.</strong></p>
        <p>Fabricação de máquinas, equipamentos e peças sob projeto para uso industrial.</p>
        <p>Atendemos todo o Brasil.</p>
      </div>
      <div>
        <h4>Navegação</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="empresa.html">Empresa</a></li>
          <li><a href="produtos.html">Produtos</a></li>
          <li><a href="faq.html">Perguntas frequentes</a></li>
          <li><a href="contato.html">Contato</a></li>
        </ul>
      </div>
      <div>
        <h4>Contatos</h4>
        <ul>
          <li>Telefone: <a href="tel:+555135936812">(51) 3593-6812</a></li>
        </ul>
      </div>
      <div>
        <h4>Localização</h4>
        <ul>
          <li>Rua Otto Pilger, 44</li>
          <li>Novo Hamburgo, RS</li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© <span id="ano"></span> Projetec Montenegro Ltda. Todos os direitos reservados.</span>
      <span>CNPJ: 02.359.001/0001-52</span>
    </div>`;

  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (header) { header.className = "site-header"; header.innerHTML = headerHTML; }
  if (footer) { footer.className = "site-footer"; footer.innerHTML = footerHTML; }
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  // Menu mobile
  const toggle = document.querySelector(".menu-toggle");
  const list = document.getElementById("nav-list");
  if (toggle && list) {
    const setOpen = (open) => {
      list.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    };
    toggle.addEventListener("click", () => setOpen(!list.classList.contains("open")));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    document.addEventListener("click", (e) => {
      if (!header.contains(e.target)) setOpen(false);
    });
    window.matchMedia("(min-width: 900px)").addEventListener("change", () => setOpen(false));
  }

  // Sombra do cabeçalho ao rolar
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 4);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Animação leve de entrada
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // Botões demonstrativos (sem ação comercial)
  document.querySelectorAll("[data-demo]").forEach((el) => {
    el.addEventListener("click", (e) => e.preventDefault());
  });

  // FAQ: dados estruturados (schema.org FAQPage) gerados a partir da página.
  // Perguntas marcadas com data-provisorio ficam de fora até serem confirmadas.
  const faqs = document.querySelectorAll(".faq details:not([data-provisorio])");
  if (faqs.length) {
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [...faqs].map((d) => ({
        "@type": "Question",
        name: d.querySelector("summary").textContent.trim(),
        acceptedAnswer: { "@type": "Answer", text: d.querySelector(".faq-a").textContent.replace(/\s+/g, " ").trim() }
      }))
    });
    document.head.appendChild(ld);
  }

  // Formulário de contato (apenas visual — não envia nada)
  const form = document.getElementById("form-contato");
  if (form) {
    // Vindo de "Solicitar consulta": preenche assunto e mensagem com o produto
    const pedido = (window.PRODUTOS || []).find((p) => p.id === new URLSearchParams(location.search).get("produto"));
    if (pedido) {
      const assunto = document.getElementById("assunto");
      const msg = document.getElementById("mensagem");
      if (pedido.uso === "Garras pneumáticas") assunto.value = "Garras industriais";
      if (!msg.value) msg.value = `Gostaria de uma consulta sobre: ${pedido.nome}.\n\n`;
    }
    // Vindo de "Envie seu projeto": assunto e mensagem prontos para anexar o desenho
    if (new URLSearchParams(location.search).get("projeto")) {
      document.getElementById("assunto").value = "Peças sob projeto";
      const msg = document.getElementById("mensagem");
      if (!msg.value) msg.value = "Gostaria de um orçamento para fabricar a peça do projeto em anexo.\n\nQuantidade:\nMaterial (se souber):\n";
    }
    const file = document.getElementById("arquivo");
    const fileName = document.getElementById("arquivo-nome");
    file.addEventListener("change", () => {
      fileName.textContent = file.files.length ? file.files[0].name : "Nenhum arquivo selecionado";
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.reportValidity();
    });
  }
})();
