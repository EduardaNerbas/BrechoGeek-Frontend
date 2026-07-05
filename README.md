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
