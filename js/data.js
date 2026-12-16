const PERFIL = {
  nome: "Gustavo Adolfo",
  cargo: "Desenvolvedor PHP / Laravel",
  foto: "assets/perfil.jpg",
  bioresumida: "Desenvolvedor web focado em soluções eficientes, código organizado e resolução de problemas reais.",
  bio: [
    "Sou desenvolvedor PHP com mais de 4 anos de experiência no desenvolvimento e manutenção de aplicações web, com foco em Backend e no ecossistema Laravel.",
    "Atuo no desenvolvimento de sistemas de gestão, plataformas de eventos, soluções de delivery e aplicações de agendamento, trabalhando com regras de negócio, APIs REST, integrações de pagamento e bancos de dados relacionais.",
    "Tenho experiência na modernização de sistemas legados, organização de código, otimização de consultas SQL e desenvolvimento de soluções que priorizam desempenho, segurança e manutenibilidade.",
    "Gosto de entender os problemas antes de desenvolver, buscar soluções práticas e escrever código limpo, organizado e escalável."
  ],
  destaques: [
    { valor: "4+", texto: "anos de experiência" },
    { valor: "Laravel", texto: "foco em Backend" },
    { valor: "APIs", texto: "REST e pagamentos" }
  ],
  local: "Brasil",
  email: "gustavoadfbagle@gmail.com",
  whatsapp: "5532998602001",
  github: "https://github.com/gustavoadfbagle",
  linkedin: "https://www.linkedin.com/in/gustavoadfbagle",
  habilidades: ["PHP", "Laravel", "MySQL / SQL", "JavaScript", "React", "HTML / CSS", "Git / GitHub", "APIs REST", "Docker", "Integrações de pagamento"],
  niveis:      [90,    90,        85,            70,           55,       80,           75,             85,          55,       85]
};

const EXPERIENCIAS = [
  {
    periodo: "2022 — atual",
    cargo: "Desenvolvedor Full Stack",
    empresa: "Closmaq Informática",
    resumo: "Responsável pelo desenvolvimento, evolução e manutenção de sistemas web corporativos, participando de todo o ciclo de desenvolvimento, desde a concepção até a implantação de novas funcionalidades.",
    responsabilidades: [
      "Desenvolvimento de novas funcionalidades e melhorias",
      "Correção de bugs e manutenção evolutiva",
      "Participação na concepção e desenvolvimento de sistemas desde o início do projeto",
      "Desenvolvimento e integração de APIs REST e serviços de terceiros",
      "Integração com APIs de pagamento, mensageria e serviços externos",
      "Modelagem, manutenção e otimização de bancos MySQL e PostgreSQL",
      "Desenvolvimento de relatórios e consultas SQL",
      "Atendimento, treinamento e suporte aos clientes",
      "Levantamento e análise de requisitos junto aos usuários",
      "Participação em testes, homologação e implantação de novas versões"
    ],
    projetos: [
      { nome: "CControle Web", descricao: "Sistema de gestão empresarial para controle financeiro, estoque, vendas e processos administrativos." },
      { nome: "DeliveryOK", descricao: "Plataforma para gerenciamento de pedidos e delivery." },
      { nome: "AllTickets", descricao: "Gerenciamento e venda de ingressos, com integrações de pagamento e controle de eventos." }
    ],
    tecnologias: ["PHP", "Laravel", "React", "JavaScript", "HTML5", "CSS3", "MySQL", "PostgreSQL", "Git", "Docker"]
  }
];

