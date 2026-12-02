# Portfólio pessoal

Projeto de Fundamentos Web em React e Vite.

## Executar

Com Node.js 20.19+ ou 22.12+, execute:

```sh
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite. Para gerar a versão de produção, execute `npm run build`. O resultado fica em `dist/`.

## Personalizar

- Edite o nome, a apresentação, os interesses, as habilidades e os projetos em `src/dados.js`.
- Substitua o retrato ilustrativo em `public/perfil.jpg` e atualize `descricaoFoto` em `src/dados.js`.
- Ajuste a aparência em `src/style.css`.

## Conceitos usados

`Apresentacao` e `Habilidades` recebem dados por props. `Projetos` usa `useState` para guardar o identificador do cartão aberto. Cada `CartaoProjeto` recebe o projeto, o estado de abertura e a função do botão por props. Ao abrir um cartão, o anterior fecha. Ao clicar novamente no mesmo cartão, seus detalhes ficam ocultos.

O código segue a organização direta do [Cadastro de Produtos](https://github.com/cmarques-dev/form-cadastro-produtos/tree/dev), com nomes em português, funções nomeadas e CSS em arquivo separado.
