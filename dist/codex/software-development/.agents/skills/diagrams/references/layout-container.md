# Skeleton `figure-container.html` — what runs inside the system (C4 level 2)

Answers "which programs and data stores make up this system, and how do they talk?" File: [`assets/figure-container.html`](../assets/figure-container.html). Example content: "ร้านค้าออนไลน์ (ตัวอย่าง)".

Notation source: https://c4model.com/diagrams/container (opened 2026-12-10)

```
 person ........ person                  (top row)
   |               |
 [ system boundary: web app   web app ]      [ external system ]
 [ API container (.focus)  ------------>  ]  [ external system ]
 [         database                       ]
 legend · footnote
```

- **One box = one container**: a separately running program or data store, not a Docker container. Each card has a kicker `[container: type · technology]`, a name and a 1 to 2 line job.
- **People on top, outside systems on the right**; the system boundary frame holds only containers. Show 4 to 8 containers; more means split the figure.
- **Exactly one `.focus` container**: the one the question is about. Data stores use the green `.data` tile, outside systems the grey `.ext` card.
- **Every line has a label** with what flows and the protocol (`JSON · HTTPS`, `SQL · TCP`); the arrow points to the one being called.
- **Grid does the layout**: all cards sit in one `.stage` grid, tracks A·B·C inside the frame, D for wire labels, E for outside systems. To stay straight, a wire into a wider card needs `tp` = source centre ÷ card width (here 200 ÷ 970).
- **Leave out** clusters, load balancers and replicas; those belong in the deployment figure ([layout-deployment.md](layout-deployment.md)).

## Zoom to level 3 (component)

Use the same file for the inside of one container:
1. Title it "Component — <container name>" and set the header tag to "C4 ระดับ 3".
2. The boundary frame now stands for that one container (name it in `.btag`); the cards inside become components (kicker `[component: Spring service]`); keep the one `.focus`.
3. Neighbouring containers from level 2 become the outside cards and the people, drawn as `.ext` and `.actor`.
4. Keep the same 5 edit points and the same `WIRES` list; the footnote links back to the level-2 figure.

Edit points: header · people · cards in the frame · outside cards · `WIRES`. Wire rules: [wires.md](wires.md).
