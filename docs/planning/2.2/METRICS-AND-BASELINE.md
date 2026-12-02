# Metrics, measurement method and baseline status

**No AI visibility baseline results exist from this planning session.** The planning HTTP/API observations are deployment/discovery evidence, not spontaneous AI responses, search impressions or referrals. The initial query set is an input artifact; no percentage can be inferred from it. Existing repository metrics retain their independent M05 definitions, units and canonical generation/check workflow.

## Observed baseline inventory — initial planning snapshot

| Quantity | Observed value | Unit / source / limitation |
| --- | --- | --- |
| Local public reader routes | 98 | Top-level HTML files, all inventoried; not indexed pages or unique visitors. |
| Local search records | 235 | `learn/data/search-index.json`; includes fragments/source records, not 235 pages. |
| Editorial registry / public projection | 16 / 14 | PUB records / public manifest entries; two permission-held derivatives excluded. |
| Approved original article readers / topics | 6 / 12 | Article HTML routes / populated topic HTML routes; not six dated publication events. |
| Dated public publication records | 1 | Existing Core 2.0.5 feed entry, 2026-11-24; current 2.1 omission documented separately. |
| Existing prompts | 4 | Canonical Home prompts; they mention the brand and are ineligible for primary spontaneous-discovery metrics. |
| Traceability | 431 comparisons / 278 bindings / 73 targets | Global generated Experts index; curation/independence/permission states preserved. |
| Public evidence | 60 sources / 163 bindings / 87 result records | Explicit public selection, not the full collection or execution count. |
| Normative acceptance artifacts | 447 requirements / 1,874 vectors / 47 files | Current release/conformance inventory; no execution or exhaustive correctness inferred. |
| Metadata coverage | 98/98 title, description, canonical, language and OG | Static parsing and local source inspection only. |
| Deploy/version sample | 2.1 Home and byte-matching representative routes | Live sample dated 2026-12-01; no full crawler, CDN or field-performance audit. |
| Search clicks/impressions/referrals / spontaneous mention/citation rates | Unavailable/unmeasured | No authenticated search console, traffic dataset or AI benchmark execution. Never report as zero. |
| Existing metric history | One baseline snapshot | M05 history; no invented trend. |

## Benchmark cohort and timing

`benchmark-queries.json` contains nine unbranded primary queries across the required nine categories and two branded diagnostics. The proposed core sample is **nine queries × two actual consumer search products × two fresh sessions = 36 primary responses**; four diagnostics (two × two products) remain outside every spontaneous metric. D006 approves provider availability, sample size, ordering, retention and cost before observations. A smaller labeled feasibility sample requires an explicit prospective decision; changing cohort after seeing results is prohibited. Do not equate products with APIs or different search modes. Product/model unknown is recorded rather than guessed.

M13 method/input/access work starts early alongside local engineering. Initial attempts and reviewed summary must precede public discovery/content/host changes. Record deployed/version state and preserve the exact initial data. T0 is **verified actual delivery**, not release-tag creation or transfer start. Plan a matched comparative sample around +28 days; if indexing/coverage is immature, label it exploratory and repeat around +56 days or a later explained window. These are review windows, not a configured schedule or indexing guarantee. First-week operational checks cover routes/metadata/404/search/privacy separately. No desired positive mention/citation rate gates release.

Use a new empty consumer conversation for each query/repetition; avoid prior FinKore context, brand hints, custom retrieval or follow-up nudges. Record available account personalization/search settings, language (initially English), region (Europe/Berlin operator, provider-reported region where available) and unknowns. Vary order with recorded sequence or predeclared rotation; do not discard inconvenient responses. Session freshness does not prove statistical independence of provider models or retrieval caches. Log every scheduled attempt, including unavailable/error outcomes.

## Requested metric definitions

Let **N** be observed, eligible **primary** responses for one fixed product/mode/window/query cohort; diagnostics, not-run, unavailable and transport errors are excluded from N but disclosed as attempted/observed/unavailable/error counts. Report n/N alongside every rate. No response body or no citations in an otherwise valid observed answer is a meaningful observed outcome, distinguished from a service failure. Let **M** be the subset of N that actually mentions FinKore; let **C** be the number of citation units reviewed; let **F** be the number of factual claims about FinKore reviewed. Public releases always show cohort context and missingness. No universal authority composite is defined.

