# Guia de Cidades

Aplicação web feita com Angular que apresenta um pequeno guia turístico com três cidades: **Rio de Janeiro**, **New York** e **Paris**. Na página inicial há cartões com a foto de cada cidade; ao clicar em um deles (ou nos links do menu), o usuário vê uma página com o nome da cidade, o país, uma foto e uma breve descrição.

Projeto desenvolvido como trabalho de faculdade (AP1B).

## Tecnologias

- [Angular](https://angular.dev/) 22
- TypeScript
- Vitest (testes unitários)

## Como rodar

Pré-requisitos: Node.js e npm instalados.

```bash
npm install
ng serve
```

Depois, abra o navegador em `http://localhost:4200/`. O aplicativo recarrega automaticamente sempre que um arquivo é alterado.

## Como rodar os testes

```bash
ng test
```

Os testes unitários usam o Vitest e cobrem os componentes (`App`, `Principal`, `Cidade`) e o serviço de dados das cidades (`CidadeService`).

## Como fazer o build

```bash
ng build
```

Os arquivos gerados ficam na pasta `dist/`. Por padrão, o build de produção otimiza a aplicação para desempenho.

## Estrutura

- `src/app/principal/` — página inicial, com os cartões das cidades.
- `src/app/cidade/` — página de detalhes de cada cidade e o `CidadeService`, que concentra os dados das cidades (nome, país, imagem e descrição).
- `src/app/app-routing-module.ts` — rotas: `/` (início) e `/cidade/:nome` (detalhes da cidade).
- `public/assets/` — imagens das três cidades.
