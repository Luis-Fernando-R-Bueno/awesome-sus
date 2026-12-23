# About the Project

## Identity

`awesome-sus` is an open source technical library about technology for SUS (Sistema Único de Saúde, Brazil's public health system).

The project is not a system, a SaaS product, a web application or just a collection of links. Its purpose is to organize reliable technical knowledge that supports building, integrating and operating software for SUS: data protection, systems integration, interoperability, security, hospital billing and the official SUS systems.

The list grows in three directions, in this order of priority:

1. **LGPD and privacy:** laws, ANPD regulations and guides for handling personal and sensitive health data in SUS.
2. **Software development:** APIs, interoperability standards, terminologies, digital signatures and the rules that apply to software integrated with SUS.
3. **Official pages and tools:** the systems, registries, tables and lookups used day to day in SUS, such as SIGTAP, CNES and the RNDS.

Everything else (general health legislation, public bodies, information security, AI, research, funding and supplementary health) is kept as supporting references. They give context to the three directions and grow more slowly. Supplementary health (private health plans, ANS and the TISS standard) stays only as a supporting category, for hospitals and providers that serve both SUS and health plans.

## Current Model

The project structure was simplified to avoid unnecessary navigation.

The main content lives directly in the root `README.md`, following the format of a curated awesome list.

## Structure

```text
awesome-sus/
├── README.md              the list: header, index, categories, how to contribute, project status and author
├── LICENSE                MIT license
├── lychee.toml            configuration for the automatic link check
├── assets/
│   └── banner.svg         animated illustration shown at the top of the README
├── docs/
│   ├── ABOUT.md           identity, mission, vision and project conventions
│   └── CONTRIBUTING.md    contribution steps, writing rules and link checking
└── .github/
    ├── ISSUE_TEMPLATE/
    │   ├── nova-referencia.yml       issue form to suggest a reference
    │   ├── corrigir-referencia.yml   issue form to report a broken link or a wrong description
    │   └── config.yml                link to the contribution guide on the new issue page
    ├── pull_request_template.md      checklist shown when opening a pull request
    ├── scripts/
    │   └── radar.mjs                 Radar SUS script: looks for new official tools, norms and guides
    └── workflows/
        ├── links.yml      link check on pushes, pull requests and once a week
        └── radar.yml      Radar SUS: weekly issue with news from official sources
```

## README Layout

The layout is based on [awesome-repos](https://github.com/pawelborkar/awesome-repos). `README.md` follows this order (section names as they appear in the README):

1. Header: a centered block with the title (starting with 🩺), an italic tagline, a row of tag-style links (index, how to contribute, about), the badges and the banner illustration (`assets/banner.svg`).
2. Índice (index): a nested bulleted list linking to every group and, under it, to each of its categories.
3. The four groups, as level-2 headings in the order below. Each group starts with a horizontal rule (`---`) followed by a centered block (an HTML `<div align="center">`) with the heading and an italic one-line description, so groups stand out from the left-aligned categories. A horizontal rule also separates the last group from Como contribuir. Inside each group, the categories are level-3 headings in alphabetical order. Each category has a table with the columns Referência, Descrição and Órgão, followed by a link back to the index.
4. Como contribuir: the row format, the submission checklist and a link to [`CONTRIBUTING.md`](./CONTRIBUTING.md).
5. Estado do projeto (project status) and Autor (author).

## Categories

Groups and category names are listed exactly as they appear in the README. Groups follow the priority of the three directions, and categories are in alphabetical order inside each group:

1. **LGPD e Privacidade**
   - Guias de Proteção de Dados
   - Leis e Regulamentos de Proteção de Dados
2. **Desenvolvimento de Software**
   - APIs e Integrações
   - Assinatura e Certificação Digital
   - Desenvolvimento Seguro e Acessível
   - Padrões de Interoperabilidade
   - Projetos da Comunidade
   - Regulação de Software em Saúde
   - Terminologias e Classificações
3. **Páginas e Ferramentas Oficiais**
   - Atenção Primária, Regulação e Vigilância
   - Cadastros Nacionais
   - Dados Abertos e Painéis
   - Faturamento do SUS
   - Fontes Estaduais e Municipais
   - Medicamentos e Assistência Farmacêutica
4. **Referências de Apoio**
   - Canais de Novidades
   - Compliance e Transparência
   - Financeiro
   - Inteligência Artificial
   - Legislação em Saúde
   - Órgãos Oficiais
   - Pesquisa
   - Saúde Suplementar
   - Segurança da Informação

Category names must be unique across the whole README, because each one becomes a link anchor. A new category is added at the same time to the README (as a section inside its group and as an entry in the Índice, both in alphabetical order) and to the list above. New groups are not created: a reference that does not fit the three directions goes under Referências de Apoio.

## Mission

Build the largest open source knowledge base about technology for SUS, prioritizing official sources, clear documentation, standardization and ease of maintenance.

## Vision

Be an open reference for developers, students, researchers, IT professionals, health managers, hospitals, clinics and organizations that build or operate technology for SUS.

## Conventions

- The list (`README.md`) is written in Brazilian Portuguese. Project documentation in `docs/` is written in English, with English file names. The issue forms and the pull request template are in Brazilian Portuguese, because contributors write the list items in Portuguese.
- Plain Markdown, except for the centered README header (an HTML `<div>`), the centered group headings, the author block and the centered closing line.
- Consistent headings, with no emojis. The only emojis in the README are the 🩺 at the start of the main title and the heart in the closing line.
- Each reference is one row in its category's table, in Portuguese, with name and URL, description and publishing body:

```markdown
| [Nome da referência](https://link-oficial) | Descrição objetiva do que é e para que serve. | Órgão que publica |
```

- The same reference may appear in more than one category whenever that is convenient for the reader, with a description focused on that use.
- Each publishing body is written the same way in every row (acronym or full name), following the rule under "Writing an item" in [`CONTRIBUTING.md`](./CONTRIBUTING.md#writing-an-item).
- Official sources come before blogs, videos or opinion pieces. Besides Brazilian public bodies (federal, state and municipal) and professional councils, the list accepts recognized international standards bodies and organizations (such as HL7, ISO, SNOMED International and WHO) and reference scientific libraries (such as SciELO and BVS). The only exception is the **Projetos da Comunidade** category, which lists useful non-official projects under a notice that they do not replace official sources. Its rows use `Projeto independente` in the Órgão column. State and municipal sources are official and accepted, but they go only in the **Fontes Estaduais e Municipais** category, as described under "State and municipal sources" in [`CONTRIBUTING.md`](./CONTRIBUTING.md#state-and-municipal-sources).
- Each type of reference links to a standard source (Planalto for laws, Saúde Legis for Ministry of Health ordinances, and so on), as listed under "Where to link" in [`CONTRIBUTING.md`](./CONTRIBUTING.md#where-to-link).

## Keeping Up to Date

New SUS tools and rules appear all the time, and many of them are only announced in news posts. The list keeps up in two ways:

- **Radar SUS** ([`.github/workflows/radar.yml`](../.github/workflows/radar.yml)): every Monday it reads the Ministry of Health news of the last 8 days and keeps those about digital health, data, systems, norms and LGPD. It also compares the links on official pages without dates (ANPD guides and regulations, SEIDIGI, SAES/DRAC systems and PPSI 2.0 files) with the previous run. When it finds something, it opens an issue labeled `radar`. Nothing is added to the README automatically: each item is checked by a person, as described under "Radar SUS" in [`CONTRIBUTING.md`](./CONTRIBUTING.md#radar-sus).
- **Canais de Novidades**: a category in the README with the official channels where news is published, so readers can follow them too.

## Direction

The README must remain the main entry point. If the content grows too large, it should only be split into separate files when that brings a real gain in maintenance and navigation.
