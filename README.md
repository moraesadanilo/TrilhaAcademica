# Trilha Acadêmica

Sistema de apoio à matrícula e recomendação de disciplinas baseado em learning analytics e análise de histórico acadêmico para estudantes da Universidade Federal do Rio Grande do Norte (UFRN).

> Este repositório contém o protótipo interativo da interface web (desenvolvido no Figma Make) e consolida a documentação de requisitos levantada durante a disciplina de Levantamento e Modelagem de Requisitos no semestre de 2026.1.

## Problema

Muitos estudantes universitários enfrentam dificuldades na escolha de disciplinas durante os períodos de matrícula e rematrícula, especialmente em relação a conhecimentos prévios exigidos na prática pelos docentes, mas nem sempre formalizados no SIGAA. Ferramentas existentes, como o Portal da Disciplina, dependem de atualização manual e frequentemente encontram-se desatualizadas.

## Objetivo

O **Trilha Acadêmica** propõe uma solução centralizada e mais automatizada para:
- Auxiliar alunos na escolha de disciplinas com base no histórico acadêmico e no desempenho agregado de turmas anteriores.
- Evidenciar relações entre conteúdos, pré-requisitos obrigatórios e pré-requisitos recomendados.
- Direcionar a escolha de disciplinas de acordo com as subáreas de atuação que o estudante almeja seguir.


## Público-alvo

Aluno universitário em fase de matrícula em busca de orientação para tomar decisões mais adequadas a respeito de quais disciplinas cursar, orientada a uma área profissinal escolhida, bem como evitar se matricular em disciplinas que necessitem de conhecimento prévio não especificado nas ferramentas oficiais da universidade.


## Funcionalidades do protótipo

**Sem login**
- Consultar disciplinas, com pré-requisitos, professores, áreas profissionais e métricas.

**Com login (simulado)**
- Consultar disciplinas e professores.
- Importar o histórico acadêmico (demonstração).
- Receber recomendações de matrícula por área de atuação, desempenho em disciplinas correlatas ou progresso na grade.
- Favoritar disciplinas recomendadas e vê-las no perfil.

## Levantamento de requisitos

**Técnicas utilizadas:**
- Entrevista (Realizada de forma presencial às 19h:00min do dia 27 de abril de 2026, no Instituto Metrópole Digital).
- Questionário (Preencido em 03 de junho de 2026).

### Requisitos funcionais

- **RF1 — Obter recomendações:** mediante identificação do aluno e análise do histórico (via preenchimento manual ou futura integração com o SIGAA), o sistema recomenda disciplinas compatíveis com justificativa da recomendação (ex.: êxito em matérias correlatas), priorizando a recuperação de reprovações pendentes.
- **RF2 — Buscar uma disciplina:** permite pesquisar disciplinas para consultar pré-requisitos obrigatórios e recomendados, ementa, objetivos, docentes e taxa de reprovação.
- **RF3 — Informar conteúdo e objetivo:** exibe ementa e objetivos tanto na busca quanto nas recomendações.
- **RF4 — Analisar alunos anteriores:** apresenta as disciplinas mais recomendadas com base no desempenho agregado e anonimizado de ex-alunos.
- **RF5 — Filtragem por Subárea de Interesse:** permite ao estudante indicar a subárea ou trilha em que deseja atuar (ex.: Desenvolvimento de Software, Ciência de Dados, Redes), filtrando e direcionando as recomendações de disciplinas para o seu objetivo profissional.

### Requisitos não funcionais

- **RNF1 — Segurança e Privacidade (LGPD):** dados estatísticos de turmas e ex-alunos são utilizados de forma agregada e anonimizada, sem identificação individual.
- **RNF2 — Desempenho:** processamento rápido das recomendações e análises históricas.
- **RNF3 — Disponibilidade:** disponibilidade de 99%, especialmente nos períodos de matrícula e rematrícula.
- **RNF4 — Usabilidade:** interface responsiva para desktops e dispositivos móveis.
- **RNF5 — Atualização de Dados:** sincronização com dados abertos/oficiais da UFRN (SIGAA) ao menos uma vez por semestre letivo.

### Regras de negócio

- **RN1 — Disciplinas não ofertadas:** disciplinas que não foram oferecidas nos últimos 4 anos não são exibidas no sistema.
- **RN2 — Vínculos:** caso o estudante possua mais de uma matrícula, apenas o histórico da matrícula informada é considerado.
- **RN3 — Disciplinas já cursadas:** disciplinas concluídas são sinalizadas como já cursadas.
- **Aviso de oferta:** sem integração em tempo real com o SIGAA, as recomendações exibem um aviso orientando o aluno a verificar a disponibilidade de turmas no sistema oficial.

## Tecnologias

React, TypeScript, Vite e Tailwind CSS. O projeto foi exportado do Figma Make e inclui componentes [shadcn/ui](https://ui.shadcn.com/).

## Como executar

É necessário ter o [Node.js] (https://nodejs.org) instalado (testado com a versão 22).

```bash
npm install
npm run dev
```

Acesse `http://localhost:8443`.

Para gerar a versão de publicação, use `npm run build`. Os arquivos são criados na pasta `dist`.

## Observações

- Os dados exibidos atualmente no protótipo (src/app/components/data.ts) são estáticos/mockados para fins de validação de interface e fluxo de navegação.
- Não há autenticação real: qualquer usuário e senha preenchidos dão acesso. 
- Os dados são de demonstração e ficam no próprio código. Não há banco de dados nem integração com o SIGAA.
- Os favoritos ficam salvos apenas no navegador.


## Links

- **Protótipo no Figma:** (https://ring-serifs-46855549.figma.site)

## Estrutura do Projeto

```text
.
├── .figma/                     # Configurações e scripts do Figma Make
├── guidelines/                 # Diretrizes do projeto (Guidelines.md)
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── ui/             # Componentes base (shadcn/ui)
│   │   │   ├── figma/          # Utilitários de imagem (ImageWithFallback)
│   │   │   ├── AppHeader.tsx
│   │   │   ├── DashboardA.tsx
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── MetricsScreen.tsx
│   │   │   ├── ProfessorDetail.tsx
│   │   │   ├── ProfessorSearch.tsx
│   │   │   ├── ProfileScreen.tsx
│   │   │   ├── RecommendationScreen.tsx
│   │   │   ├── SubjectDetailA.tsx
│   │   │   ├── SubjectDetailB.tsx
│   │   │   ├── SubjectProfessors.tsx
│   │   │   ├── SubjectSearch.tsx
│   │   │   ├── data.ts         # Dados mockados do protótipo
│   │   │   └── useFavorites.ts # Hook de gerenciamento de favoritos
│   │   └── App.tsx             # Componente raiz e navegação
│   ├── styles/                 # Estilos globais, fontes e tema Tailwind
│   └── main.tsx                # Ponto de entrada da aplicação
├── index.html
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── vite.config.ts

```

## Stakeholders
- Analista de Requisitos: Danilo Araújo de Moraes.
- Clientes: Fábio Félix Rodrigues e Glauco Sales Paiva Virginio.
- Docente Orientadora: Profa. Isabel Dillmann Nunes — IMD/UFRN.

## Créditos

- Componentes [shadcn/ui](https://ui.shadcn.com/), sob [licença MIT](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md).
- Fotos do [Unsplash](https://unsplash.com), sob a [licença Unsplash](https://unsplash.com/license).