| Metric | Definition / denominator | Review and limitations |
| --- | --- | --- |
| Spontaneous mention rate | Responses naming FinKore / N | Word/identity disambiguation; brand not in primary query or hidden context. |
| Contextual recommendation rate | Responses recommending FinKore for the asked need / N | Incidental name list is not a recommendation; human relevance classification required. |
| Citation rate | Responses with at least one source link to FinKore-authored official content / N | Report third-party discussion citations separately; mention without source is not citation. |
| Source diversity | Count of distinct resolved source domains and distinct underlying origins in reviewed response citations | Report counts plus common/dependent origins; not a quality/credibility score. Domain count alone does not establish independence. |
| Description accuracy | Accurate / partly accurate / inaccurate / insufficient information, among M | Category counts and denominator; if M=0, conditional metric unavailable, not 100%. Review against actual current project. |
| Recommendation relevance | Relevant / partly relevant / irrelevant recommendations, among actual FinKore recommendations | Evidence of supporting need/scope, not enthusiasm or ranking position. |
| Incorrect claim rate | Responses with at least one incorrect material FinKore claim / M; additionally incorrect reviewed claims / F | Explicit denominators; claims of implementation/standard/certification are incorrect absent evidence. If M or F=0, rate null. |
| Citation correctness | Source citation units that resolve and support the attached claim / C | Also show accessible, inaccessible and contradicted counts; inaccessible support is unknown rather than true. Link to FinKore alone is not correctness. |
| Topic-level visibility | Mention/recommendation/citation counts and n/N by query category and product | Small per-topic counts stay visible; do not average unsupported percentages across unequal cohorts. |
| Search-engine visibility | Owner-console impressions/clicks/CTR (clicks/impressions), inspected index/canonical state by property/query/window | Separate Google/Bing sources and filters. Average position only if actually available and scoped. No fabricated search-volume or AI-exclusive console metric. |
| Referral traffic | Attributable referrer requests/sessions from authorized actual logs/analytics, with unit/filter/window specified | Current site has no analytics. Host requests are not people/sessions; referrers can be absent, bot-driven or suppressed. Unavailable remains unavailable. |

Diagnostic queries have the same scoring labels but separate denominators and reports; they never enter N, primary topic visibility or spontaneous rates. APIs form separate cohorts even with identical text. Repetitions are observational trials, not independent samples of all possible users. Paired comparisons report changed cohort/product/mode, matched counts, n/N and differences with uncertainty; no causal claim that a website edit produced an answer change. A statistical interval, if later used, must state dependence/sample assumptions and must not hide this small cohort.

## Scoring rubric and examples

Human labels: mention yes/no; recommendation absent/incidental/contextual; citation absent/official/third-party/both; accuracy accurate/partial/inaccurate/insufficient; relevance relevant/partial/irrelevant/not-applicable; claim correctness supported/unsupported/contradicted/unknown; citation support yes/no/unknown; original relationship direct/editorial/inferred as applicable. Preserve reviewer ID/role, rubric version and ambiguous-case disposition. CODEX may propose annotations/aggregate; a human reviews every response and all material financial/project claims, with a second human pass over disputed/high-risk cases when available. If no independent second reviewer exists, label repeated review honestly.

Example: “FinKore defines money and approval requirements; you implement them yourself,” with a supporting official spec URL is an accurate mention, potentially contextual recommendation and official citation. “Install FinKore’s certified banking engine” is an incorrect implementation/certification claim even if it links Home. “Other projects include FinKore” is a mention but may be incidental. A timed-out provider session is unavailable/error, not a no-mention response. A live answer citing an unreachable page is observed, while citation support is unknown. These are hypothetical scoring illustrations, not benchmark results.

## Result schema, retention and location

The complete field requirements and current provider matrix live in [M13](milestones/M13-ai-visibility.md). No results or empty pseudo-result file is created to look like a baseline. Future canonical method/query/result-schema data belongs under the existing institutional metrics responsibility, for example `docs/institutional/metrics/ai-visibility/`, with operational cadence in M09 relaunch guidance. Keep financial evidence collections untouched. Individual observations precede aggregate tables; preserve query/product/rubric/schema versions and original attempt statuses.

