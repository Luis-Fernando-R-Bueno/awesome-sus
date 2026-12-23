# Contributing

Thank you for helping improve **Awesome SUS**! This guide explains how to suggest references, how to write each item and what happens after you submit a contribution.

The list itself is written in Brazilian Portuguese, and so is every item you add to it. This guide is in English, like the rest of the project documentation.

Before you start, it helps to know two places:

- [`README.md`](../README.md) is the list. References are added there, and it also holds the [submission checklist](../README.md#como-contribuir).
- [`ABOUT.md`](./ABOUT.md) covers the project's mission, vision and conventions.

## Ways to contribute

| You want to... | Do this |
|---|---|
| Suggest a reference without editing files | Open an **issue** with the **Sugerir uma referência** form. It asks for the name, the official link, the publishing body, the category and why the reference is useful for technology in SUS. |
| Add a reference yourself | Open a **pull request** following the steps below. The pull request template brings the checklist. |
| Report a broken link, a new address or a wrong description | Open an **issue** with the **Corrigir uma referência** form, or a **pull request** with the fix and a source that backs it up. |

## Pull request steps

1. Fork the repository and create a branch for your change.
2. Edit `README.md`, adding a row to the right category's table in the format described below.
3. Go through the [submission checklist](../README.md#como-contribuir).
4. Open the pull request explaining what you added and where the information comes from.
5. Wait for the [automatic link check](#automatic-link-checking). If it reports a problem, fix it or explain it in the pull request.

## Writing an item

Each reference is one row in its category's table, in Portuguese. The columns are Referência (name and link), Descrição (description) and Órgão (publishing body):

```markdown
| [Nome da referência](https://link-oficial) | Descrição objetiva do que é e para que serve. | Órgão que publica |
```

- **Name:** use the official name. If there is an acronym, put it in parentheses, as in `Agência Nacional de Saúde Suplementar (ANS)`.
- **Link:** point to the most specific official page on the subject, not the publishing body's home page. Prefer stable pages over files tied to a version that will be replaced (for example, a dated PDF). Avoid pages that require login.
- **HTTPS:** use `https://` whenever the site supports it. If the site only responds over `http://`, keep `http://`. Changing the address would break the link.
- **Description:** one objective sentence, in Brazilian Portuguese, saying what it is and what it is for. No opinions and no promotional language.
- **Órgão:** who publishes the reference, so it is clear who has the final word on the subject. Write each body the same way across the whole list, in Portuguese:
  - the acronym, when the body is known by it, such as `ANS`, `ANPD`, `CFM`, `CGU`, `CNS` (Conselho Nacional de Saúde) or `OMS`;
  - the full name for ministries, the Presidency and bodies without a well-known acronym, such as `Ministério da Saúde`, `Presidência da República` or `Secretaria de Governo Digital`;
  - when two bodies publish together, both separated by a slash with no spaces, as in `BIREME/OPAS/OMS`;
  - for state and municipal bodies, the acronym followed by the state or the city and state, as in `SES-SP` (Secretaria de Estado da Saúde de São Paulo) or `SMS São Paulo-SP` (Secretaria Municipal da Saúde de São Paulo);
  - for state and municipal laws and decrees, the government that issues them, as in `Governo do Estado de São Paulo` or `Prefeitura de São Paulo-SP`, the same way federal laws use `Presidência da República`.
- **No pipes:** do not use the `|` character inside a cell, because it breaks the table.

### Where to link

Use the same source the list already uses for each type of reference:

| Type of reference | Link to |
|---|---|
| Federal laws, decrees and provisional measures | The compiled text on Planalto (`planalto.gov.br/ccivil_03`) |
| Ministry of Health ordinances and CNS or ANS resolutions | Saúde Legis, in the Ministry of Health virtual library (`bvsms.saude.gov.br/bvs/saudelegis`) |
| CFM resolutions | The CFM norms system (`sistemas.cfm.org.br/normas`) |
| ANVISA resolutions (RDC) | ANVISA's official page about the resolution, such as its Q&A page. The Diário Oficial blocks automated access, so its links cannot be checked. |
| ANPD resolutions | The resolution's page on the ANPD site or, when there is none, the Ministry of Justice digital library (`bibliotecadigital.mj.gov.br`) |
| Systems, portals and public bodies | The system's own address or its official page on gov.br |
| International standards and organizations | The page of the organization that publishes the standard, such as HL7, ISO, SNOMED International or WHO |
| State and municipal laws and norms | The official legislation portal of the state or city, or the page of the health department that publishes the norm |
| State and municipal systems and portals | The system's own address or its page on the official site of the health department |

### Same reference in more than one category

This is allowed, and intentional. Use the same name and the same link, but write the description for how it is used in that category. For example, CADSUS appears under **Cadastros Nacionais** (the registry itself) and **APIs e Integrações** (its web service), with different descriptions.

Repeat a reference whenever it is convenient, that is, whenever someone browsing that category would expect to find it there. Ask yourself: would a reader looking only at this category miss it? If so, add it.

### New category

Open an issue first to discuss the proposal. The list has four fixed groups: the three directions (LGPD e Privacidade, Desenvolvimento de Software and Páginas e Ferramentas Oficiais) and Referências de Apoio. A new category goes inside one of them and is added at the same time to `README.md` (as a level-3 section with its own table and as an entry in the Índice, both in alphabetical order within the group) and to the category list in [`ABOUT.md`](./ABOUT.md#categories). Category names must be unique across the README, and headings have no emojis.

### Community projects

Useful non-official projects, such as tools and libraries built by independent developers, go only in the **Projetos da Comunidade** category, under **Desenvolvimento de Software**. They never go in **Páginas e Ferramentas Oficiais**, even when the subject matches, so that no one mistakes them for official sources. A community project must:

- be directly related to one of the three directions of the list;
- have a working public page;
- use `Projeto independente` in the Órgão column;
- say in the description if it is still in development or requires login.

### State and municipal sources

Official sources from states and cities are accepted, such as systems, portals, norms and tables published by state (SES) and municipal (SMS) health departments. They go only in the **Fontes Estaduais e Municipais** category, under **Páginas e Ferramentas Oficiais**, so that the national categories stay valid for the whole country. For state laws and decrees, link to the official legislation portal of the state, such as the São Paulo Legislative Assembly repository (`al.sp.gov.br/repositorio/legislacao`).

A state or municipal source must:

- be official, published by the state or city government or by one of its bodies;
- be related to one of the three directions of the list, such as a state regulation system, a state billing rule or a state data protection norm for health;
- start the description with where it applies, as in `No estado de São Paulo, ...` or `No município de Curitiba, ...`;
- use the state or municipal body in the Órgão column, following the rule under [Writing an item](#writing-an-item).

Rows in this category are sorted by state (UF) and then by name. When a federal source covers the same subject for the whole country, it comes first in its own category, and the state or municipal source only complements it.

## Radar SUS

The [Radar SUS](../.github/workflows/radar.yml) workflow runs every Monday (and manually, from the **Actions** tab). It opens an issue labeled `radar` with:

- **Ministry of Health news** from the last 8 days about digital health, data, systems, norms or LGPD;
- **new links on official pages** that have no dates, such as the ANPD guides and regulations, SEIDIGI, the SAES/DRAC systems and the PPSI 2.0 files. On the first run, or when the Actions cache expires, it only stores the current links as a baseline.

To review a radar issue:

1. For each item, decide whether it serves one of the three directions of the list. Many news items will not: the keyword filter is broad on purpose, so that nothing important is missed.
2. If it does, add the reference to `README.md` as described in [Writing an item](#writing-an-item). Link to the official page of the tool or norm, never to the news post.
3. Tick the item in the issue, and close the issue when every item has been reviewed.

To change what the radar watches, edit the `KEYWORDS` and `PAGES` lists at the top of [`.github/scripts/radar.mjs`](../.github/scripts/radar.mjs). Each monitored page needs a `match` rule that selects only the links that matter on that page. The script has no dependencies and can be tested locally with `node .github/scripts/radar.mjs`.

## What is not accepted

- Blogs, videos and opinion pieces when official documentation exists on the same subject.
- Product or company pages with a commercial purpose.
- Shortened links or links with tracking parameters.

## Automatic link checking

A GitHub Action ([`.github/workflows/links.yml`](../.github/workflows/links.yml)) uses [lychee](https://lychee.cli.rs/) to test every link in the Markdown files. Its configuration is in [`lychee.toml`](../lychee.toml).

| When it runs | What happens if a link is broken |
|---|---|
| On pull requests and pushes to `main` that change `.md` files, `lychee.toml` or the workflow | The check fails and the report appears in the run summary (you need to be signed in to GitHub to see it). |
| Every Monday at 06:00 Brasília time | It opens an issue labeled `broken-links`, or updates the one already open. |
| Manually, from the **Actions** tab | Same behavior as the weekly run. |

### When the link works but the check fails

Some portals block bots, do not respond to servers outside Brazil, or are unstable (they refuse connections for a while and then come back). If the link opens fine in your browser:

1. Add a regular expression for the address to the `exclude` list in [`lychee.toml`](../lychee.toml).
2. Write a comment above it explaining why the site was excluded.
3. Exclude only what is needed (the domain or the page), never a broad pattern.

Excluded addresses are no longer checked automatically. When you edit a reference that points to one of them, open the link in your browser to confirm it still works.

### Running the check locally

With [lychee installed](https://lychee.cli.rs/guides/getting-started/), run from the repository root:

```bash
lychee --config lychee.toml './**/*.md'
```

## License

By contributing, you agree that your contribution will be distributed under the project's [MIT license](../LICENSE).
