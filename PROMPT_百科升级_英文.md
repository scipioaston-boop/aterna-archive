# PROMPT — ASTRA ERROR Wiki Upgrade (Full English Brief for GPT)

Copy everything below into GPT. Attach or point GPT at the setting files listed in "SETTING FILES".

---

## 0. ROLE

You are a **senior front-end designer + worldbuilding editor**. You will upgrade an existing static HTML wiki for a Chinese sci-fi / fantasy setting called **ASTRA ERROR (星序误差)**, set on the planet **Ultima (乌尔缇玛)**.

Deliver production-ready, dependency-free **HTML / CSS / JS** (no build step, no npm, no external CDN required — inline or local assets only). The site must open by double-clicking `index.html`.

## 1. PROJECT CONTEXT

- Setting: one solar system (star **Tima / 缇玛**, planet **Ultima / 乌尔缇玛**), present-day calendar **AE 2279** (prequel) / **AE 2290** (main).
- Core premise: a mineral ("star essence" / 星素) affects the mind; a global system ("the Protocol" / 协议) suppresses "disordered memory points", which surface as anomalies called "重影" (double-images). **Node-09** is a small agency that "closes the story" behind each anomaly.
- Tone: light dystopia, character-first, emotional. UI should feel **cold, institutional, archival, and quietly human** — like a classified database that still has a heart.

## 2. CURRENT SITE (what already exists)

```
资料站/
  index.html        ← full table of contents (18 chapters / 70 sections), with a search box
  style.css         ← shared sci-fi dark theme (near-black blue, cyan accents)
  pages/
    s01.html … s70.html   ← one page per section, full setting text, prev/next, sibling links
  百科.html         ← legacy single-page condensed version (keep as-is or ignore)
```

Current visual language: dark navy background, grid + scanline overlays, neon-cyan accents, glassy data cards, monospace labels, HUD status bar. Each section page has: sticky topbar (back / chapter / section), kicker, H1, full content, "other sections in this chapter", prev/next pager.

## 3. DESIGN DIRECTION (CHANGED)

Switch the palette to a **grey / blue / white** primary system. Reference the **Arknights official website** mood: cinematic, editorial, restrained, large typography, generous negative space, thin hairline rules, subtle metallic / blueprint textures, restrained motion.

- **Primary:** cool grey (page canvas, panels), deep steel blue (headings, rules, accents), off-white (cards, text panels).
- **Accent:** one saturated blue for interactive elements; keep cyan only as a rare highlight.
- **Typography:** a strong grotesque/condensed display face for titles (system font stack acceptable: `-apple-system, "Segoe UI", "Bernard MT Condensed"…` — pick something available on Windows), a clean sans for body, monospace for metadata/labels only.
- **Texture:** very subtle blueprint grid, faint noise, thin 1px rules, corner brackets — *restrained*, not cyberpunk neon.
- Must stay readable: body text ≥ 15px, contrast ≥ 4.5:1.

## 4. FEATURES TO ADD

### 4.1 Global Network Node Map — 乌尔缇玛全球网络信息节点

Add a new page `network.html` (linked from the main nav) presenting Ultima as a **network of information nodes**:

- A stylized, non-geographic **node graph** of the 9 regions + key cities (see the region list in the setting files). Each node = a city/region hub with: name (CN + EN), function, coverage grade (A/B/C), and a short status line.
- Edges between nodes = data links / trade routes / protocol relays. Draw with inline SVG (lines + nodes), animated subtly (pulse on hover, not constant motion).
- Node detail: click/hover a node → it highlights and a side panel shows its metadata (see 4.2).
- Include a small legend: node types (Capital / Archive / Industrial / Medical / Port / Transit / Frontier), edge types (Protocol trunk / Trade / Relay).
- No real geography needed; abstract constellation-style layout is fine and preferred.

### 4.2 Sidebar Information Panel

Every entry/section page gets a **right-hand sidebar** (collapsible on mobile) with metadata:

- Category / chapter, coverage grade, related entities, "first mentioned" chapter, a few quick facts.
- A **live local clock** for the relevant city (see 4.3).
- A "status chip" (e.g. `ARCHIVE // STABLE`, `CLEARANCE: PUBLIC`).
- Sidebar must scroll independently and stick below the topbar.

### 4.3 Time Zones — base = Olympus

Add a **time-zone reference** concept: all local times are computed **relative to Olympus (奥林匹斯) as the base city (offset 00:00)**.

- Provide a table (on `network.html` and in the sidebar) listing each city/region with its **offset from Olympus** and a **live clock**.
- Suggested starter offsets (treat as `[P]` placeholders to confirm, keep them consistent and monotonic across longitude order):
  - 奥林匹斯 Olympus — 00:00 (base)
  - 罗弥路斯 Romilus — −01:00
  - 拉布朗 Lablan — −02:00
  - 赫尔辛 Helsyn — −03:00
  - 瑟兰 Seran — −04:00
  - 烟浔浦 Yanxun — +01:00
  - 流明港 Lumen — +02:00
  - 卡律恩 Calyne — +03:00
  - 科洛尼亚 Colonia — +04:00
  - 阿佩尔塔 Aperta — +04:00 (same landmass as Colonia)
  - 波尔图·基乌索 Porto Chiuso — +04:00
