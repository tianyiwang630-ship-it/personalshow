# Personal Resume Website Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a GitHub Pages friendly personal resume website with a strong homepage identity, separate experience/projects/contact pages, and a lightweight verification flow.

**Architecture:** Use a static multi-page site with one shared stylesheet, one shared interaction script, and one centralized content data file that each page reads from. Normalize image asset names into a web-safe `assets/images/` directory, keep interactions light, and verify structure/content with a PowerShell smoke-test script rather than introducing a heavy app framework.

**Tech Stack:** HTML, CSS, vanilla JavaScript, PowerShell verification script, GitHub Pages static hosting

---

## File Structure

### Files to create

- `index.html`
- `experience/index.html`
- `projects/index.html`
- `contact/index.html`
- `assets/styles/site.css`
- `assets/scripts/site-data.js`
- `assets/scripts/site.js`
- `assets/scripts/home.js`
- `assets/scripts/experience.js`
- `assets/scripts/projects.js`
- `assets/scripts/contact.js`
- `assets/images/avatar.jpg`
- `assets/images/wechat-channel.png`
- `assets/images/project-paimon.png`
- `assets/images/project-skillmcp.png`
- `assets/images/project-class-audio.png`
- `scripts/verify-site.ps1`

### Existing source files to reference

- `内容.md`
- `简历_总.md`
- `网页设计风格.md`
- `头像.jpg`
- `公众号截图.png`
- `paimon.png`
- `skillmcp.png`
- `class audio.png`
- `docs/superpowers/specs/2026-03-28-personal-resume-website-design.md`

### Responsibility map

- `index.html`: homepage shell and semantic sections
- `experience/index.html`: internship timeline/detail page shell
- `projects/index.html`: project gallery/detail page shell
- `contact/index.html`: contact page shell
- `assets/styles/site.css`: global tokens, layout, typography, component styles, responsive rules
- `assets/scripts/site-data.js`: centralized structured content for homepage, experience, projects, contact
- `assets/scripts/site.js`: shared navigation state, page transitions, utility helpers
- `assets/scripts/home.js`: homepage rendering and hero composition
- `assets/scripts/experience.js`: experience page rendering
- `assets/scripts/projects.js`: projects page rendering including smaller ClassAudio image treatment
- `assets/scripts/contact.js`: contact page rendering
- `assets/images/*`: web-safe copies of curated image assets
- `scripts/verify-site.ps1`: automated smoke checks for file presence, required text, asset paths, and page linkage

### Notes before execution

- This workspace is currently not a Git repository. Keep the commit steps in the plan, but skip them until the site lives inside a Git repo.
- Use the design spec as the single source of truth for layout, tone, and content hierarchy.
- Keep the site static and framework-free unless a concrete blocker appears.

## Chunk 1: Foundation

### Task 1: Create the directory scaffold

**Files:**
- Create: `experience/index.html`
- Create: `projects/index.html`
- Create: `contact/index.html`
- Create: `assets/styles/site.css`
- Create: `assets/scripts/site-data.js`
- Create: `assets/scripts/site.js`
- Create: `assets/scripts/home.js`
- Create: `assets/scripts/experience.js`
- Create: `assets/scripts/projects.js`
- Create: `assets/scripts/contact.js`
- Create: `scripts/verify-site.ps1`

- [ ] **Step 1: Write the failing verification script skeleton**

```powershell
$required = @(
  "index.html",
  "experience/index.html",
  "projects/index.html",
  "contact/index.html",
  "assets/styles/site.css",
  "assets/scripts/site-data.js",
  "assets/scripts/site.js"
)

$missing = $required | Where-Object { -not (Test-Path $_) }
if ($missing.Count -gt 0) {
  Write-Error ("Missing required files: " + ($missing -join ", "))
  exit 1
}
```

- [ ] **Step 2: Run the verification script to confirm it fails**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: FAIL with missing file errors.

- [ ] **Step 3: Create the scaffold files and folders**

Create empty or minimal placeholder files for every path in the scaffold, using HTML boilerplate in each page file and comment placeholders in CSS/JS files.

- [ ] **Step 4: Run verification again to confirm the scaffold exists**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS for file presence, or fail later on content checks once they are added.

- [ ] **Step 5: Commit**

