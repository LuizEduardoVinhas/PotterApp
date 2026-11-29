# PotterApp — Biblioteca de Livros de Harry Potter (AV2 — Revisão 2)

Aplicação mobile desenvolvida em **Ionic Framework com Angular** utilizando a arquitetura clássica baseada em **NgModules** (sem componentes standalone), como implementação da avaliação **AV2 — Revisão 2**.

## Objetivo

Construir uma biblioteca interativa dos livros de Harry Potter consumindo a **PotterAPI**, garantindo:

- Disparo exclusivo da requisição HTTP por ação do usuário ao clicar no botão **Buscar Livros** (sem chamadas no `ngOnInit()`).
- Listagem sintética com `*ngFor` exibindo apenas título e ano de publicação (extraído com 4 dígitos a partir de `releaseDate`).
- Card de detalhes interativo com `*ngIf` exibindo capa, título, ano de publicação, quantidade de páginas e descrição ao selecionar um livro da lista.
- Tratamento visual dos estados de carregamento (`ion-spinner`) e erro (`ion-card` com `color="danger"`).

## Tecnologias Utilizadas

- **Ionic Framework** (`@ionic/angular`)
- **Angular** (arquitetura clássica com `NgModule` e `standalone: false`)
- **TypeScript**
- **RxJS** (`Observable`)
- **HttpClientModule** (`@angular/common/http`)
- **PotterAPI**: `GET https://potterapi-fedeperin.vercel.app/en/books`

## Estrutura Principal

```text
src/
└── app/
    ├── models/
    │   └── livro.ts
    ├── services/
    │   └── livros.service.ts
    ├── home/
    │   ├── home.page.ts
    │   ├── home.page.html
    │   └── home.page.scss
    └── app.module.ts
```

## Instalação e Execução

1. Acesse a pasta do projeto e instale as dependências:

```bash
cd biblioteca-potter
npm install
```

2. Execute o servidor de desenvolvimento do Ionic:

```bash
ionic serve
```

## Fluxo de Commits Git

Exemplo de organização semântica de commits para a entrega da avaliação:

```bash
# 1. Criação do modelo de dados
git add src/app/models/livro.ts
git commit -m "feat: adiciona interface Livro para tipagem dos dados da PotterAPI"

# 2. Serviço HTTP e configuração do HttpClientModule
git add src/app/services/livros.service.ts src/app/app.module.ts
git commit -m "feat: implementa LivrosService e registra HttpClientModule no AppModule"

# 3. Página Home (lógica, template e estilização)
git add src/app/home/home.page.ts src/app/home/home.page.html src/app/home/home.page.scss
git commit -m "feat: implementa listagem sintetica, extracao de ano e card de detalhes em HomePage"

# 4. Documentação
git add README.md
git commit -m "docs: documenta objetivo da AV2, tecnologias, execucao e fluxo Git"
```
