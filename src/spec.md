# Specification

## Summary
**Goal:** Replace the site’s generated branding logo with the uploaded logo and add responsive photo galleries to the Sheep and Goats livestock listings.

**Planned changes:**
- Add `Logo.png` as a frontend static asset and update header/footer to use it in place of the generated logo while keeping existing layout/navigation behavior intact.
- Add a multi-image gallery UI to the Sheep listing in the Offerings section with thumbnail selection and a main preview.
- Add a multi-image gallery UI to the Goats listing in the Offerings section with thumbnail selection and a main preview.
- Add a click/tap lightbox (modal) for each gallery with next/previous navigation and a clear close control.
- Serve all livestock gallery images from frontend static assets with stable public paths and include a graceful fallback UI if an image fails to load.

**User-visible outcome:** The site header and footer show the uploaded Zam Zam Agro Farms logo, and visitors can browse multiple photos for Sheep and Goats listings via thumbnails and a larger lightbox preview on mobile and desktop.