If the project is inside a Git repo:

```bash
git add experience/index.html projects/index.html contact/index.html assets/styles/site.css assets/scripts/site-data.js assets/scripts/site.js assets/scripts/home.js assets/scripts/experience.js assets/scripts/projects.js assets/scripts/contact.js scripts/verify-site.ps1
git commit -m "chore: scaffold resume website"
```

### Task 2: Normalize and copy visual assets

**Files:**
- Create: `assets/images/avatar.jpg`
- Create: `assets/images/wechat-channel.png`
- Create: `assets/images/project-paimon.png`
- Create: `assets/images/project-skillmcp.png`
- Create: `assets/images/project-class-audio.png`
- Modify: `scripts/verify-site.ps1`

- [ ] **Step 1: Extend the failing verification script with required asset checks**

```powershell
$required += @(
  "assets/images/avatar.jpg",
  "assets/images/wechat-channel.png",
  "assets/images/project-paimon.png",
  "assets/images/project-skillmcp.png",
  "assets/images/project-class-audio.png"
)
```

- [ ] **Step 2: Run verification to confirm asset checks fail**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: FAIL listing missing image assets.

- [ ] **Step 3: Copy root assets into web-safe filenames**

Use exact source-to-target copies:

- `头像.jpg` -> `assets/images/avatar.jpg`
- `公众号截图.png` -> `assets/images/wechat-channel.png`
- `paimon.png` -> `assets/images/project-paimon.png`
- `skillmcp.png` -> `assets/images/project-skillmcp.png`
- `class audio.png` -> `assets/images/project-class-audio.png`

- [ ] **Step 4: Run verification to confirm assets now exist**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS for asset presence.

- [ ] **Step 5: Commit**

If the project is inside a Git repo:

```bash
git add assets/images/avatar.jpg assets/images/wechat-channel.png assets/images/project-paimon.png assets/images/project-skillmcp.png assets/images/project-class-audio.png scripts/verify-site.ps1
git commit -m "chore: add website image assets"
```

## Chunk 2: Content Model

### Task 3: Centralize site content in a data file

**Files:**
- Modify: `assets/scripts/site-data.js`
- Modify: `scripts/verify-site.ps1`

- [ ] **Step 1: Add failing content assertions to the verification script**

```powershell
$mustContain = @(
  "王天一",
  "香港中文大学（深圳）",
  "金融工程",
  "Paimon Desktop",
  "skill-mcp-agent",
  "ClassAudio"
)

$rawFiles = @(
  "assets/scripts/site-data.js"
)

foreach ($file in $rawFiles) {
  $content = Get-Content $file -Raw -Encoding UTF8
  foreach ($text in $mustContain) {
    if ($content -notmatch [regex]::Escape($text)) {
      Write-Error "$file is missing required text: $text"
      exit 1
    }
  }
}
```

- [ ] **Step 2: Run verification to confirm the content assertions fail**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: FAIL because structured content has not been added yet.

- [ ] **Step 3: Implement `assets/scripts/site-data.js` with structured site data**

Use a single exported object with this shape:

```javascript
window.siteData = {
  profile: {
    name: "王天一",
    school: "香港中文大学（深圳）",
    major: "金融工程",
    tagline: "关注 AI 产品、Agent 与真实价值创造",
    avatar: "/assets/images/avatar.jpg",
    wechatChannel: {
      title: "AI 论语随笔",
      image: "/assets/images/wechat-channel.png",
      articleUrl: "https://mp.weixin.qq.com/s/WlZNMfmnLvUUwjf2Em6sBQ"
    }
  },
  vision: [
    "Agentic AI 会深度嵌入人类社会。",
    "群体智能会显著放大 AI 的能力边界。",
    "世界模型会推动通用人形机器人继续加速发展。",
    "我希望开发真正为别人创造价值的 AI 产品。"
  ],
  experience: [],
  projects: [],
  contact: {}
};
```

Then fill `experience`, `projects`, and `contact` with the approved content from `内容.md` and `简历_总.md`.

- [ ] **Step 4: Run verification to confirm site data passes content checks**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS for required content in `site-data.js`.

- [ ] **Step 5: Commit**

If the project is inside a Git repo:

