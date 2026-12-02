export const perfil = {
  nome: "Carlos Marques",
  area: "Desenvolvimento e análise de dados",
  descricao: "Estou no 3º semestre de Análise e Desenvolvimento de Sistemas na Unilago.",
  sobre: "Profissional e estudante da area de tecnologia.",
  objetivo: "Atualmente estudo Python para desenvolvimento de aplicacoes e analise de dados. Possuo interesse em desenvolvimento Fullstack.",
  foto: "/perfil.jpg",
  descricaoFoto: "Foto de Carlos Marques",
};

export const habilidades = [
  { nome: "Python", icone: "python.svg", descricao: "Lógica e programação" },
  { nome: "SQL", descricao: "Consultas e manipulação de dados" },
  { nome: "JavaScript", icone: "javascript.svg", descricao: "Lógica e eventos básicos" },
  { nome: "React", icone: "react.svg", descricao: "Componentes e estado básico" },
  { nome: "GitHub", icone: "github.svg", descricao: "Colaboração e versionamento" },
  { nome: "Git", icone: "git.svg", descricao: "Controle de versão" },
  { nome: "Excel avançado", icone: "planilha.svg", descricao: "Planilhas e análise de dados" },
  { nome: "Power BI básico", icone: "grafico.svg", descricao: "Painéis e visualização de dados" },
  { nome: "Pacote Office", icone: "documentos.svg", descricao: "Ferramentas de produtividade" },
];

export const experienciasProfissionais = [
  {
    empresa: "DUAL M. W. TECNOLOGIA LTDA",
    cargos: [
      {
        nome: "Analista de Suporte I",
        periodo: "Agosto de 2026 a dezembro de 2026",
        vinculo: "Estágio",
        ferramentas: ["SQL"],
      },
    ],
  },
  {
    empresa: "Megadan Nestlé Broker",
    cargos: [
      {
        nome: "Assistente de Vendas Sênior",
        periodo: "Março de 2024 a julho de 2026",
        ferramentas: ["SQL", "Excel avançado", "Power BI básico", "Pacote Office"],
      },
      {
        nome: "Auxiliar Administrativo Comercial",
        periodo: "Abril de 2023 a março de 2024",
        vinculo: "Jovem Aprendiz",
      },
    ],
  },
];

export const projetos = [
  {
    id: "cadastro",
    tipo: "Trabalho acadêmico",
    titulo: "Cadastro de produtos",
    resumo: "Formulário para cadastrar, editar e remover produtos.",
    detalhes: "A lista é atualizada após cada alteração, e o contador acompanha as inclusões e exclusões.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/cmarques-dev/form-cadastro-produtos",
    textoLink: "Ver repositório da aula",
  },
  {
    id: "portfolio",
    tipo: "Projeto acadêmico",
    titulo: "Portfólio pessoal",
    resumo: "Página sobre minha formação, experiência e projetos.",
    detalhes: "Usei React para montar as seções e controlar a abertura dos detalhes dos projetos.",
    tecnologias: ["React", "Vite", "CSS"],
  },
  {
    id: "controle-financeiro",
    tipo: "Projeto pessoal",
    titulo: "Controle financeiro",
    resumo: "Aplicação de terminal para registrar receitas e despesas.",
    detalhes: "Permite editar ou excluir transações e consultar relatórios financeiros.",
    tecnologias: ["Python", "MySQL"],
    link: "https://github.com/cmarques-dev/controle-financeiro",
    textoLink: "Ver código no GitHub",
  },
];