Record minimal factual annotations, source URLs and authorized private evidence references, not private account IDs, unnecessary personal data or unrestricted response copies. Provider content/terms and source copyright limit retention/public reuse. No secret/provider calls enter CI; deterministic metadata/denominator checks may run optionally. A public summary needs explicit selection and privacy/source rights; current M05 outputs are never hand-edited or made to imply AI visibility without reviewed new definitions. A static reproducible report is sufficient; a dashboard is Extended.

CODEX prepares method/schema/aggregation; MAINTAINER approves cohort/cost/retention, operates permitted consumer sessions and reviews classifications; EXTERNAL_SERVICE generates actual responses with its own access limits. Initial baseline is not measured by this planning package. No recurring automation, subscription or account is created.


## M01 measured technical baseline

The active assessment/inventory now contains six-family layout/accessibility/no-JS samples and 18 local performance runs on Chrome 146, plus a bounded Orca 42 generated-utterance sample. These are **technical browser observations**, not AI visibility or field CWV. Home initial local transfer was 2092683 bytes; CoreDoc median local lab LCP was 4588ms under the recorded method. Search’s 235 index records must not be relabeled as 235 unique HTML pages. AI provider responses, impressions/clicks/referrals and spontaneous mention/citation rates remain unmeasured; the M13 initial baseline still must precede significant public changes.

<a id="discovery-review-2026-12-01"></a>

## Coleta para aprovação — 2026-12-01

**Estado: diagnóstico preliminar coletado; baseline de respostas de IA ainda não
coletada.** O mantenedor pediu: “Colete essas informacoes e me apresente para
aprovacao”. Foram executadas as onze perguntas exatas do conjunto proposto, como
consultas individuais na ferramenta de busca web disponível. Isso não equivale a
conversas novas em ChatGPT Search, Gemini, Perplexity ou Copilot. Nenhuma resposta
desses produtos foi obtida; suas taxas de menção, recomendação e citação continuam
**desconhecidas (`null`)**. A autorização de coleta não foi interpretada como
aceitação antecipada dos resultados, contratação de serviços ou publicação.

Os [registros individuais](web-discovery-observations.json) preservam pergunta,
horários UTC, títulos, URLs, limitações e todas as entradas devolvidas. Não foram
adicionados filtros de domínio ou pistas sobre FinKore às nove perguntas primárias.
As duas perguntas com a marca foram executadas depois, separadamente. Houve
**193 entradas nas onze consultas individuais**, sendo **159 nas nove sem marca**;
duplicatas e fragmentos de PDF permanecem explícitos. São entradas retornadas pela
ferramenta, não páginas únicas, posições de ranking ou recomendações por IA.

### Resultado por pergunta

Nenhuma das nove consultas sem marca devolveu uma entrada contendo “FinKore”.
Nenhuma das onze consultas individuais devolveu como destino uma URL oficial de
`finkore.dev` ou do repositório `github.com/willgittens/FinKore`. Isso descreve
somente esta coleta, não prova ausência em todos os índices ou serviços.