```bash
git add assets/scripts/site-data.js scripts/verify-site.ps1
git commit -m "feat: add centralized site content"
```

## Chunk 3: Homepage

### Task 4: Build the homepage HTML shell

**Files:**
- Modify: `index.html`
- Test: `scripts/verify-site.ps1`

- [ ] **Step 1: Add failing homepage structure checks**

```powershell
$index = Get-Content "index.html" -Raw -Encoding UTF8
$requiredHomepageMarkers = @(
  'data-page="home"',
  'id="hero"',
  'id="vision"',
  'id="home-nav"',
  'assets/scripts/home.js'
)
foreach ($marker in $requiredHomepageMarkers) {
  if ($index -notmatch [regex]::Escape($marker)) {
    Write-Error "index.html missing homepage marker: $marker"
    exit 1
  }
}
```

- [ ] **Step 2: Run verification to confirm homepage markers fail**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: FAIL because homepage sections are not implemented yet.

- [ ] **Step 3: Implement the homepage shell**

Create semantic sections for:

- hero card with avatar/name/school/major/tagline
- wechat channel card
- AI vision section
- entry cards for `实习经历`, `项目作品`, `联系方式`

Reference scripts/styles with root-relative asset paths:

```html
<link rel="stylesheet" href="/assets/styles/site.css">
<script src="/assets/scripts/site-data.js" defer></script>
<script src="/assets/scripts/site.js" defer></script>
<script src="/assets/scripts/home.js" defer></script>
```

- [ ] **Step 4: Run verification to confirm homepage structure passes**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS for homepage structure markers.

- [ ] **Step 5: Commit**

If the project is inside a Git repo:

```bash
git add index.html scripts/verify-site.ps1
git commit -m "feat: add homepage structure"
```

### Task 5: Implement homepage rendering logic

**Files:**
- Modify: `assets/scripts/home.js`
- Modify: `assets/scripts/site.js`
- Test: `scripts/verify-site.ps1`

- [ ] **Step 1: Add failing assertions for homepage rendered content hooks**

```powershell
$homeJs = Get-Content "assets/scripts/home.js" -Raw -Encoding UTF8
$homeMarkers = @("window.siteData", "hero", "vision", "home-nav")
foreach ($marker in $homeMarkers) {
  if ($homeJs -notmatch [regex]::Escape($marker)) {
    Write-Error "assets/scripts/home.js missing logic marker: $marker"
    exit 1
  }
}
```

- [ ] **Step 2: Run verification to confirm homepage script markers fail**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: FAIL because render logic is not implemented yet.

- [ ] **Step 3: Implement minimal homepage rendering**

Use `window.siteData.profile` and `window.siteData.vision` to populate:

```javascript
const { profile, vision } = window.siteData;
document.querySelector("[data-profile-name]").textContent = profile.name;
document.querySelector("[data-profile-school]").textContent = profile.school;
document.querySelector("[data-profile-major]").textContent = profile.major;
document.querySelector("[data-profile-tagline]").textContent = profile.tagline;
```

Render the vision list and homepage navigation cards from data rather than hardcoding duplicate copy.

- [ ] **Step 4: Run verification to confirm homepage script markers pass**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS for homepage script markers.

- [ ] **Step 5: Commit**

If the project is inside a Git repo:

```bash
git add assets/scripts/home.js assets/scripts/site.js scripts/verify-site.ps1
git commit -m "feat: render homepage from shared data"
```

### Task 6: Apply homepage visual system and responsive layout

**Files:**
- Modify: `assets/styles/site.css`
- Test: `scripts/verify-site.ps1`

- [ ] **Step 1: Add failing style-token checks**

```powershell
$css = Get-Content "assets/styles/site.css" -Raw -Encoding UTF8
$requiredCssMarkers = @(
  "--accent",
  "--bg",
  ".hero-card",
  ".nav-card",
  "@media"
)
foreach ($marker in $requiredCssMarkers) {
  if ($css -notmatch [regex]::Escape($marker)) {
    Write-Error "site.css missing style marker: $marker"
    exit 1
  }
}
```

- [ ] **Step 2: Run verification to confirm style markers fail**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: FAIL because the visual system is not implemented yet.

- [ ] **Step 3: Implement the shared visual system**

Include:

