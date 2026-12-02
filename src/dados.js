export const perfil = {
  nome: "Alex",
  area: "Desenvolvimento web",
  descricao: "Estudo desenvolvimento front-end e gosto de transformar o que aprendo em páginas úteis, acessíveis e fáceis de usar.",
  sobre: "Tenho interesse em design de interfaces e gosto de entender como decisões de layout, contraste e navegação afetam a experiência de quem usa uma página.",
  objetivo: "Quero aprofundar meus conhecimentos em React e ganhar prática trabalhando em projetos web em equipe.",
  foto: "/perfil.jpg",
  descricaoFoto: "Retrato ilustrativo de perfil",
};

export const habilidades = [
  { nome: "HTML", descricao: "Estrutura semântica" },
  { nome: "CSS", descricao: "Layouts responsivos" },
  { nome: "JavaScript", descricao: "Lógica e interação" },
  { nome: "React", descricao: "Componentes e estado" },
  { nome: "Vite", descricao: "Ambiente de desenvolvimento" },
  { nome: "Git", descricao: "Controle de versão" },
];

export const projetos = [
  {
    id: "cadastro",
    tipo: "Referência da aula",
    titulo: "Cadastro de produtos",
    resumo: "Uma loja de estudo com formulário para cadastrar, editar e remover produtos.",
    detalhes: "O código da aula organiza os produtos em uma lista e atualiza a interface conforme os dados mudam. As funções nomeadas e o CSS direto serviram de referência para este portfólio.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/cmarques-dev/form-cadastro-produtos",
    textoLink: "Ver repositório da aula",
  },
  {
    id: "portfolio",
    tipo: "Projeto acadêmico",
    titulo: "Portfólio pessoal",
    resumo: "Uma página responsiva que reúne minha apresentação, minhas habilidades e meus estudos.",
    detalhes: "Cada cartão recebe os dados do projeto por props. O componente de projetos usa useState para controlar qual resumo expandido aparece na página.",
    tecnologias: ["React", "Vite", "CSS"],
    link: "#inicio",
    textoLink: "Voltar à apresentação",
  },
];