const PROJETOS = [
  {
    id: "comandaja",
    titulo: "ComandasJá",
    categoria: "Web App",
    ano: 2026,
    resumo: "Sistema para bares e restaurantes: mesas, comandas, cozinha e caixa em um só lugar.",
    descricao: "Sistema web de gestão para bares e restaurantes, apresentado com a marca BarFlow. Acompanha o atendimento do início ao fim: abertura da mesa, lançamento dos pedidos, preparo na cozinha e no bar, e fechamento da conta no caixa. É multiempresa: cada estabelecimento tem seus próprios dados, equipe e níveis de acesso.",
    funcionalidades: [
      "Painel com mesas ocupadas, total em aberto, pedidos em preparo e mapa rápido do salão",
      "Mapa de mesas por área (salão, varanda, bar) com status livre, ocupada, reservada e em pagamento",
      "Comandas com itens, observações e status de preparo: em preparo, pronto e entregue",
      "Mini PDV com taxa de serviço, desconto e pagamento em cartão, PIX ou dinheiro",
      "Catálogo de produtos com categoria, local de preparo, estoque e status",
      "Clientes com perfil, histórico de visitas, consumo acumulado e permissão de fiado",
      "Equipe com níveis de acesso e painel administrativo para cadastrar empresas"
    ],
    tecnologias: ["PHP", "Laravel", "MySQL", "Blade", "Tailwind CSS", "JavaScript"],
    cores: ["#1f7a6d", "#2f9e8f"],
    capa: "assets/projetos/comandaja/1-painel.jpg",
    prints: [
      "assets/projetos/comandaja/1-painel.jpg",
      "assets/projetos/comandaja/2-mesas.jpg",
      "assets/projetos/comandaja/3-comandas.jpg",
      "assets/projetos/comandaja/4-pdv.jpg",
      "assets/projetos/comandaja/5-produtos.jpg",
      "assets/projetos/comandaja/6-clientes.jpg",
      "assets/projetos/comandaja/7-celular.jpg"
    ],
    video: "",
    repo: "",
    demo: ""
  },
  {
    id: "gerenciador-tarefas",
    titulo: "Gerenciador de Tarefas",
    categoria: "Web App",
    ano: 2026,
    resumo: "Organizador de tarefas e projetos com dashboard, quadro Kanban e lista com filtros.",
    descricao: "Aplicação de produtividade para acompanhar tarefas e projetos do dia a dia. É um monorepo com front-end em React e API em Node, que compartilham as mesmas regras de validação, coberto por cerca de 200 testes automatizados e testes de ponta a ponta.",
    funcionalidades: [
      "Dashboard com indicadores e o que precisa de atenção: atrasadas, alta prioridade e esperas longas",
      "Quadro Kanban com 6 colunas: arrastar com mouse, toque ou teclado",
      "Lista com busca, filtros por status, prioridade e projeto, e ordenação",
      "Projetos com cor própria, quadro e lista exclusivos e arquivamento",
      "Regras automáticas de atraso, data de início e data de conclusão",
      "Atalhos de teclado, desfazer exclusão e layout adaptado ao celular"
    ],
    tecnologias: ["React", "TypeScript", "Tailwind CSS", "Node.js", "SQLite"],
    cores: ["#4f46e5", "#7c3aed"],
    capa: "assets/projetos/gerenciador-tarefas/1-dashboard.jpg",
    prints: [
      "assets/projetos/gerenciador-tarefas/1-dashboard.jpg",
      "assets/projetos/gerenciador-tarefas/2-quadro.jpg",
      "assets/projetos/gerenciador-tarefas/3-lista.jpg",
      "assets/projetos/gerenciador-tarefas/4-tarefa.jpg",
      "assets/projetos/gerenciador-tarefas/5-projetos.jpg",
      "assets/projetos/gerenciador-tarefas/6-celular.jpg"
    ],
    video: "",
    repo: "",
    demo: ""
  }
];

function capaDe(p) { return p.capa || mockImg(p, 0); }
function printsDe(p) { return p.prints && p.prints.length ? p.prints : [0, 1, 2].map(i => mockImg(p, i)); }

