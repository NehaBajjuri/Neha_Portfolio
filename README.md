# Neha Bajjuri: portfolio

My personal site, covering my experience, projects, skills and resume. It is a React single-page app with plain CSS.

## Run it

Requires Node.js 18 or later.

```bash
npm install
npm start        # development server on http://localhost:3000
npm test         # tests
npm run build    # production build in build/
```

## Edit the content

| What | Where |
| --- | --- |
| Name, headline, links, experience, education, skills | `src/data/profile.js` |
| Projects | `src/data/projects.js` |
| Resume PDF | `src/Assets/Neha_Bajjuri.pdf` |
| Colors, type and spacing | `src/index.css` |
| Layout and components | `src/style.css` |
| Page title and sharing description | `public/index.html` |

## Pages

| Address | Page |
| --- | --- |
| `/` | Home |
| `/about` | Experience and education |
| `/project` | Projects |
| `/resume` | Resume |

Netlify publishes `main` and builds a preview for each pull request. `public/_redirects` lets all four addresses open directly, because routing happens in the browser.

## Built with

React 17, React Router 6, react-pdf and Create React App. Fonts are Inter and IBM Plex Mono, served with the site.

## License

[Apache 2.0](LICENSE)
