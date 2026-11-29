# PotterApp — Biblioteca de Livros de Harry Potter (AV2 — Revisão 2)

Aplicação desenvolvida em **Ionic Framework + Angular** utilizando a arquitetura clássica baseada em **NgModules** (`standalone: false`), criada para a avaliação **AV2 — Revisão 2**.

O aplicativo consome a **PotterAPI** para listar os livros da saga Harry Potter sob demanda e exibir os detalhes de cada obra de forma interativa.

---

## Objetivo da Avaliação

Demonstrar o domínio de consumo de APIs REST em Angular/Ionic com arquitetura modular clássica, controle explícito de estados de interface (carregamento, sucesso, erro) e manipulação de strings em TypeScript.

### Requisitos Atendidos

- **Arquitetura clássica (`NgModules`):** Componentes configurados com `standalone: false` (`AppComponent` e `HomePage`) e `HttpClientModule` importado em [`AppModule`](biblioteca-potter/src/app/app.module.ts).
- **Disparo exclusivo por botão:** Nenhuma requisição HTTP é feita no `ngOnInit()`. A busca só ocorre ao clicar no botão **Buscar Livros**.
- **Listagem sintética (`*ngFor`):** A lista `ion-list` exibe exclusivamente o **título** (`title`) e o **ano de publicação**.
- **Extração do ano:** Método `extrairAno(releaseDate)` em TypeScript extrai apenas os 4 dígitos do ano a partir da string retornada pela API.
- **Card de detalhes interativo (`*ngIf`):** Permanece oculto até o toque em um livro da lista; ao selecionar um livro, exibe **capa** (`cover`), **título**, **ano de publicação**, **quantidade de páginas** (`pages`) e **sinopse/descrição** (`description`), atualizando dinamicamente ao trocar de item.
- **Tratamento de estados:** Exibe `ion-spinner` durante a requisição e `ion-card color="danger"` com mensagem amigável em caso de falha.

---

## Tecnologias Utilizadas

- **Ionic Framework** (`@ionic/angular` 9)
- **Angular** (`22.3.0` — `NgModules`, `HttpClientModule`, `ChangeDetectorRef`)
- **TypeScript** (`~6.0.0`)
- **RxJS** (`Observable`)
- **Vitest** (`ng test` para testes unitários)
- **PotterAPI:** `GET https://potterapi-fedeperin.vercel.app/en/books`

---

## Estrutura do Projeto

O projeto Ionic completo está localizado na subpasta [`biblioteca-potter/`](biblioteca-potter):

```text
PotterApp/
├── README.md
└── biblioteca-potter/
    ├── angular.json
    ├── package.json
    ├── README.md
    └── src/
        └── app/
            ├── models/
            │   └── livro.ts
            ├── services/
            │   └── livros.service.ts
            ├── home/
            │   ├── home.module.ts
            │   ├── home.page.ts
            │   ├── home.page.html
            │   ├── home.page.scss
            │   └── home.page.spec.ts
            ├── app.component.ts
            └── app.module.ts
```

---

## Instalação e Execução

1. Clone o repositório e acesse a pasta do aplicativo Ionic:

```bash
git clone https://github.com/LuizEduardoVinhas/PotterApp.git
cd PotterApp/biblioteca-potter
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
ionic serve
```

---

## Build e Testes Automatizados

Dentro da pasta `biblioteca-potter/`:

```bash
# Build de produção
npm run build

# Testes unitários (Vitest)
npm test -- --watch=false
```

---

## Fluxo de Commits Git

```bash
git status
git add .
git commit -m "feat: finaliza projeto da av2 revisao 2 com potterapi"
git push -u origin main
```