- dark/high-contrast base colors plus bright yellow accent
- large-radius card system
- generous spacing and typography scale
- subtle hover/lift effects
- mobile breakpoint that stacks the hero card vertically

Add a dedicated ClassAudio size utility now for later reuse:

```css
.project-card--compact-image .project-card__image {
  max-width: 220px;
}
```

- [ ] **Step 4: Run verification to confirm style markers pass**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS for CSS marker checks.

- [ ] **Step 5: Commit**

If the project is inside a Git repo:

```bash
git add assets/styles/site.css scripts/verify-site.ps1
git commit -m "feat: add homepage visual system"
```

## Chunk 4: Detail Pages

### Task 7: Build the experience page

**Files:**
- Modify: `experience/index.html`
- Modify: `assets/scripts/experience.js`
- Test: `scripts/verify-site.ps1`

- [ ] **Step 1: Add failing experience page checks**

```powershell
$experienceHtml = Get-Content "experience/index.html" -Raw -Encoding UTF8
$experienceJs = Get-Content "assets/scripts/experience.js" -Raw -Encoding UTF8
$experienceMarkers = @("美团", "ATM", "国投", "信达")
foreach ($marker in $experienceMarkers) {
  if ($experienceJs -notmatch [regex]::Escape($marker)) {
    Write-Error "Experience page logic missing marker: $marker"
    exit 1
  }
}
```

- [ ] **Step 2: Run verification to confirm experience page checks fail**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: FAIL because experience page rendering is not implemented yet.

- [ ] **Step 3: Implement the experience page**

Render internship entries from `window.siteData.experience` using a consistent card template:

```javascript
entry.innerHTML = `
  <article class="timeline-card">
    <p class="timeline-card__meta">${item.org} · ${item.role} · ${item.period}</p>
    <h2>${item.title}</h2>
    <p>${item.summary}</p>
    <ul>${item.highlights.map(text => `<li>${text}</li>`).join("")}</ul>
  </article>
`;
```

- [ ] **Step 4: Run verification to confirm experience page checks pass**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS for experience markers.

- [ ] **Step 5: Commit**

If the project is inside a Git repo:

```bash
git add experience/index.html assets/scripts/experience.js scripts/verify-site.ps1
git commit -m "feat: add experience page"
```

### Task 8: Build the projects page

**Files:**
- Modify: `projects/index.html`
- Modify: `assets/scripts/projects.js`
- Modify: `assets/styles/site.css`
- Test: `scripts/verify-site.ps1`

- [ ] **Step 1: Add failing project page checks**

```powershell
$projectsJs = Get-Content "assets/scripts/projects.js" -Raw -Encoding UTF8
$projectMarkers = @(
  "Paimon Desktop",
  "skill-mcp-agent",
  "ClassAudio",
  "project-class-audio.png",
  "project-card--compact-image"
)
foreach ($marker in $projectMarkers) {
  if ($projectsJs -notmatch [regex]::Escape($marker) -and (Get-Content "assets/styles/site.css" -Raw -Encoding UTF8) -notmatch [regex]::Escape($marker)) {
    Write-Error "Projects page missing marker: $marker"
    exit 1
  }
}
```

- [ ] **Step 2: Run verification to confirm project page checks fail**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: FAIL because project rendering and compact ClassAudio handling are not implemented yet.

- [ ] **Step 3: Implement the projects page with image-aware rendering**

Render the project cards from `window.siteData.projects`, and add a conditional class for ClassAudio:

```javascript
const compactImageClass = item.slug === "class-audio" ? "project-card--compact-image" : "";
card.className = `project-card ${compactImageClass}`;
```

Each project should render:

- name
- one-line positioning
- value
- role
- GitHub link
- image preview

- [ ] **Step 4: Run verification to confirm project page checks pass**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS for project markers and ClassAudio compact-image handling.

- [ ] **Step 5: Commit**

If the project is inside a Git repo:

```bash
git add projects/index.html assets/scripts/projects.js assets/styles/site.css scripts/verify-site.ps1
git commit -m "feat: add project gallery"
```

### Task 9: Build the contact page

**Files:**
- Modify: `contact/index.html`
- Modify: `assets/scripts/contact.js`
- Test: `scripts/verify-site.ps1`

