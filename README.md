# O+N The Design Studio

    npm install
    npm run dev                        # local development
    npm run build                      # production site in dist/
    npx vite build --mode single       # one double-clickable HTML file in dist-single/

- Brand name, contacts, projects, services and all copy lists: `src/data.js`
  (headline and paragraph text sits in the matching file in `src/components/`)
- Photos: `src/assets/img/` (replace with files of the same name)
- Logo: `Mark` in `src/lib.jsx`
- Page title and description: `index.html`

Before going live: replace the placeholder phone, email and address, and check the Instagram handle. The room images are
3D renders, and project names and project facts are invented, so replace them with real work.
The booking form opens the visitor's email app; connect a form service or database to collect
requests directly.
