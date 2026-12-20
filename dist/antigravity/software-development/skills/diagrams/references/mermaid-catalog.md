# Mermaid catalog — 13 more diagram types for a README or PR

Quick Mermaid templates in the house theme for diagrams that `software-diagrams.md` does not cover. Every block here was rendered and looked at with Mermaid 12.4.1 (latest on jsDelivr, 2026-12-10).
Sample content is one shop, "ร้านค้าออนไลน์ (ตัวอย่าง)". Replace the labels, keep the first line.

Not included: `sankey-beta`. In Mermaid 12.4.1 its parser rejects Thai node names, so a Thai-labelled sankey does not render.

- **Contents:** [1 classDiagram](#1--classdiagram) · [2 journey](#2--journey) · [3 gitGraph](#3--gitgraph) · [4 mindmap](#4--mindmap) · [5 timeline](#5--timeline) · [6 block-beta](#6--block-beta) · [7 C4](#7--c4context-and-c4container) · [8 quadrantChart](#8--quadrantchart) · [9 requirementDiagram](#9--requirementdiagram) · [10 packet-beta](#10--packet-beta) · [11 architecture-beta](#11--architecture-beta) · [12 kanban](#12--kanban) · [13 xychart-beta](#13--xychart-beta) · [After you draw](#after-you-draw)

> **Where these go:** README, PR and chat drafts only. A delivered document, slide or print file uses `diagram-figures.md`. Types marked **beta** change syntax between Mermaid versions and may fail on GitHub or GitLab, which pin an older Mermaid. Render with the version your host uses before you trust one.

**Every block starts with the theme line.** Copy it from [`assets/mermaid-theme.md`](../assets/mermaid-theme.md) (shown here once; the blocks below carry it in full):

```
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
```

Two limits apply to all 13. The theme line fully styles only flowchart, sequence and the shared base colours; each type below reads only part of it, so colours may differ a little from the flowchart look. Keep Thai text inside `"..."` and avoid `()` `[]` `{}` in labels.

Official pages (each opened 2026-12-10): [classDiagram](https://mermaid.js.org/syntax/classDiagram.html) · [journey](https://mermaid.js.org/syntax/userJourney.html) · [gitGraph](https://mermaid.js.org/syntax/gitgraph.html) · [mindmap](https://mermaid.js.org/syntax/mindmap.html) · [timeline](https://mermaid.js.org/syntax/timeline.html) · [block](https://mermaid.js.org/syntax/block.html) · [C4](https://mermaid.js.org/syntax/c4.html) · [quadrantChart](https://mermaid.js.org/syntax/quadrantChart.html) · [requirementDiagram](https://mermaid.js.org/syntax/requirementDiagram.html) · [packet](https://mermaid.js.org/syntax/packet.html) · [architecture](https://mermaid.js.org/syntax/architecture.html) · [kanban](https://mermaid.js.org/syntax/kanban.html) · [xyChart](https://mermaid.js.org/syntax/xyChart.html)

| # | Type | Answers | Use when | Limit |
|---|---|---|---|---|
| 1 | `classDiagram` | What classes exist and how do they relate? | Explaining a code model in a PR | More than about 7 classes becomes unreadable |
| 2 | `journey` | How does a user feel at each step? | Pain points in a flow | Scores 1 to 5 only; not a process map; actor dots keep Mermaid's bright green |
| 3 | `gitGraph` | How do branches and merges run? | Branch strategy in a README | Hand-written history, not read from the repo |
| 4 | `mindmap` | What topics belong under one idea? | Early brainstorm | No flow or order; keep to 3 levels |
| 5 | `timeline` | What happened in which period? | Roadmap or history | Text only; no real date scale (use gantt) |
| 6 | `block-beta` | How are parts laid out in a grid? | Layered architecture sketch | **Beta**; you place blocks by hand; arrows between blocks rendered with a wrong-looking head in 12.4.1, so the sample has none |
| 7 | `C4Context` / `C4Container` | Who uses the system, and what is inside? | C4 levels 1 and 2 as Mermaid's own C4 | Experimental; layout is crude, labels may need `UpdateRelStyle` offsets as in the sample; flowchart in `assets/mermaid-theme.md` is better looking |
| 8 | `quadrantChart` | Which items are high or low on two axes? | Prioritising by two scores | Points are 0 to 1; long labels overlap |
| 9 | `requirementDiagram` | Which requirement is met by which element? | Trace requirement to design or test | Verbose syntax; fixed field names in English |
| 10 | `packet-beta` | What bits and bytes make up a message? | Protocol or file header | **Beta**; bit ranges only |
| 11 | `architecture-beta` | Which services connect to which? | Quick cloud sketch with built-in icons | **Beta**; only 5 built-in icons; manual port sides |
| 12 | `kanban` | What work is in which column? | Board snapshot in a README | Snapshot only; not live |
| 13 | `xychart-beta` | How does a number change over categories? | A small bar or line chart | **Beta**; one chart, few series; the sample sets the bar colour itself because the house theme makes bars pale; real data charts go to `dataviz` |

## 1 · classDiagram

Question: *"What classes exist and how do they relate?"* Limit: keep to about 7 classes.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
classDiagram
  class Order["คำสั่งซื้อ"] {
    +String orderId
    +Decimal total
    +pay()
  }
  class Customer["ลูกค้า"] {
    +String name
    +String email
  }
  class OrderItem["รายการสินค้า"] {
    +int qty
    +Decimal price
  }
  class Product["สินค้า"] {
    +String sku
    +int stock
  }
  Customer "1" --> "*" Order : สั่ง
  Order "1" *-- "*" OrderItem : ประกอบด้วย
  OrderItem "*" --> "1" Product : อ้างถึง
```

## 2 · journey

Question: *"How does the user feel at each step?"* Limit: scores run 1 (bad) to 5 (good).

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
journey
  title ลูกค้าซื้อของจากร้านค้าออนไลน์ (ตัวอย่าง)
  section ค้นหา
    เปิดหน้าร้าน: 4: ลูกค้า
    ค้นหาสินค้า: 3: ลูกค้า
  section ชำระเงิน
    ใส่ตะกร้า: 4: ลูกค้า
    กรอกที่อยู่: 2: ลูกค้า
    จ่ายเงิน: 3: ลูกค้า, ระบบ
  section รับของ
    ติดตามพัสดุ: 5: ลูกค้า
```

## 3 · gitGraph

Question: *"How do branches and merges run?"* Limit: you write the history by hand.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
%%{init: {'gitGraph':{'rotateCommitLabel':false}}}%%
gitGraph
  commit id: "เริ่มโปรเจกต์"
  branch feature-cart
  checkout feature-cart
  commit id: "เพิ่มตะกร้า"
  commit id: "คิดค่าส่ง"
  checkout main
  merge feature-cart tag: "v1.1"
  commit id: "แก้บั๊กราคา"
```

## 4 · mindmap

Question: *"What topics sit under one idea?"* Limit: no order and no flow; keep to 3 levels.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
mindmap
  root((ร้านค้าออนไลน์))
    สินค้า
      แคตตาล็อก
      สต็อก
    คำสั่งซื้อ
      ตะกร้า
      ชำระเงิน
    หลังการขาย
      คืนสินค้า
      รีวิว
```

## 5 · timeline

Question: *"What happened in which period?"* Limit: text only, no true date scale.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
timeline
  title แผนงานร้านค้าออนไลน์ (ตัวอย่าง)
  ไตรมาส 1 : เปิดหน้าร้าน : ระบบตะกร้า
  ไตรมาส 2 : ชำระผ่านพร้อมเพย์ : ติดตามพัสดุ
  ไตรมาส 3 : แอปมือถือ
```

## 6 · block-beta

Question: *"How are parts laid out in a grid?"* Limit: beta; you place every block yourself.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
block-beta
  columns 3
  web["หน้าเว็บ"]:3
  api["บริการสั่งซื้อ"] pay["บริการชำระเงิน"] stock["บริการสต็อก"]
  db["ฐานข้อมูล"]:3
```

## 7 · C4Context and C4Container

Question: *"Who uses the system, and what is inside?"* Limit: experimental in Mermaid and the layout is crude. For a good-looking C4, use the flowchart version in `assets/mermaid-theme.md`.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
C4Context
  title ระบบร้านค้าออนไลน์ (ตัวอย่าง)
  Person(cust, "ลูกค้า", "สั่งซื้อสินค้า")
  System(shop, "ร้านค้าออนไลน์", "รับคำสั่งซื้อและสต็อก")
  System_Ext(pay, "ผู้ให้บริการชำระเงิน", "รับเงิน")
  Rel(cust, shop, "สั่งซื้อ")
  UpdateRelStyle(cust, shop, $offsetY="-15")
  Rel(shop, pay, "ขอชำระเงิน")
  UpdateRelStyle(shop, pay, $offsetY="-22", $offsetX="-20")
```

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
C4Container
  title ภายในร้านค้าออนไลน์ (ตัวอย่าง)
  Person(cust, "ลูกค้า")
  System_Boundary(shop, "ร้านค้าออนไลน์") {
    Container(web, "หน้าเว็บ", "React", "แสดงสินค้า")
    Container(api, "บริการสั่งซื้อ", "Node.js", "รับคำสั่งซื้อ")
    ContainerDb(db, "ฐานข้อมูล", "PostgreSQL", "เก็บคำสั่งซื้อ")
  }
  Rel(cust, web, "เปิดดู")
  Rel(web, api, "เรียก API")
  Rel(api, db, "อ่านและเขียน")
  UpdateRelStyle(cust, web, $offsetX="40", $offsetY="-25")
  UpdateRelStyle(web, api, $offsetY="-22", $offsetX="-15")
  UpdateRelStyle(api, db, $offsetX="50")
```

## 8 · quadrantChart

Question: *"Which items are high or low on two axes?"* Limit: points run 0 to 1; long labels overlap.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
quadrantChart
  title จัดลำดับงานร้านค้าออนไลน์ (ตัวอย่าง)
  x-axis แรงน้อย --> แรงมาก
  y-axis คุณค่าต่ำ --> คุณค่าสูง
  quadrant-1 ทำก่อน
  quadrant-2 วางแผน
  quadrant-3 ข้าม
  quadrant-4 ทำเมื่อว่าง
  ชำระพร้อมเพย์: [0.3, 0.9]
  แอปมือถือ: [0.9, 0.8]
  ธีมสี: [0.2, 0.2]
```

## 9 · requirementDiagram

Question: *"Which requirement is met by which element?"* Limit: field names stay in English.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
requirementDiagram
  requirement pay_req {
    id: R1
    text: "ลูกค้าชำระเงินได้ภายใน 3 ขั้น"
    risk: medium
    verifymethod: test
  }
  element pay_svc {
    type: "บริการชำระเงิน"
  }
  pay_svc - satisfies -> pay_req
```

## 10 · packet-beta

Question: *"What bits and bytes make up a message?"* Limit: beta; bit ranges only.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
packet-beta
  0-7: "ประเภท"
  8-23: "รหัสคำสั่งซื้อ"
  24-31: "จำนวนรายการ"
  32-63: "ยอดรวม"
```

## 11 · architecture-beta

Question: *"Which services connect to which?"* Limit: beta; the built-in icons are `cloud` `database` `disk` `internet` `server`; you pick the side of each port.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
architecture-beta
  group shop(cloud)[ร้านค้าออนไลน์]
  service web(internet)[หน้าเว็บ] in shop
  service api(server)[บริการสั่งซื้อ] in shop
  service db(database)[ฐานข้อมูล] in shop
  web:R --> L:api
  api:R --> L:db
```

## 12 · kanban

Question: *"What work is in which column?"* Limit: a snapshot, not a live board.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
kanban
  todo[รอทำ]
    t1[เพิ่มช่องทางชำระเงิน]
  doing[กำลังทำ]
    t2[หน้าติดตามพัสดุ]
  done[เสร็จ]
    t3[ตะกร้าสินค้า]
```

## 13 · xychart-beta

Question: *"How does a number change over categories?"* Limit: beta; one chart, few series. A real data chart goes to the `dataviz` skill.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
%%{init: {'themeVariables':{'xyChart':{'plotColorPalette':'#2A78D6,#1B4F8F'}}}}%%
xychart-beta
  title "ยอดขายรายเดือน (ตัวอย่าง)"
  x-axis ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย."]
  y-axis "ยอดขาย (พันบาท)" 0 --> 100
  bar [40, 55, 70, 90]
  line [40, 55, 70, 90]
```

## After you draw

Run `node scripts/check-mermaid-theme.mjs <file>` for the theme line, then render with the Mermaid version your host uses and open the image. See `software-diagrams.md` section 6.
