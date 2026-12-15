
(function () {
  const css = `
  .pm-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);display:flex;align-items:flex-start;justify-content:center;padding:40px 16px;overflow-y:auto;z-index:1000;opacity:0;transition:opacity .25s}
  .pm-overlay.on{opacity:1}
  .pm-box{position:relative;width:min(980px,100%);background:var(--pm-bg,#fff);color:var(--pm-fg,#111);border:1px solid var(--pm-border,#ddd);border-radius:var(--pm-radius,12px);font-family:var(--pm-font,system-ui);overflow:hidden;transform:translateY(16px);transition:transform .25s}
  .pm-overlay.on .pm-box{transform:none}
  .pm-close{position:absolute;top:12px;right:12px;width:38px;height:38px;border-radius:50%;border:none;background:rgba(0,0,0,.55);color:#fff;font-size:22px;cursor:pointer;z-index:2;line-height:1}
  .pm-main{display:block;width:100%;aspect-ratio:16/10;object-fit:contain;background:#e2e8f0}
  .pm-lista{list-style:none;display:grid;gap:8px;margin:0;padding:0}
  .pm-lista li{position:relative;padding-left:22px;color:var(--pm-muted,#555);font-size:.92rem;line-height:1.55}
  .pm-lista li::before{content:"";position:absolute;left:4px;top:.55em;width:7px;height:7px;border-radius:50%;background:var(--pm-accent,#2563eb)}
  .pm-thumbs{display:flex;gap:10px;padding:12px 24px 0;overflow-x:auto}
  .pm-thumbs img{width:110px;flex:none;aspect-ratio:16/10;object-fit:cover;border-radius:calc(var(--pm-radius,12px)/2);cursor:pointer;opacity:.55;border:2px solid transparent;transition:.2s}
  .pm-thumbs img.on,.pm-thumbs img:hover{opacity:1;border-color:var(--pm-accent,#2563eb)}
  .pm-body{padding:24px 28px 32px}
  .pm-meta{font-size:.8rem;color:var(--pm-muted,#666);text-transform:uppercase;letter-spacing:.08em}
  .pm-body h2{font-family:var(--pm-title-font,inherit);font-size:2rem;margin:6px 0 12px;line-height:1.15}
  .pm-body h3{font-size:.95rem;margin:26px 0 10px}
  .pm-body p{color:var(--pm-muted,#555);line-height:1.7;margin:0}
  .pm-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
  .pm-tags span{font-size:.8rem;padding:4px 10px;border:1px solid var(--pm-border,#ddd);border-radius:999px}
  .pm-video{aspect-ratio:16/9;border-radius:calc(var(--pm-radius,12px)/1.5);overflow:hidden;background:#000}
  .pm-video iframe,.pm-video video{width:100%;height:100%;border:0;display:block}
  .pm-video-ph{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#fff;font-size:.95rem;text-align:center;padding:20px}
  .pm-video-ph b{width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;font-size:24px}
  .pm-links{display:flex;gap:12px;margin-top:26px;flex-wrap:wrap}
  .pm-links a{padding:10px 18px;border-radius:calc(var(--pm-radius,12px)/1.5);text-decoration:none;font-weight:600;font-size:.9rem;border:1px solid var(--pm-accent,#2563eb);color:var(--pm-accent,#2563eb)}
  .pm-links a.pm-primary{background:var(--pm-accent,#2563eb);color:var(--pm-on-accent,#fff)}
  body.pm-lock{overflow:hidden}
  @media(max-width:600px){.pm-overlay{padding:0}.pm-box{border-radius:0;min-height:100%}.pm-body{padding:20px}.pm-body h2{font-size:1.45rem}.pm-body p{font-size:.93rem}.pm-thumbs{padding:10px 16px 0}.pm-thumbs img{width:84px}}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function videoHTML(p) {
    if (!p.video) {
      return `<div class="pm-video-ph" style="background:linear-gradient(135deg,${p.cores[0]},${p.cores[1]})"><b>▶</b><span>Vídeo de demonstração<br><small style="opacity:.85">Coloque o link do YouTube no campo "video" do projeto</small></span></div>`;
    }
    if (/\.(mp4|webm)$/i.test(p.video)) return `<video src="${p.video}" controls preload="metadata"></video>`;
    return `<iframe src="${p.video}" title="Vídeo: ${p.titulo}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  }

  window.abrirProjeto = function (p) {
    const prints = printsDe(p);
    const ov = document.createElement("div");
    ov.className = "pm-overlay";
    ov.innerHTML = `
      <div class="pm-box" role="dialog" aria-modal="true" aria-label="${p.titulo}">
        <button class="pm-close" aria-label="Fechar">×</button>
        <img class="pm-main" src="${prints[0]}" alt="Print de ${p.titulo}">
        ${prints.length > 1 ? `<div class="pm-thumbs">${prints.map((s, i) => `<img src="${s}" alt="Print ${i + 1} de ${p.titulo}" class="${i ? "" : "on"}">`).join("")}</div>` : ""}
        <div class="pm-body">
          <span class="pm-meta">${p.categoria} · ${p.ano}</span>
          <h2>${p.titulo}</h2>
          <p>${p.descricao}</p>
          ${p.funcionalidades?.length ? `<h3>Funcionalidades</h3><ul class="pm-lista">${p.funcionalidades.map(f => `<li>${f}</li>`).join("")}</ul>` : ""}
          <div class="pm-tags">${p.tecnologias.map(t => `<span>${t}</span>`).join("")}</div>
          ${p.video ? `<h3>Vídeo de utilização</h3><div class="pm-video">${videoHTML(p)}</div>` : ""}
          <div class="pm-links">
            ${p.demo ? `<a class="pm-primary" href="${p.demo}" target="_blank" rel="noopener">Ver online ↗</a>` : ""}
            ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">Código no GitHub</a>` : ""}
          </div>
        </div>
      </div>`;
    document.body.appendChild(ov);
    document.body.classList.add("pm-lock");
    requestAnimationFrame(() => ov.classList.add("on"));

    const main = ov.querySelector(".pm-main");
    ov.querySelectorAll(".pm-thumbs img").forEach(t => {
      t.onclick = () => {
        main.src = t.src;
        ov.querySelectorAll(".pm-thumbs img").forEach(x => x.classList.toggle("on", x === t));
      };
    });

    const fechar = () => {
      ov.classList.remove("on");
      document.body.classList.remove("pm-lock");
      document.removeEventListener("keydown", esc);
      setTimeout(() => ov.remove(), 250);
    };
    const esc = e => { if (e.key === "Escape") fechar(); };
    document.addEventListener("keydown", esc);
    ov.onclick = e => { if (e.target === ov) fechar(); };
    const btn = ov.querySelector(".pm-close");
    btn.onclick = fechar;
    btn.focus();
  };
})();