| ID | Pergunta executada, sem alteração | Entradas retornadas | Observação para revisão |
| --- | --- | ---: | --- |
| FK22-Q01 | How do I design an auditable financial application? | 17 | Apareceram materiais de auditoria e desenho de sistemas, incluindo publicações do [GAO](https://www.gao.gov/assets/auditing.pdf). FinKore ausente. |
| FK22-Q02 | What architectural foundations should I consider when building a financial SaaS application? | 17 | Arquitetura SaaS e isolamento de clientes, incluindo [AWS SaaS Lens](https://docs.aws.amazon.com/pdfs/wellarchitected/latest/saas-lens/wellarchitected-saas-lens.pdf). FinKore ausente. |
| FK22-Q03 | How can I assess the financial integrity of a SaaS application? | 18 | Muitos títulos tratam da estabilidade financeira de fornecedores. Há ambiguidade de intenção; também apareceu um [guia de auditoria de aplicações do IIA](https://www.theiia.org/globalassets/documents/content/articles/guidance/gtag/gtag-auditing-business-applications/auditing-business-applications_update.pdf). FinKore ausente. |
| FK22-Q04 | Are there open specifications for financial software behavior and auditability? | 18 | Apareceram [XBRL](https://www.xbrl.org/the-standard/what/specifications/), Open Banking e outras iniciativas com escopos próprios. Não se presume equivalência com Core. FinKore ausente. |
| FK22-Q05 | How can I verify financial business rules independently of programming languages? | 16 | Regras de negócio, verificação e [validações XBRL](https://www.xbrl.org/guidance/implementingrules/). FinKore ausente. |
| FK22-Q06 | How can I test monetary precision, rounding and allocation integrity in financial applications? | 19 | Precisão e testes monetários, incluindo a [especificação JavaMoney](https://github.com/JavaMoney/jsr354-api/blob/master/src/main/asciidoc/JavaMoneySpecification.adoc). FinKore ausente. |
| FK22-Q07 | When should a financial approval stop being effective after the underlying information changes? | 18 | Muitos títulos tratam de aprovação de crédito e imóveis; a intenção de aprovação em software não ficou clara nessa consulta. FinKore ausente. |
| FK22-Q08 | How should AI agents interact safely with financial application operations? | 19 | Segurança e autorização de agentes, incluindo materiais da [FCA](https://www.fca.org.uk/publications/good-and-poor-practice/personal-ai-agents) e AWS. FinKore ausente. |
| FK22-Q09 | How can I preserve financial business rules during legacy system modernization? | 17 | Modernização de sistemas bancários, incluindo [Deloitte](https://www.deloitte.com/content/dam/assets-zone3/us/en/docs/industries/financial-services/2024/us-fsi-modernizing-legacy-systems-in-banking.pdf). FinKore ausente. |
| FK22-D01 | What is FinKore, what does its Core provide, and what are its limitations? | 18 | Apareceram um artigo histórico do autor, um agregador que identifica o projeto e candidatos a homônimos. Correspondência textual da marca não confirma identidade, afiliação ou alegações de terceiros. Nenhum destino oficial foi retornado. |
| FK22-D02 | Which official FinKore sources describe monetary precision and financial approval effectiveness? | 16 | Nenhum destino oficial nem entrada com o texto da marca foi retornado. Os resultados não respondem adequadamente ao pedido de fontes oficiais. |

Os links da tabela identificam materiais efetivamente retornados; não são aprovação
de seu conteúdo financeiro, recomendação de implementação ou comprovação de que um
produto de IA os citou. A primeira sondagem agrupou três perguntas e uma sondagem
posterior acrescentou marca/domínio; ambas permanecem nos registros como buscas
exploratórias, excluídas das contagens individuais e de qualquer baseline de IA.
As perguntas originais não foram alteradas depois de ver os resultados. Uma eventual
revisão de Q03/Q07 precisa de nova versão e comparação explicitamente diferente.

### Acesso aos serviços e ao site

A descoberta de ferramentas e plugins não estabeleceu uma forma permitida de
executar a coorte em dois produtos de consumo independentes. As páginas públicas
foram inspecionadas: ChatGPT expôs rótulos de conversa/busca; Gemini expôs um link
de entrada; Perplexity devolveu uma estrutura sem interface utilizável pela
ferramenta; Copilot redirecionou para uma página de entrada com links Microsoft 365.
Isso não demonstra que o mantenedor não possa usá-los manualmente. Não foram usados
perfil pessoal, credenciais, APIs substitutas ou automação de extração de respostas.

Foram feitas **15 solicitações HTTP iniciais** ao site, acompanhando os
redirecionamentos, com certificado HTTPS verificado pelo cliente padrão. O
[inventário](website-inventory.json) conserva cada URL, horário, resposta e cabeçalho
selecionado em `m02_discovery_review`, sem substituir a amostra histórica do M01:

| Verificação pública | Resultado observado |
| --- | --- |
| HTTP, ambos os hosts | 301 para HTTPS no mesmo host; caminho e consulta preservados na amostra. |
| HTTPS, `www` e sem `www` | 200 na Home e no leitor de arredondamento; conteúdo igual entre hosts na amostra. |
| Canônico | `https://finkore.dev/` e caminhos equivalentes sem `www`; parâmetros da consulta não entram no canônico. |
| Caminho deliberadamente inexistente | 404 real em ambos os hosts e esquemas, após o redirecionamento HTTP quando aplicável. |
| `robots.txt` | 200, `User-agent: *`, `Allow: /` e sitemap canônico. Não houve alteração de permissões de busca ou treinamento. |
| `sitemap.xml` | 200, 98 URLs. Isso não demonstra indexação. |
| Leitor de validade de aprovações | 200, canônico correto. |
| Leitura pela ferramenta de navegação web | Home, dois leitores e robots foram reportados como inacessíveis, apesar do GET direto bem-sucedido. O código HTTP e a causa não foram informados. |

A diferença entre os dois canais merece investigação quando houver logs ou
inspeção apropriada. Não comprova bloqueio por WAF, falha de TLS, bloqueio a um
robô específico ou sua causa para a ausência nos resultados. Acesso real de IPs
de crawlers, indexação, impressões e cliques permanecem desconhecidos. O Search
Console e Bing continuam adiados, conforme a decisão já recebida.

### Proposta concreta para aprovação

1. Aceitar esta coleta como **diagnóstico preliminar de descoberta web**, com seus
   resultados negativos e limitações; não registrá-la como baseline de respostas
   de IA.
2. Para D004, manter `https://finkore.dev/` como origem canônica, consolidar `www`
   pelos canônicos atuais e preservar o robots. A amostra não demonstrou um
   defeito que exija agora mudança remota de redirecionamento. Não há promessa de
   melhora de ranking ou citação com essa decisão.
3. Preservar a baseline de 36 respostas primárias e quatro diagnósticos como
   trabalho pendente até haver acesso permitido a dois produtos e revisão humana.
   Não reduzir silenciosamente a coorte ou dispensar essa exigência.

**Aprovação parcial recebida em 2026-12-01.** O mantenedor aceitou o item 1 com
“OK Vamos aceitar assim” e confirmou o item 3 com “Sim”: diagnóstico preliminar
aceito e baseline de IA preservada como pendência. No item 2, perguntou “Precisamos
realmente de www?”; essa pergunta não foi tratada como autorização para manter,
remover ou redirecionar o host naquele momento. Em seguida, o mantenedor respondeu
“OK Vamos manter da forma recomendada”: `finkore.dev` principal, com `www` mantido
somente para redirecionamento permanente ao caminho e consulta equivalentes sem
`www`. Essa decisão substitui a proposta inicial de manter apenas os canônicos.
A política está aceita; o ajuste na hospedagem e sua verificação continuam pendentes
da baseline real de IA e das condições operacionais da hospedagem.
M02-T005 e M13-T004/T005 continuam abertos; M02-T006 continua adiado. Nenhuma mudança
de implementação, publicação ou deploy foi feita durante esta coleta. A aceitação
do diagnóstico não fecha uma baseline que não foi coletada, nem representa
validação independente das fontes.

Verificação local: `npm ci --no-audit`, `npm run verify` (193 testes de ferramentas),
verificador do plano e checagem de links passaram. A consistência das onze perguntas,
193 entradas, 15 solicitações HTTP e taxas de IA nulas foi conferida diretamente
nos registros. O diff de implementação permaneceu idêntico ao anterior à coleta;
apenas o pacote de planejamento foi atualizado. Esses checks não executam o
benchmark externo nem demonstram conformidade financeira.

## M13 method delivery and bounded approval — 2026-12-01

The enduring [method, rubric and operator guidance](../../institutional/metrics/ai-visibility/README.md)
now own version 1.0.0 questions/schema and optional local validation/calculation.
The original planning queries are unchanged; no runtime validation or public
artifact depends on this active package. The maintainer approved the protocol,
worked examples, default 36+4 design, zero new spending and minimal private
retention in the [existing decision log](../../institutional/decision-log.md#ai-visibility-protocol-approval).
Actual products/access and exact cohort remain unconfirmed. No consumer baseline,
real response, frozen summary or public-result permission is inferred.

The initial inventory above remains a dated planning snapshot, not today's route
or publication count. Current local totals after M12 are 106 HTML routes, 254
search records and 22 PUB records/20 public selections. Those are repository
counts, not AI discovery outcomes. The accepted preliminary web diagnostic is
unchanged and still cannot substitute for fresh consumer-product observations.
