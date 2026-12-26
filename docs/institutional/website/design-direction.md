# Editorial design direction

**Status:** Implemented direction accepted with M07 on 2026-11-25.
See the [founder acceptance](../decision-log.md#m07-acceptance).

## Current local visual application

The subsequent user-requested Learn redesign follows the supplied FinKore
screenshots for composition: generous white space, split openings, bold local
Aspekta headings, electric blue emphasis, small orange rules, capsule controls,
rounded panels and white document readers with a separate contents column.
The M07 account below records the earlier accepted design baseline; this visual
application does not change that acceptance record or the canonical content.

`learn/css/design.css` supplies the shared visual layer after the page-specific
stylesheets. The existing generators include it and add decorative image slots
through `docs/tools/learn-presentation.js`. Original text, links, identifiers,
source selections, portraits and official brand assets remain. The footer uses
the original dark wordmark on its new white background.

Pending illustrations use local SVG placeholders in `learn/img/placeholders/`,
labelled with their intrinsic dimensions. They are dimensional production aids,
not final artwork. The user explicitly requested placeholders for this pass;
no LLM illustration is needed until those assets are replaced. New final
illustrations should follow the supplied black ink and hatching reference with
selective FinKore blue and orange. Existing portraits are retained as content.

This is a local redesign, without a change to hosting or publication status.

## M07 baseline

The direction is a research publication with a technical reference behind it:
large questions, clear source attribution, restrained rules, generous white
space and varied layouts suited to the content. Original FinKore logos,
portraits, palette and local Aspekta font remain. No replacement identity,
synthetic portrait, ornamental stock imagery or new illustration system was
needed. `BRANDING.md` was inspected; its referenced identity-manual PDF was not
present and is not claimed as reviewed.

## References and deliberate adaptations

The question-led research presentation and explicit people/work attribution of
[Ink & Switch](https://www.inkandswitch.com/) informed the opening and evidence
paths. Its [Local-first software essay](https://www.inkandswitch.com/essay/local-first/)
informed long-form reading structure, not FinKore's financial claims.
[Our World in Data](https://ourworldindata.org/) informed the proximity of a
measurement to its definition and limitation. [Distill](https://distill.pub/)
and its [interactive-article discussion](https://distill.pub/2020/communicating-with-interactive-articles/)
informed explanatory hierarchy; it is a historical design reference, not a
claimed FinKore peer-review model. [Python's documentation index](https://docs.python.org/3/)
informed the separate, task-oriented technical entry point. These are design
inferences from primary sites, not endorsements or copied templates.

## Tokens and reading rules

| Responsibility | Implementation |
| --- | --- |
| Primary ink and paper | `#1D1D1D`, `#FFFFFF`; ordinary copy uses ink or `#4D4D4D`. |
| Link and emphasis | `#1925FE`, with visible underlines/focus and safe darker text contexts. |
| Orange and gray | Original `#FE3919` and `#969797` remain accents, rules and non-text distribution categories; neither is used for ordinary small text on white. |
| Typography | Local 30,292-byte variable Aspekta; 800-weight headings, approximately 400-weight body. Monospace is reserved for identifiers and code. |
| Scale | Fluid portal headings, approximately 68-character prose width, generous section spacing and responsive gutters. Reading templates retain their dedicated structure. |
| Layout | Asymmetric question feature, ruled finding rows, collection directory, documentary portrait feature, measurement strip, branching method, dark Core band and long-form evidence profile. |
| Interaction | Underlined links, native disclosures, visible keyboard focus, labeled search fields and truthful status announcements. No motion-dependent access. |

White contrast ratios are approximately 16.86:1 for primary ink, 7.67:1 for blue,
3.61:1 for orange and 2.93:1 for brand gray. The latter two are unsuitable for
ordinary small text on white. Gray metadata uses darker ink; dark Core links and
focus use white. Charts have adjacent text values, so category color is not the
only information carrier. These checks do not constitute a formal WCAG audit.

## Component responsibilities

The shared stylesheet owns brand tokens, base typography, header, mobile menu,
focus, shared navigation and the document foundation. `portal.css` owns discovery
and institutional layouts; `legacy.css` owns archive/interview reading;
`documents.css`, `coredoc.css` and `reviews.css` retain specialized readers.
Older `network.css` remains as a compatible local asset but the new generated
Network uses the edition header, footer and scoped `network-edition.css`. Do not edit generated pages to tune presentation.

A finding has an inspectable evidence profile, readable source/consideration
body, source links, uncertainty and related questions. A metric has a counting
unit, source scope, availability and access to its definition. A founder entry
points to work and responsibility without inventing credentials. A professional
account keeps the speaker's words and its confidentiality note. Each component
has a content responsibility rather than a decorative card shape.

Future changes should preserve an opening with actual content, not a list of
product promises; distinct treatments for stories, references and measurements;
visible authorship and claim limits; restrained color; and enough density for
research discovery without reducing reading comfort. Avoid uniform elevated
card grids, pervasive drop shadows, decorative gradients, giant fake dashboards,
unsupported trust badges, stock “finance” imagery and motion that competes with
source material. A new component needs a reader purpose and a mobile/keyboard
review, not merely a different border treatment.

## Responsive and visual review

Representative page types were inspected at 360, 390, 768, 1024 and 1440 CSS
pixels, with an additional complete route pass at 390. Local screenshots cover
both opening and reader types. Zoom exposed a two-column minimum-width defect;
explicit zero-minimum grid tracks and safe long-heading wrapping correct it.
Transparency headings received additional spacing after visual review. The
homepage headline's tracking was relaxed and dark-band focus contrast improved.

The selected before/after images in `visual-review/` show the actual local
rendering. They do not establish external audience success, full screen-reader
compatibility or consistency with an inaccessible deployed baseline. See the [historical visual review](https://github.com/willgittens/FinKore/blob/775f9e027ddc53ae9a6ad82602418e75351c9dc6/docs/institutional/website/milestone-07-report.md#20-visual-assessment-and-internal-audience-simulations) for the recorded checks.
