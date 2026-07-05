# BrechoGeek-Frontend
Front-end em React de um e-commerce geek integrado a uma API REST em PHP e moderação de conteúdo com a API do Gemini.

Este repositório contém a interface de usuário do Brechó Geek, um sistema de e-commerce voltado para o público nerd. O projeto foi desenvolvido como um trabalho acadêmico utilizando React para construir uma experiência dinâmica e de página única (SPA), comunicando-se com uma API back-end separada.

O deploy da aplicação está ativo e pode ser acessado em: [Link](https://brechogeek.vercel.app/login)

## Funcionalidades Implementadas

* **Autenticação:** Telas e lógica para cadastro, login e logout de usuários.
* **Gerenciamento de Produtos (CRUD):** Interface para listagem geral, além de telas específicas para criação, edição e exclusão de itens pelos usuários autenticados.
* **Páginas Dinâmicas:** Exibição de detalhes de cada produto gerada dinamicamente com base nos parâmetros de ID da URL.
* **Carrinho de Compras:** Fluxo interativo de adição e remoção de itens no carrinho com atualização em tempo real.
* **Formulário de Contato:** Seção "Fale Conosco" integrada ao back-end para envio de mensagens via e-mail.

## Tecnologias Utilizadas

* **React.js:** Estruturação da lógica do lado do cliente e consumo de rotas da API.
* **JavaScript (ES6+):** Manipulação de estados e requisições assíncronas.
* **HTML5 e CSS3:** Estruturação visual e estilização da interface.

## Comunicação com o Back-end e Segurança

A aplicação consome de forma assíncrona uma API construída em PHP. Por questões de segurança e boas práticas de desenvolvimento, nenhuma credencial sensível está exposta no código.

## Próximos Passos de Desenvolvimento

Por se tratar de um projeto com prazo de entrega acadêmico, algumas otimizações foram mapeadas para serem implementadas nas próximas versões:

1. Refatoração do código para isolar e reaproveitar elementos da interface por meio de componentização do React.
2. Implementação de autenticação baseada em tokens (como JWT) para aumentar a segurança na comunicação com a API.
3. Melhorias de design responsivo para otimizar a experiência em dispositivos móveis.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