- Implement with pure JS `Date` (offset applied to real time), formatted `HH:MM:SS`. Clearly label the base.

### 4.4 Additional optimizations (apply your own judgment)

- **⌘K / Ctrl+K command palette**: fuzzy search over all sections + entries.
- Sticky chapter progress rail / scroll progress bar.
- Breadcrumb chain (Home → Chapter → Section) on every page.
- "Back to top" button.
- Consistent empty states and loading states.
- Reduced-motion support (`prefers-reduced-motion`).
- Dark/light is optional; if included, both must satisfy contrast.
- Small, tasteful page transitions (fade/slide, ≤ 200ms).
- Print stylesheet (plain white, black text).

## 5. SETTING FILES — SOURCE OF TRUTH (ALL PATHS)

Use these to: (a) extract accurate copy, (b) build the node map, (c) fill the sidebar metadata, (d) add any missing encyclopedia entries.

Primary master:
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\主典引导\《AEr：设定集》.docx`  ← **the single authority**
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\主典引导\《AEr：索引》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\主典引导\《AEr：创作手册》.docx`

World architecture:
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\世界架构\《AEr：世界基础》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\世界架构\《AEr：星素与协议》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\世界架构\《AEr：三身一志》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\世界架构\《AEr：城市》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\世界架构\《AEr：行政货币》.docx`

Characters:
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：人物索引》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：艾克缇娅》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：妮希尔》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：Solar》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：诺伊娅》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：天宫崎纱》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：黑川琳赫》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：亚久莉雅》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：江仲伊夏子》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：阿莱西娅》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：伊洛丝》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：澪》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：仿生人群体》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\人物设定\《AEr：角色与战斗》.docx`

Factions & narrative:
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\势力与叙事\《AEr：势力》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\势力与叙事\《AEr：轻反乌托邦》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\势力与叙事\《AEr：结构》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\势力与叙事\《AEr：终局》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\势力与叙事\《AEr：一致性》.docx`

Prequel & Aperta:
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\前传设定\前传设定说明.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\前传设定\《AEr：阿佩尔塔》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\前传设定\《AEr：艾克缇娅》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\前传设定\《AEr：妮希尔》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\前传设定\《AEr：世界基础》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\阿佩尔塔设定\《AEr：阿佩尔塔》.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\阿佩尔塔设定\《AEr：城市图标注》.docx`

Compilations (use only to cross-check, the per-topic files above win on conflict):
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\《Astra Error》设定正典.docx`
- `C:\Users\Coffee小馒头\Desktop\Astra Error 储存单元\《Astra Error》设定集简阅版.docx`

## 6. DELIVERABLES

1. `style.css` — rewritten palette (grey / blue / white), typography scale, layout (topbar + content + sidebar), node-map styles, motion rules, print styles.
2. `index.html` — editorial home: hero, chapter TOC (18 chapters / 70 sections), ⌘K search, chapter grouping.
3. `pages/s01.html … s70.html` — one page per section, **same content**, new chrome (breadcrumb, sidebar, prev/next, related).
4. `network.html` — 乌尔缇玛全球网络信息节点 + time-zone table + live clocks.
5. `data/site-data.js` — single source of truth: section manifest, node graph (nodes + edges), city time offsets, sidebar metadata.
6. `README` (short) — how to open, how to add a new section/node.

## 7. HARD RULES

- **Do not invent new lore.** If a fact is missing, mark it `[P]` and leave a TODO. Copy must match the docx files.
- Keep all **Chinese UI text** as the primary language; English only for metadata labels (e.g. `ARCHIVE // NODE-07`).
- One section = one page. Never merge sections.
- All internal links must be **relative** and work when the folder is copied elsewhere.
- No external network requests. No CDN. No build tooling.
- Accessibility: keyboard-navigable palette/search, focus rings, `prefers-reduced-motion`, semantic landmarks.
- Performance: total page weight per entry < 200 KB; node map must stay smooth with ~30 nodes.

## 8. ACCEPTANCE CHECKLIST

- [ ] Palette reads as grey / blue / white; no neon-cyan dominance.
- [ ] Every entry page has breadcrumb + sidebar + prev/next.
- [ ] ⌘K palette returns correct sections from all 18 chapters.
- [ ] Node map: 9 regions + key cities, hover highlight, click → sidebar metadata.
- [ ] Time table: base Olympus = 00:00; every city shows offset + live clock; consistent.
- [ ] All 70 sections reachable in ≤ 3 clicks from home.
- [ ] Site works from a `file://` double-click.
