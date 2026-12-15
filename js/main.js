const grid = document.getElementById("grid");
const tabs = document.getElementById("tabs");
const cats = ["Todos", ...new Set(PROJETOS.map(p => p.categoria))];
const MAX_TAGS = 5;

function render(cat) {
  grid.innerHTML = "";
  const lista = PROJETOS.filter(p => cat === "Todos" || p.categoria === cat);
  grid.classList.toggle("unico", lista.length === 1);
  lista.forEach(p => {
    const extras = p.tecnologias.length - MAX_TAGS;
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <div class="capa">
        <img src="${capaDe(p)}" alt="Capa do projeto ${p.titulo}" loading="lazy">
        <span class="badge">${p.categoria}</span>
        ${p.video ? `<span class="play">▶ vídeo</span>` : ""}
        ${p.prints.length > 1 ? `<span class="qtd">${p.prints.length} prints</span>` : ""}
      </div>
      <div class="corpo">
        <h3>${p.titulo}</h3>
        <p>${p.resumo}</p>
        <div class="tags">${p.tecnologias.slice(0, MAX_TAGS).map(t => `<span>${t}</span>`).join("")}${extras > 0 ? `<span class="mais">+${extras}</span>` : ""}</div>
        <div class="acoes">
          <button type="button">Ver detalhes</button>
          ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">Código ↗</a>` : ""}
        </div>
      </div>`;
    el.querySelector(".capa").onclick = () => abrirProjeto(p);
    el.querySelector("button").onclick = () => abrirProjeto(p);
    grid.appendChild(el);
  });
}

if (cats.length > 2) {
  cats.forEach((c, i) => {
    const b = document.createElement("button");
    b.textContent = c;
    if (!i) b.classList.add("on");
    b.onclick = () => { tabs.querySelectorAll("button").forEach(x => x.classList.remove("on")); b.classList.add("on"); render(c); };
    tabs.appendChild(b);
  });
} else {
  tabs.remove();
}
render("Todos");

document.getElementById("bio").innerHTML = PERFIL.bio.map(t => `<p>${t}</p>`).join("");
document.getElementById("destaques").innerHTML = PERFIL.destaques
  .map(d => `<div><strong>${d.valor}</strong><span>${d.texto}</span></div>`).join("");

document.getElementById("skills").innerHTML = PERFIL.habilidades.map((h, i) => {
  const n = PERFIL.niveis[i] || 70;
  return `<div class="skill"><div>${h}<span>${n}%</span></div><div class="barra"><i style="width:${n}%"></i></div></div>`;
}).join("");

const VISIVEIS = 4; 
document.getElementById("experiencias").innerHTML = EXPERIENCIAS.map((e, idx) => `
  <article class="exp">
    <header class="exp-topo">
      <div>
        <h4>${e.cargo}</h4>
        <span class="empresa">${e.empresa}</span>
      </div>
      <span class="periodo">${e.periodo}</span>
    </header>
    <p class="exp-resumo">${e.resumo}</p>

    ${e.responsabilidades?.length ? `
    <h5>Principais responsabilidades</h5>
    <ul class="checks" id="resp-${idx}">
      ${e.responsabilidades.map((r, i) => `<li class="${i >= VISIVEIS ? "extra" : ""}">${r}</li>`).join("")}
    </ul>
    ${e.responsabilidades.length > VISIVEIS ? `<button class="ver-mais" type="button" data-alvo="resp-${idx}" aria-expanded="false">Ver todas (${e.responsabilidades.length})</button>` : ""}` : ""}

    ${e.projetos?.length ? `
    <h5>Principais projetos</h5>
    <div class="mini-projetos">
      ${e.projetos.map(p => `<div><strong>${p.nome}</strong><span>${p.descricao}</span></div>`).join("")}
    </div>` : ""}

    ${e.tecnologias?.length ? `
    <h5>Tecnologias</h5>
    <div class="chips">${e.tecnologias.map(t => `<span>${t}</span>`).join("")}</div>` : ""}
  </article>`).join("");

document.querySelectorAll(".ver-mais").forEach(b => {
  const total = b.textContent;
  b.onclick = () => {
    const lista = document.getElementById(b.dataset.alvo);
    const aberto = lista.classList.toggle("aberto");
    b.setAttribute("aria-expanded", aberto);
    b.textContent = aberto ? "Ver menos" : total;
  };
});

const links = [...document.querySelectorAll("#menu a")];
const obs = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("ativo", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach(s => obs.observe(s));
