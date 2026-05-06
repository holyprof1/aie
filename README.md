# Atlantic Imports & Exports Limited Website

Static multi-page website for Atlantic Imports & Exports Limited (AIE), built for `https://www.aie.ng`.

## Description

This project delivers a professional, mobile-first company website for AIE with:

- Home, About, Services, Projects, Partners, Contact, Privacy Policy and Terms of Use pages
- Shared styling and JavaScript for a fast static deployment
- SEO-focused metadata, canonicals, Open Graph tags and JSON-LD schema
- `robots.txt` and `sitemap.xml`
- Accessible navigation, focus states and mobile menu behavior
- Conservative project and partner presentation without unsupported claims

## Local preview

Open `index.html` directly in a browser for a quick preview, or serve the folder locally:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deployment notes

- Deploy the repository as a static site to your preferred host.
- Point the production domain to `https://www.aie.ng`.
- Keep the canonical URLs aligned with the live domain.
- Replace placeholder project visuals with approved AIE photography when available.
- Replace partner placeholder cards with approved logos only after permission and asset confirmation.

## File structure

```text
.
|-- index.html
|-- about.html
|-- services.html
|-- projects.html
|-- partners.html
|-- contact.html
|-- privacy.html
|-- terms.html
|-- robots.txt
|-- sitemap.xml
|-- assets/
|   |-- css/styles.css
|   |-- js/main.js
|   `-- images/
|       |-- aie-brand.png
|       |-- favicon.svg
|       `-- projects/
```

## SEO checklist completed

- Unique page titles and meta descriptions
- Canonical tags on all pages
- Open Graph and Twitter metadata
- JSON-LD schema for organization, local business, services and breadcrumbs
- Semantic page structure with one `h1` per page
- Descriptive image `alt` text
- `robots.txt` added
- `sitemap.xml` added
- Internal page linking added
- Local SEO references to Magboro, Ogun State, Lagos and Nigeria

## Maintenance notes

- Update `sitemap.xml` when page URLs change.
- Refresh legal pages if privacy or usage terms change.
- Keep contact details in sync across all pages and schema blocks.
