# Website Photos — Upload Guide

To add or replace any picture on the website, just **open the matching folder below on GitHub** and click **Add file → Upload files** (drag & drop your `.jpg`, `.png`, or `.webp` photos).

No coding, no admin login, and no redeploying needed — the website fetches photos directly from this `images/` folder using the GitHub API.

---

## Where Each Folder Appears on the Site

| Folder | Where the Photos Appear | Notes |
| --- | --- | --- |
| `images/hero/` | Intro slideshow & Home hero carousel | Up to 4 photos (sorted alphabetically: `1.jpg`, `2.jpg`, …) |
| `images/home-about/` | Home page "Rooted in Seva" collage | 1st photo = main card, 2nd photo = corner card |
| `images/about/` | About Us page | Name a photo `banner.jpg` for the top banner; other photos fill the Emblem card |
| `images/programs/health/` | **Health & Wellness** card & showcase | 1st photo = main cover; up to 3 photos show as thumbnails |
| `images/programs/environment/` | **Environmental Sustainability** | 1st photo = main cover; up to 3 thumbnails |
| `images/programs/education/` | **Education & Skill Development** | 1st photo = main cover; up to 3 thumbnails |
| `images/programs/legal/` | **Legal Aid & Advocacy** | 1st photo = main cover; up to 3 thumbnails |
| `images/programs/livelihood/` | **Livelihoods & Microfinance** | 1st photo = main cover; up to 3 thumbnails |
| `images/testimonials/` | Home page "Voices of Change" avatars | 1st, 2nd, 3rd photos map to the 3 testimonials |
| `images/contact/` | Contact Us page | `banner.jpg` = top banner; other photo = region card |
| `images/gallery/<Category>/` | **Gallery page** under that filter tab | Subfolders: `Education`, `Health`, `Environment`, `Livelihood`, `Community`, `Legal Aid`. Photos automatically receive clean category titles (raw file names are never shown). |

---

## Prefer Uploading Directly Into `images/` Without Opening Subfolders?

You can also drop files straight into `images/` using any of these names (`.jpg`, `.png`, `.webp`, etc.):

- **Hero / Slides:** `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`, `hero-4.jpg`
- **Home Story:** `home-about-1.jpg`, `home-about-2.jpg`
- **About Page:** `about-hero.jpg`, `about-1.jpg`, `about-2.jpg`
- **Programs:** `programs-hero.jpg`, `program-health.jpg`, `program-environment.jpg`, `program-education.jpg`, `program-legal.jpg`, `program-livelihood.jpg` *(add `-2`, `-3` for extra thumbnails)*
- **Testimonials:** `testimonial-1.jpg`, `testimonial-2.jpg`, `testimonial-3.jpg`
- **Gallery & Contact:** `gallery-hero.jpg`, `contact-hero.jpg`, `contact-region.jpg`
- **Any other photo** dropped directly in `images/` automatically appears in the **Gallery** under **Community**.
