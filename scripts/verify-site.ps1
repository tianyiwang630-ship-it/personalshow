$required = @(
  "index.html",
  "experience/index.html",
  "projects/index.html",
  "contact/index.html",
  "assets/styles/site.css",
  "assets/scripts/site-data.js",
  "assets/scripts/site.js",
  "assets/images/avatar.jpg",
  "assets/images/wechat-channel.png",
  "assets/images/project-paimon.png",
  "assets/images/project-skillmcp.png",
  "assets/images/project-class-audio.png"
)

$missing = $required | Where-Object { -not (Test-Path $_) }
if ($missing.Count -gt 0) {
  Write-Error ("Missing required files: " + ($missing -join ", "))
  exit 1
}

$mustContain = @(
  "window.siteData",
  "twang121@usc.edu",
  "18923817830",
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

$index = Get-Content "index.html" -Raw -Encoding UTF8
$requiredHomepageMarkers = @(
  'data-page="home"',
  'data-profile-name',
  'id="education-list"',
  'data-profile-tagline',
  'id="vision-list"',
  'id="home-nav-list"'
)

foreach ($marker in $requiredHomepageMarkers) {
  if ($index -notmatch [regex]::Escape($marker)) {
    Write-Error "index.html missing homepage marker: $marker"
    exit 1
  }
}

$homeJs = Get-Content "assets/scripts/home.js" -Raw -Encoding UTF8
$homeMarkers = @("window.siteData", "vision-list", "home-nav-list", "education-list", "profile.education")
foreach ($marker in $homeMarkers) {
  if ($homeJs -notmatch [regex]::Escape($marker)) {
    Write-Error "assets/scripts/home.js missing logic marker: $marker"
    exit 1
  }
}

$css = Get-Content "assets/styles/site.css" -Raw -Encoding UTF8
$requiredCssMarkers = @(
  "--accent",
  "--bg",
  ".hero-card",
  ".nav-card",
  ".project-card--compact-image",
  "@media"
)
foreach ($marker in $requiredCssMarkers) {
  if ($css -notmatch [regex]::Escape($marker)) {
    Write-Error "assets/styles/site.css missing style marker: $marker"
    exit 1
  }
}

$experienceHtml = Get-Content "experience/index.html" -Raw -Encoding UTF8
$requiredExperienceMarkers = @(
  'data-page="experience"',
  'id="experience-list"',
  'assets/scripts/experience.js'
)
foreach ($marker in $requiredExperienceMarkers) {
  if ($experienceHtml -notmatch [regex]::Escape($marker)) {
    Write-Error "experience/index.html missing marker: $marker"
    exit 1
  }
}

$experienceJs = Get-Content "assets/scripts/experience.js" -Raw -Encoding UTF8
foreach ($marker in @("window.siteData.experience", "timeline-card", "item.org", "item.role", "item.highlights")) {
  if ($experienceJs -notmatch [regex]::Escape($marker)) {
    Write-Error "assets/scripts/experience.js missing marker: $marker"
    exit 1
  }
}

$projectsHtml = Get-Content "projects/index.html" -Raw -Encoding UTF8
$requiredProjectMarkers = @(
  'data-page="projects"',
  'id="project-grid"',
  'assets/scripts/projects.js'
)
foreach ($marker in $requiredProjectMarkers) {
  if ($projectsHtml -notmatch [regex]::Escape($marker)) {
    Write-Error "projects/index.html missing marker: $marker"
    exit 1
  }
}

$projectsJs = Get-Content "assets/scripts/projects.js" -Raw -Encoding UTF8
foreach ($marker in @("window.siteData.projects", "compactImageClass", "project-card--compact-image", "item.name", "item.githubUrl")) {
  if ($projectsJs -notmatch [regex]::Escape($marker)) {
    Write-Error "assets/scripts/projects.js missing marker: $marker"
    exit 1
  }
}

$contactHtml = Get-Content "contact/index.html" -Raw -Encoding UTF8
$requiredContactMarkers = @(
  'data-page="contact"',
  'id="contact-grid"',
  'assets/scripts/contact.js'
)
foreach ($marker in $requiredContactMarkers) {
  if ($contactHtml -notmatch [regex]::Escape($marker)) {
    Write-Error "contact/index.html missing marker: $marker"
    exit 1
  }
}

$contactJs = Get-Content "assets/scripts/contact.js" -Raw -Encoding UTF8
foreach ($marker in @("window.siteData.contact", "contact-card__value", "item.href", "GitHub")) {
  if ($contactJs -notmatch [regex]::Escape($marker)) {
    Write-Error "assets/scripts/contact.js missing marker: $marker"
    exit 1
  }
}

Write-Output "Foundation, homepage, and detail-page scaffolding are present."
