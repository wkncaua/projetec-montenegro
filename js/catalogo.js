/* ==========================================================
   catalogo.js — grade com busca/filtro (produtos.html) e
   página de detalhe dinâmica (produto.html?id=01).
   Depende de produtos.js (window.PRODUTOS).
   ========================================================== */
(function () {
  const produtos = window.PRODUTOS || [];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  const imagem = (src, alt, cls) => `<div class="foto ${cls}"><img src="${esc(src)}" alt="${esc(alt)}"></div>`;

  /* ---------- Catálogo ---------- */
  const grid = document.getElementById("grid-produtos");
  if (grid) {
    const busca = document.getElementById("busca");
    const filtro = document.getElementById("filtro-uso");
    const contador = document.getElementById("contador");
    const vazio = document.getElementById("vazio");

    const usos = [...new Set(produtos.map((p) => p.uso))];
    filtro.insertAdjacentHTML("beforeend", usos.map((u) => `<option value="${esc(u)}">${esc(u)}</option>`).join(""));

    // Restaura estado vindo da URL (ao voltar do detalhe)
    const params = new URLSearchParams(location.search);
    busca.value = params.get("q") || "";
    if (usos.includes(params.get("uso"))) filtro.value = params.get("uso");

    function render() {
      const q = norm(busca.value.trim());
      const uso = filtro.value;
      const lista = produtos.filter((p) =>
        (!uso || p.uso === uso) && (!q || norm([p.nome, p.resumo, p.uso, ...(p.aplicacoes || [])].join(" ")).includes(q)));

      const qs = new URLSearchParams();
      if (busca.value.trim()) qs.set("q", busca.value.trim());
      if (uso) qs.set("uso", uso);
      const s = qs.toString();
      history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));

      grid.innerHTML = lista.map((p) => {
        const back = s ? "&" + esc(s) : "";
        return `<a class="card" href="produto.html?id=${p.id}${back}">
          ${imagem(p.imagens[0], p.nome, "")}
          <div class="card-body">
            <div class="card-cat">${esc(p.uso)}</div>
            <h3>${esc(p.nome)}</h3>
            <p>${esc(p.resumo)}</p>
            <span class="card-more">Ver detalhes</span>
          </div></a>`;
      }).join("");
      contador.textContent = `${lista.length} de ${produtos.length} produtos`;
      vazio.hidden = lista.length > 0;
    }

    busca.addEventListener("input", render);
    filtro.addEventListener("change", render);
    document.querySelectorAll("[data-limpar]").forEach((b) => b.addEventListener("click", () => {
      busca.value = ""; filtro.value = ""; render(); busca.focus();
    }));
    render();
  }

  /* ---------- Detalhe ---------- */
  const detalhe = document.getElementById("detalhe");
  if (detalhe) {
    const params = new URLSearchParams(location.search);
    const idx = produtos.findIndex((p) => p.id === params.get("id"));
    // Mantém busca/filtro ao retornar ao catálogo
    const back = new URLSearchParams();
    if (params.get("q")) back.set("q", params.get("q"));
    if (params.get("uso")) back.set("uso", params.get("uso"));
    const catalogoHref = "produtos.html" + (back.toString() ? "?" + back : "");

    document.querySelectorAll("[data-voltar]").forEach((a) => a.setAttribute("href", catalogoHref));

    if (idx === -1) {
      detalhe.innerHTML = `<div class="empty"><h2>Produto não encontrado</h2><p>O produto solicitado não existe.</p><a class="btn btn--primary" href="produtos.html">Voltar ao catálogo</a></div>`;
    } else {
      const p = produtos[idx];
      document.title = `${p.nome} — Projetec Montenegro Ltda.`;
      document.getElementById("bc-nome").textContent = p.nome;
      const extra = back.toString() ? "&" + back : "";
      const prev = produtos[idx - 1], next = produtos[idx + 1];

      const lista = (itens) => `<ul class="check-list">${itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
      const miniaturas = p.imagens.length > 1
        ? `<div class="thumbs">${p.imagens.map((src, i) =>
            `<button type="button" class="thumb" data-src="${esc(src)}" aria-pressed="${i === 0}" aria-label="Ver foto ${i + 1}"><img src="${esc(src)}" alt=""></button>`).join("")}</div>`
        : "";

      detalhe.innerHTML = `
        <div class="two-col">
          <div>
            ${imagem(p.imagens[0], p.nome, "foto--large")}
            ${miniaturas}
            ${p.aplicacoes ? `<div class="info-box">
              <h3>Aplicações e usos</h3>
              ${lista(p.aplicacoes)}
              <a class="btn btn--outline" href="#" data-demo>Usos <span class="arrow">↗</span></a>
            </div>` : ""}
          </div>
          <div>
            <div class="eyebrow">${esc(p.uso)}</div>
            <h1>${esc(p.nome)}</h1>
            ${p.descricao.map((d) => `<p>${esc(d)}</p>`).join("")}
            ${p.tecnicas ? `<h3>Características técnicas</h3>
              <ul class="check-list">${p.tecnicas.map(([k, v]) => `<li><strong>${esc(k)}:</strong> ${esc(v)}</li>`).join("")}</ul>` : ""}
            ${p.vantagens ? `<h3>Vantagens</h3>${lista(p.vantagens)}` : ""}
            <div class="detail-actions">
              <a class="btn btn--accent" href="#" data-demo>Solicitar consulta <span class="arrow">↗</span></a>
              <a class="btn btn--outline" href="${esc(catalogoHref)}">← Voltar ao catálogo</a>
            </div>
          </div>
        </div>
        <nav class="prod-nav" aria-label="Navegar entre produtos">
          ${prev ? `<a href="produto.html?id=${prev.id}${extra}">← ${esc(prev.nome)}</a>` : "<span></span>"}
          ${next ? `<a href="produto.html?id=${next.id}${extra}">${esc(next.nome)} →</a>` : "<span></span>"}
        </nav>`;
      const principal = detalhe.querySelector(".foto--large img");
      const thumbs = detalhe.querySelectorAll(".thumb");
      thumbs.forEach((btn) => btn.addEventListener("click", () => {
        principal.src = btn.dataset.src;
        thumbs.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      }));
      detalhe.querySelectorAll("[data-demo]").forEach((el) => el.addEventListener("click", (e) => e.preventDefault()));
    }
  }
})();
