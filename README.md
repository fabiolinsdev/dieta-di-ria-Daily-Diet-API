# Dieta Diária - Daily Diet API

Esta API foi criada para ajudar pessoas a controlar melhor a sua alimentação no dia a dia. Com ela, é possível registrar refeições, acompanhar o que foi consumido e manter um histórico simples e organizado.

O projeto foi desenvolvido em TypeScript, com validações usando Zod e consultas ao banco usando Knex. A ideia foi manter a aplicação segura, clara e fácil de evoluir conforme novas necessidades surgirem.

## Objetivo

O principal objetivo desta API é facilitar o controle alimentar, permitindo que o usuário cadastre sua conta, registre as refeições do dia e acompanhe seu histórico de forma prática.

## Funcionalidades

- Cadastro de usuários
- Autenticação de usuários
- Registro de refeições
- Listagem das refeições cadastradas
- Visualização de uma refeição específica
- Edição de refeições
- Exclusão de refeições
- Estrutura preparada para futuras melhorias, como métricas e relatórios

## Requisições da aplicação

### Usuários

- [✅] `POST /users` - Criar um novo usuário
- [ ] `POST /sessions` - Autenticar usuário e gerar token

### Refeições

- [✅] `POST /meals` - Registrar uma nova refeição
- [✅] `GET /meals` - Listar todas as refeições do usuário
- [✅] `GET /meals/:id` - Visualizar uma refeição específica
- [✅] `PUT /meals/:id` - Editar uma refeição
- [✅] `DELETE /meals/:id` - Excluir uma refeição

### Métricas

- [ ] `GET /metrics` - Obter métricas do usuário

## Conclusão

Este projeto é uma base sólida para o desenvolvimento de uma API REST com foco em organização, segurança e boas práticas. Além de resolver uma necessidade real no cotidiano, ele também mostra como criar uma aplicação backend mais limpa, eficiente e fácil de manter.

Com o tempo, essa API pode crescer bastante, incluindo novas funcionalidades, métricas mais detalhadas, autenticação completa e integração com outras interfaces. É um projeto simples, mas com grande potencial para evoluir em algo bem útil e profissional.
