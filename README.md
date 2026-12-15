# Portfólio

Site estático em HTML, CSS e JavaScript, publicado com GitHub Pages.

## Estrutura

```
index.html          ← estrutura da página (trajetória e textos fixos ficam aqui)
css/style.css       ← visual (cores no topo, em :root)
js/data.js          ← SEUS DADOS: perfil e lista de projetos
js/main.js          ← monta os cards, abas e habilidades
js/modal.js         ← janela de detalhes (galeria + vídeo)
assets/
  curriculo.pdf     ← seu currículo (adicione)
  projetos/
    taskflow/       ← uma pasta por projeto, com capa e prints
      capa.webp
      1.webp
      2.webp
```

## Como adicionar um projeto

1. Crie a pasta `assets/projetos/nome-do-projeto/` e coloque os prints nela.
2. Abra `js/data.js` e copie um bloco de projeto dentro de `PROJETOS`:

```js
{
  id: "meu-projeto",
  titulo: "Meu Projeto",
  categoria: "Web App",          // vira uma aba de filtro automaticamente
  ano: 2026,
  resumo: "Uma frase curta que aparece no card.",
  descricao: "Texto mais completo que aparece ao abrir o projeto.",
  tecnologias: ["React", "Node.js"],
  cores: ["#6366f1", "#a855f7"],
  capa: "assets/projetos/meu-projeto/capa.webp",
  prints: [
    "assets/projetos/meu-projeto/1.webp",
    "assets/projetos/meu-projeto/2.webp"
  ],
  video: "https://www.youtube.com/embed/ID_DO_VIDEO",
  repo: "https://github.com/seu-usuario/meu-projeto",
  demo: "https://seu-usuario.github.io/meu-projeto"
},
```

Campos vazios (`""`) somem da página: sem `video` não aparece a seção de vídeo, sem `demo` não aparece o botão "Ver online".

### Prints

- Prefira **WebP** com no máximo **1600 px** de largura (dá para converter em https://squoosh.app).
- Proporção ideal da capa: **16:10** (ex.: 1600×1000).

### Vídeos

- Suba no **YouTube como "Não listado"**.
- Em *Compartilhar → Incorporar*, copie só o endereço do `src`, que tem este formato: `https://www.youtube.com/embed/ID`.
- Evite colocar vídeos no repositório: o GitHub bloqueia arquivos acima de 100 MB.

## Ver no computador

Basta abrir o `index.html` no navegador (dois cliques).

## Publicar no GitHub Pages

1. No GitHub, crie um repositório **público** chamado exatamente `seu-usuario.github.io`.
2. Envie os arquivos desta pasta:

   ```powershell
   git init
   git add .
   git commit -m "Primeira versão do portfólio"
   git branch -M main
   git remote add origin https://github.com/seu-usuario/seu-usuario.github.io.git
   git push -u origin main
   ```

3. No repositório, vá em **Settings → Pages**, em *Source* escolha **Deploy from a branch**, branch **main**, pasta **/ (root)** e salve.
4. Em 1 ou 2 minutos o site fica no ar em `https://seu-usuario.github.io`.

Para atualizar depois: edite os arquivos e rode `git add .`, `git commit -m "mensagem"` e `git push`.
