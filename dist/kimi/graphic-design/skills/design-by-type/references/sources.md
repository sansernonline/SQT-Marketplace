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