- [ ] **Step 1: Add failing contact page checks**

```powershell
$contactMarkers = @(
  "121090565@link.cuhk.edu.cn",
  "18923817830",
  "GitHub"
)
$contactJs = Get-Content "assets/scripts/contact.js" -Raw -Encoding UTF8
foreach ($marker in $contactMarkers) {
  if ($contactJs -notmatch [regex]::Escape($marker)) {
    Write-Error "Contact page missing marker: $marker"
    exit 1
  }
}
```

- [ ] **Step 2: Run verification to confirm contact page checks fail**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: FAIL because contact page content is not implemented yet.

- [ ] **Step 3: Implement the contact page**

Render contact cards from shared data, keeping the page intentionally minimal:

```javascript
const items = [
  { label: "邮箱", value: contact.email, href: `mailto:${contact.email}` },
  { label: "电话 / 微信", value: contact.phone, href: `tel:${contact.phone}` },
  { label: "GitHub", value: contact.githubLabel, href: contact.githubUrl }
];
```

- [ ] **Step 4: Run verification to confirm contact page checks pass**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS for contact markers.

- [ ] **Step 5: Commit**

If the project is inside a Git repo:

```bash
git add contact/index.html assets/scripts/contact.js scripts/verify-site.ps1
git commit -m "feat: add contact page"
```

## Chunk 5: Integration and Final Verification

### Task 10: Add shared navigation and page polish

**Files:**
- Modify: `assets/scripts/site.js`
- Modify: `assets/styles/site.css`
- Modify: `index.html`
- Modify: `experience/index.html`
- Modify: `projects/index.html`
- Modify: `contact/index.html`
- Test: `scripts/verify-site.ps1`

- [ ] **Step 1: Add failing shared-nav checks**

```powershell
$pages = @("index.html", "experience/index.html", "projects/index.html", "contact/index.html")
foreach ($page in $pages) {
  $content = Get-Content $page -Raw -Encoding UTF8
  foreach ($href in @("/","/experience/","/projects/","/contact/")) {
    if ($content -notmatch [regex]::Escape($href)) {
      Write-Error "$page missing shared nav link: $href"
      exit 1
    }
  }
}
```

- [ ] **Step 2: Run verification to confirm shared-nav checks fail**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: FAIL until all pages share the same primary navigation.

- [ ] **Step 3: Implement shared navigation, footer, and micro-interactions**

Add:

- consistent back/home navigation
- current-page highlighting
- subtle load-in transitions
- shared footer with copyright/name

- [ ] **Step 4: Run verification to confirm shared-nav checks pass**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS for shared navigation markers.

- [ ] **Step 5: Commit**

If the project is inside a Git repo:

```bash
git add index.html experience/index.html projects/index.html contact/index.html assets/scripts/site.js assets/styles/site.css scripts/verify-site.ps1
git commit -m "feat: add shared site navigation"
```

### Task 11: Run final manual and automated verification

**Files:**
- Test: `scripts/verify-site.ps1`

- [ ] **Step 1: Run the automated smoke test**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

Expected: PASS with no missing file, text, or navigation errors.

- [ ] **Step 2: Run a local static preview**

Run:

```powershell
python -m http.server 4173
```

Expected: Local preview available at `http://localhost:4173`.

- [ ] **Step 3: Manually verify the main flows**

Check:

- homepage loads with avatar, school, major, wechat card, AI vision, and entry cards
- homepage cards navigate correctly to all three detail pages
- project images load correctly
- `ClassAudio` image appears at a smaller preview size than the other project images
- mobile responsive layout holds together at narrow widths

- [ ] **Step 4: Optional repository commit**

If the project is inside a Git repo:

```bash
git add .
git commit -m "feat: complete personal resume website"
```

## Execution Notes

- Keep copy concise on the homepage; resist the urge to paste full resume paragraphs there.
- Pull final experience/project wording from `简历_总.md`, but edit for readability rather than pasting verbatim.
- Preserve the visual direction from `网页设计风格.md`: bright accent color, large radii, card layout, generous whitespace, flat/lightweight feel.
- Avoid introducing a build step unless static HTML/CSS/JS proves insufficient.
- If GitHub Pages publishing later requires a custom base path, prefer root-relative navigation review before adding extra tooling.
