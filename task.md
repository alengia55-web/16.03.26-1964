# Multi-Language Implementation Task

## Goal
Add Greek, French, Spanish, German language support with:
- Language-specific URL routes (/el, /fr, /es, /de) + default English (/)
- Full SEO: hreflang tags, per-language meta tags, structured data
- AI search engine optimization (natural language content in each language)

## Languages
1. **English** (default) — `/`
2. **Greek** (Ελληνικά) — `/el`
3. **French** (Français) — `/fr`
4. **Spanish** (Español) — `/es`
5. **German** (Deutsch) — `/de`

## Architecture
- Create a translations object with all content in 5 languages
- Language context/provider for switching
- Language switcher in navbar
- Per-language routes in app.tsx
- Per-language structured data & meta tags
- Update sitemap.xml with all language URLs
- hreflang tags pointing between all versions

## Progress
- [ ] Create translations file
- [ ] Language context & provider
- [ ] Language switcher UI in navbar
- [ ] Update app.tsx with routes
- [ ] Update index.tsx to use translations
- [ ] Per-language meta tags & structured data
- [ ] Update sitemap.xml
- [ ] Update index.html with hreflang
- [ ] Test all routes
