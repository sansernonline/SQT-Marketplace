# Sources · design-by-type

All viewed 2026-11-19 unless noted. Popularity numbers are what the page showed that day.

## Rules borrowed (MIT, nextlevelbuilder/ui-ux-pro-max-skill, branch main, viewed 2026-11-19)
- `.claude/skills/design/references/logo-design.md` · `logo-style-guide.md` · `logo-color-psychology.md` · `data/logo/styles.csv` · `data/logo/industries.csv`
- `.claude/skills/design/references/banner-sizes-and-styles.md` · `social-photos-design.md`
- `.claude/skills/design/references/slides-layout-patterns.md` · `slides-strategies.md`; repo copy `software-development/skills/design-system/data/upstream/uipro/slide-layout-logic.csv` (commit 28b3b8d)
- `.claude/skills/design/references/cip-design.md` · `.claude/skills/ui-ux-pro-max/data/styles.csv` · `typography.csv`

Ideas were rewritten and checked against real renders; no file copied.

## Instructions borrowed 2026-12-15 (repo · path · commit · license · read · changes)
Short quotes with a source tag, each followed by our own step. Numbers from the sources are examples, not fixed rules. Not yet checked by an eval (read only).
- anthropics/skills · `skills/frontend-design/SKILL.md`, `skills/canvas-design/SKILL.md` · commit `c82f95bc9d46711013adb11f692bcd915f559ce0` · Apache License 2.0 (`LICENSE.txt` in each skill folder) · read 2026-12-15 · modified: short quotes, rewritten as steps in `SKILL.md` steps 5–6, `polish.md`, `meaning-first.md`, `poster.md`, `banner.md`, `thumbnail.md`.
- Leonxlnx/taste-skill · `skills/taste-skill/SKILL.md`, `references/photos.md`, `references/sections.md` · commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0` · MIT (copyright 2026 Leonxlnx) · read 2026-12-15 · modified: short quotes, rewritten for posters, banners, slides and `polish.md`; the web layout rules were left out.
- pbakaus/impeccable · `skill/reference/{bolder,quieter,visualize,critique,shape,new-work-world}.md` · commit `a5e851836e762f73cd00282c20e4311ac059303f` · Apache License 2.0 (`LICENSE`) · read 2026-12-15 · modified: short quotes, rewritten as steps in `SKILL.md`, `polish.md`, `meaning-first.md`, `presentation.md`, `slides.md`.

## Logo craft borrowed 2026-12-15 (after the owner said "logo aurio ยังไม่สวยเลย")
Used in `logo-craft.md`. Short quotes with a source tag; not yet checked by an eval (read only).
- kaankiziltug/logo-design-skill · `skills/logo-design/SKILL.md` (Phase 5 craft pass, red flags) · commit `9e92d677c1c4b971c13f492d62d81a3de7d27442` · MIT (copyright 2026 kaankiziltug) · 9,369 stars by `gh api repos/kaankiziltug/logo-design-skill` on 2026-12-15 (17:00 UTC) · read 2026-12-15 · modified: short quotes, merged with our own steps
- fatihaydost/brand-identity-skill · `skills/brand-identity/SKILL.md` (reflex test, first-letter favicon) · commit `4639362602153ddeed49b593dd7f286bfa9627c2` · MIT (copyright 2026 Fatih Aydost) · 582 stars by `gh api` on 2026-12-15 · read 2026-12-15 · modified: two short quotes
- Our reading notes on the four repositories of 0.56.0 (taste-skill uses the client's SVG or a supplied mark and has no logo method) were written 2026-12-15 during that change and are not shipped.
- Studio and brand pages opened 2026-12-15 by the research agents (quotes not re-opened by the writer): [Ohno, type to logotype](https://ohnotype.co/blog/type-to-logotype) · [Pentagram, Liberty](https://www.pentagram.com/work/liberty/story) · [Pentagram, Tiffany & Co.](https://www.pentagram.com/work/tiffany-co) · [Koto for Norton Museum, It's Nice That](https://www.itsnicethat.com/articles/koto-norton-museum-of-art-graphic-design-project-030626) · [Lippincott, Chow Tai Fook](https://www.lippincott.com/work/chow-tai-fook/)
- Measured on Aurio 2026-12-15: `scripts/optical_spacing.py` on Bodoni Moda opsz 28 wght 500 gave au -1.68 · ur -1.05 · rı -1.99 · ıo -0.62 px at 100 px, tight 0.92

## Logo and graphic rules borrowed 2026-12-16 (repo · path · commit · license · stars · read · changes)
Used in `logo-craft.md` sections 6 and 7, `slides.md` rules 17 to 20, `design-review/SKILL.md` and `icon-design/SKILL.md`. Short quotes with a source tag, then our own step. Numbers from the sources are example values, not fixed rules. Stars by `gh api repos/<owner>/<repo>` on 2026-12-16. Not yet checked by an eval (read only). Copyright lines and the MIT text are in `THIRD-PARTY-NOTICES.md`.
- pranavred/claude-code-logodesign-skill · `skills/logo-design/SKILL.md`, `references/logo-techniques.md`, `references/accessibility-and-pitfalls.md` · commit `d478c319393d05416b532e7022d61e538e21750e` · MIT (copyright 2026 pranavred) · 5 stars · modified: shortened, cliché table gets a gold and jewellery row, hex values left out.
- atypica-ai/logo-design-skill · `skills/logo-design/SKILL.md` (letter analysis, section 3) · commit `d0a24ba82431e1ad4e29fc3480c83fb8f0aa6ada` · MIT (license file says "Copyright (c) 2026" with no name) · 3 stars · modified: Latin-only table redone for Thai; the letter-to-metaphor table was left out.
- neonwatty/logo-designer-skill · `skills/logo-designer/SKILL.md` · commit `589b4120815b15e3a0cb80a44024d8baae1831e0` · MIT (copyright 2026 Jeremy Watt) · 231 stars · modified: favicon and group-id rule only.
- kangarooking/design-skills · `halloween-poster-design/references/quality-checklist.md` (and `SKILL.md`) · commit `d253d08061fc31b7b7412efd6da0434c62dae9ca` · MIT (copyright 2026 kangarooking) · 36 stars · modified: Chinese lines quoted as written, rules reworded for `design-review`.
- blisse-code/presentation-design-skill · `skill/SKILL.md` · commit `4e598ecfd221ff41e62027556e5fe34de8f8e1ff` · MIT (copyright 2026 Blisse Code) · 10 stars · modified: 4 rules only.
- lcspaiva87/claude-svg-animation-skill · `videoia-styles/references/format.md` · commit `66ac7ec9059c34f08ca44a4b41da3580a8fa44d7` · MIT (copyright 2026 Lucas Paiva) · 6 stars · modified: forbidden list kept, `<title>` allowed by our own rule.
- Read in the same pass and not copied: `Superfuture/design-review` (no license), `qianyushen/fonter-skill` and `JensHeitmann/jstack` (MIT, nothing from them used here).
- Gold and jewellery row of the cliché table: from the Aurio profile `docs/DESIGN.md` (the "ไม่เอา" line) and the Aurio rounds of 2026-12-14 to 12-16. Letter analysis examples (a of "aurio", Thai อ): Aurio trial 2026-12-16.

## Symbol marks (opened 2026-12-16 by a research agent for Aurio round 10)

Used by `logo.md` route 2, `logo-craft.md` section 8 and `first-look-score.md`. Short quotes only; the pages were opened by the agent and not opened again when the files were written.
- [Logo Design Love: Sagi Haviv interview](https://www.logodesignlove.com/sagi-haviv-interview) · [Tom Geismar interview](https://www.logodesignlove.com/tom-geismar-interview) · [CGH 60 years](https://www.logodesignlove.com/chermayeff-geismar-haviv-60-years) · [WWF](https://www.logodesignlove.com/world-wildlife-fund)
- [Pentagram: Mastercard story](https://www.pentagram.com/work/mastercard/story) · [Dezeen: Mastercard 2019](https://www.dezeen.com/2019/01/10/mastercard-rebrand-pentagram-design/) · [Dezeen: Airbnb look-alikes 2014](https://www.dezeen.com/2014/07/17/new-airbnb-logo-comparisons-automotive-anywhere-habitat-genitalia/)
- [Paul Rand: Logos, Flags, and Escutcheons (1991)](https://www.paulrand.design/writing/articles/1991-logos-flags-and-escutcheons.html) · [Michael Bierut: The Mysterious Power of Context](https://designobserver.com/the-mysterious-power-of-context/) · [99% Invisible: Chase](https://99percentinvisible.org/?p=23649)
- [David Airey: good logo](https://www.davidairey.com/good-logo) · [Logo Geek: optical corrections](https://logogeek.uk/?p=2617) · [Digiday: Twitter bird](https://digiday.com/media/twitters-original-logo-designer-explains-why-the-bluebird-worked-so-well-and-how-x-changes-everything) · [The Sneeze: FedEx arrow](https://thesneeze.com/the-man-behind-the-fedex-logo/) · [UCLA Health: drawing the Apple logo](https://www.uclahealth.org/news/release/85-college-students-tried-to-draw-the-apple-logo-from-memory-84-failed)
- [WIPO Global Brand Database](https://www.wipo.int/reference/en/branddb/) (the search page itself needs JavaScript and was not run)
- Thai row of the sector table in `logo-craft.md` section 6: brands' own sites and Wikipedia pages read as text on 2026-12-16; images not viewed. Overlap rules in section 8 item 6 come from the Aurio round 9 research of the same day (Brand New on Victoria's Secret and Duane Reade).

## Second pass over the repositories, 2026-12-16 (owner: "deep research แนวทางการออกแบบมาอีก ... repo ที่เคยหามาว่าตกหล่นอะไร")

Used in `logo-craft.md` section 7 item 5 and section 8 items 7 to 11, `logo.md` route 2 items 2, 6 and 9, `first-look-score.md` (anchor, describe-it checks, critic rules), `geometric-frame.md` (stroke weight sentence made consistent with `polish.md`) and `skills/icon-design` (checklist, `specs.md`). Short quotes with a source tag; numbers are example values. Stars by `gh api repos/<owner>/<repo>` on 2026-12-16. Not yet checked by an eval (read only).
- Repositories read before, read again in full: kaankiziltug/logo-design-skill `references/visual-techniques.md`, `references/svg-construction.md` (commit `9e92d677c1c4b971c13f492d62d81a3de7d27442`, MIT, 9,394 stars) · fatihaydost/brand-identity-skill `skills/brand-identity/references/logo.md` (`4639362602153ddeed49b593dd7f286bfa9627c2`, MIT, 584 stars) · pranavred/claude-code-logodesign-skill `references/logo-techniques.md` (`d478c319393d05416b532e7022d61e538e21750e`, MIT, 5 stars) · pbakaus/impeccable `skill/reference/critique.md`, `polish.md`, `craft-floor.md` (`637e3adaa1adc72a38bbb80c82e1f200f239ceec`, Apache-2.0, 126,972 stars).
- New repositories: allexp1/logo-craft-AI-skill `logo-craft/references/{geometry-and-optics,critique,perception,svg-craft,trends-2026}.md` (`719c449ccefaa3c0d58b014e00fe239d1593c149`, MIT, 1 star) · RianStudio/app_logo_design_skill `references/tells.md` (`557db88d8c7c5c1dd530159e217239d05a9364ab`, MIT, 2 stars) · amos-neon-nidus/fusion-logo-design-skill `references/concept-capacity.md` (`1a209f99c8510a20915e8fce9f3842efba423ff6`, MIT, 2 stars). Low star counts: used for craft rules a reviewer can check on the image, not for taste.
- Read and not used: atypica-ai and neonwatty (nothing new beyond the 2026-12-16 first pass) · Superfuture/design-review and nous-branding (no license, ideas only) · jpoindexter/brand-identity-skills (license unclear) · shadowtor/BrandDesign · bergside/awesome-design-skills (screen styles, not marks).
- Pages opened by the research agent on 2026-12-16: [Apple HIG, App icons](https://developer.apple.com/design/human-interface-guidelines/app-icons) · [WWDC25 session 361](https://developer.apple.com/videos/play/wwdc2025/361) · [WWDC25 session 220](https://developer.apple.com/videos/play/wwdc2025/220) · [Google Play icon design specifications](https://developer.android.com/distribute/google-play/resources/icon-design-specifications) · [Eye Magazine, Flexible geometry (Studio Dumbar)](https://www.eyemagazine.com/feature/article/flexible-geometry). Not found: written refinement steps from Pentagram, Collins, Wolff Olins or Koto, and thickness or gap ratios from Wheeler or Airey.
- Aurio round 10 refinement (2026-12-16) behind the examples: a kept critic and a fresh critic ranked the tone-only and the gap versions in opposite order; the owner's 7/10 version stayed.

## References opened in the test, by type
- Logo: dribbble.com/shots/9190631 (PayMe, 906 likes · 138,280 views) · dribbble.com/shots/21652445 (Unipay, 301 · 73,889) · raggededge.com/work/wise · figma.com/blog/gusto · flowaccount.com · peakaccount.com · logopond.com
- Poster: behance.net/gallery/218481539 (1,553 appreciations · 23,128 views) · behance.net/gallery/221881411 (475 · 13,641) · behance.net/gallery/255930189 (601 · 5,528) · behance.net/gallery/221014645 (2,439 · 37,854) · behance.net/gallery/251556319 (725 · 5,875) · dribbble.com/shots/19477765 (48 likes · 26k views) · summit.techsauce.co
- Banner: Meta Ad Library search "เมล็ดกาแฟคั่ว" TH · nanacoffeeroasters.com · doichaangcoffee.co.th · onyxcoffeelab.com · dribbble.com/search/coffee-banner (top shots 1.5k–2.7k views)
- Document cover: 100archive.com/projects/rotunda-hospital-annual-report-2024 · dribbble.com/shots/18708152 (56 likes · 16k views) · dribbble.com/shots/19923846 (26 · 6.9k) · dribbble.com/shots/18538084 · Bumrungrad CG 2025 PDF · BDMS TCFD 2024 PDF · HA Thailand annual report 2567 (as the look to avoid)
- Slides: behance.net/gallery/243641201 (115 appreciations · 4,011 views) · behance.net/gallery/241060513 (236 · 4,240) · dribbble.com/shots/27061196 · dribbble.com/shots/24043910 (4.1k views) · dribbble.com/shots/26142164 · flashexpress.co.th · slidesgo.com/theme/logistic-transport-company-profile

## Site access on 2026-11-19
- Blocked to scripts: Behance (after ~5 pages, 403), Pinterest, GraphicRiver, Canva, Freepik (security filter), Venngage
- Dribbble hides counts on shot pages when not logged in for some shots; counts on the search page still show

## Menu and price tag (viewed 2026-12-02)
- Official: [OCPB, รู้หรือไม่ เกี่ยวกับ service charge](https://www.ocpb.go.th/news_view.php?nid=6954) (page dated 2559; duty to show service charge, fine up to 10,000 baht) · [Phetchaburi Commerce Office](https://phetchaburi.moc.go.th/th/content/category/detail/id/161/iid/122926) (notice 68/2568 dated 1 July 2568, มาตรา 28 and 40) · [Ranong Commerce Office](https://ranong.moc.go.th/th/content/category/detail/id/3536/iid/129065) · [Nakhon Pathom Commerce Office](https://nakhonpathom.moc.go.th/th/content/category/detail/id/161/iid/152645)
- News on notice 68 clauses (Arabic numerals, Thai item names, extra charges beside the price, fine up to 10,000 baht): [Posttoday 2568-08-19](https://www.posttoday.com/smart-sme/728941) · [Nation Thailand 2025-08-19](https://www.nationthailand.com/business/economy/40054202)
- Full text of notice 68 not found on ratchakitcha.soc.go.th or dit.go.th on 2026-12-02
- Sign letter height vs distance: [USSC on-premise sign standards 2018](https://usscfoundation.org/wp-content/uploads/2018/03/USSC-Guideline-Standards-for-On-Premise-Signs-2018.pdf) · [FHWA legibility study](https://www.fhwa.dot.gov/publications/research/safety/15027/004.cfm) (30 ft per inch as the road-sign index)