function mockImg(p, i = 0) {
  const [a, b] = p.cores, v = i % 3;
  let c = "";
  if (v === 0) {
    c = `<rect x='130' y='160' width='190' height='520' rx='10' fill='${a}' opacity='.12'/>` +
      [0, 1, 2, 3, 4].map(k => `<rect x='150' y='${190 + k * 44}' width='${120 - k * 10}' height='14' rx='7' fill='${a}' opacity='.35'/>`).join("") +
      [0, 1, 2].map(k => `<rect x='${350 + k * 245}' y='160' width='225' height='120' rx='12' fill='${k ? b : a}' opacity='${.18 + k * .08}'/>`).join("") +
      `<rect x='350' y='305' width='715' height='375' rx='12' fill='#eef0f4'/>` +
      [0, 1, 2, 3, 4, 5, 6, 7].map(k => { const h = 60 + ((k * 53 + p.titulo.length * 31) % 200); return `<rect x='${385 + k * 85}' y='${650 - h}' width='50' height='${h}' rx='6' fill='url(#g)'/>`; }).join("");
  } else if (v === 1) {
    c = `<rect x='130' y='165' width='940' height='250' rx='14' fill='url(#g)' opacity='.85'/>` +
      `<text x='600' y='285' text-anchor='middle' font-family='Arial,sans-serif' font-size='54' font-weight='700' fill='#fff'>${p.titulo}</text>` +
      `<rect x='520' y='320' width='160' height='40' rx='20' fill='#fff' opacity='.9'/>` +
      [0, 1, 2].map(k => `<rect x='${130 + k * 320}' y='445' width='300' height='235' rx='12' fill='#eef0f4'/><rect x='${155 + k * 320}' y='470' width='60' height='60' rx='14' fill='${a}' opacity='.5'/><rect x='${155 + k * 320}' y='555' width='200' height='14' rx='7' fill='#c9ccd4'/><rect x='${155 + k * 320}' y='585' width='240' height='10' rx='5' fill='#dde0e6'/><rect x='${155 + k * 320}' y='605' width='180' height='10' rx='5' fill='#dde0e6'/>`).join("");
  } else {
    c = [0, 1, 2, 3, 4].map(k => `<rect x='130' y='${165 + k * 102}' width='620' height='86' rx='12' fill='#eef0f4'/><circle cx='175' cy='${208 + k * 102}' r='22' fill='${k % 2 ? b : a}' opacity='.55'/><rect x='215' y='${192 + k * 102}' width='${300 - k * 25}' height='14' rx='7' fill='#c4c8d0'/><rect x='215' y='${216 + k * 102}' width='${200 + k * 20}' height='10' rx='5' fill='#d9dce2'/>`).join("") +
      `<rect x='790' y='165' width='280' height='515' rx='14' fill='url(#g)'/><circle cx='930' cy='330' r='70' fill='#fff' opacity='.25'/><rect x='840' y='450' width='180' height='16' rx='8' fill='#fff' opacity='.7'/><rect x='870' y='480' width='120' height='12' rx='6' fill='#fff' opacity='.5'/>`;
  }
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 750'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='1200' height='750' fill='url(#g)'/><rect x='100' y='90' width='1000' height='620' rx='18' fill='#fff'/><path d='M100 108a18 18 0 0 1 18-18h964a18 18 0 0 1 18 18v28H100z' fill='#e9ebf0'/><circle cx='128' cy='113' r='7' fill='#ff5f57'/><circle cx='150' cy='113' r='7' fill='#febc2e'/><circle cx='172' cy='113' r='7' fill='#28c840'/><rect x='420' y='104' width='360' height='18' rx='9' fill='#fff'/>${c}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function preencherPerfil() {
  document.querySelectorAll("[data-perfil]").forEach(el => {
    const v = PERFIL[el.dataset.perfil];
    el.textContent = Array.isArray(v) ? v.join(" ") : v;
  });
  document.querySelectorAll("[data-link]").forEach(el => {
    const k = el.dataset.link;
    if (k === "email") el.href = "mailto:" + PERFIL.email;
    else if (k === "whatsapp") el.href = "https://wa.me/" + PERFIL.whatsapp + "?text=" + encodeURIComponent("Olá, Gustavo! Vi seu portfólio e gostaria de conversar.");
    else el.href = PERFIL[k];
  });
  document.querySelectorAll("[data-iniciais]").forEach(el => {
    el.textContent = PERFIL.nome.split(" ").map(s => s[0]).slice(0, 2).join("");
  });
}
document.addEventListener("DOMContentLoaded", preencherPerfil);
