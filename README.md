# Neha Bajjuri: portfolio

My personal site, covering my experience, projects, skills and resume.

It is a React single-page app with plain CSS and no backend. All the text lives in two data files, so most updates don't touch a component.

**Contents:** [Features](#features) · [Tech stack](#tech-stack) · [Getting started](#getting-started) · [Architecture](#architecture) · [What each part does](#what-each-part-does) · [How it flows](#how-it-flows) · [Project structure](#project-structure) · [Editing the content](#editing-the-content) · [Testing](#testing) · [Deployment](#deployment) · [Troubleshooting](#troubleshooting)

## Features

- **Four pages:** home, experience, projects and resume, with client-side routing.
- **Project write-ups:** each project has a summary, and an expandable "How it works" section for the technical detail. Some also have a flow diagram, a worked example or a screenshot.
- **Resume viewer:** the PDF is shown on the page, with buttons to open or download it.
- **Responsive:** the layout adapts from desktop to phone, with a collapsible menu on small screens.
- **Accessible:** skip link, labelled navigation, a menu that closes with Escape, and support for reduced motion.
- **Self-hosted assets:** fonts and the PDF worker are served with the site, not from a third-party CDN.

## Tech stack

| Area | Technology |
| --- | --- |
| UI | React 18 |
| Routing | React Router 7 |
| Styling | Plain CSS with custom properties, dark theme |
| Resume viewer | react-pdf 9 (PDF.js) |
| Fonts | Inter and IBM Plex Mono, through Fontsource |
| Build tooling | Create React App (react-scripts 5) |
| Testing | Jest and React Testing Library |
| Hosting | Netlify |

## Getting started

### 1. Install the prerequisites

- [Node.js](https://nodejs.org/) 20 or later, which React Router 7 requires. npm comes with it.
- [Git](https://git-scm.com/)

Check the versions:

```bash
node -v
npm -v
git --version
```

### 2. Get the code

```bash
git clone https://github.com/NehaBajjuri/Neha_Portfolio.git
cd Neha_Portfolio
```

### 3. Install the dependencies

```bash
npm install
```

There is nothing else to configure: no environment variables, API keys or database.

### 4. Start the site

```bash
npm start
```

Open <http://localhost:3000>. The page reloads as you edit. Press `Ctrl+C` in the terminal to stop.

### 5. Run the tests

```bash
npm test
```

This starts watch mode, which reruns tests as files change. Press `q` to quit.

### 6. Build for production

```bash
npm run build
```

The optimized site is written to `build/`. To try it locally, run `npx serve -s build` and open the address it prints. The `-s` option makes addresses such as `/about` work.

`npm start` and `npm run build` both run `scripts/copy-pdf-worker.js` first, so the resume viewer needs no separate setup.

## Architecture

Everything runs in the browser. Netlify only serves static files, and there is no backend, database or API of its own.

```mermaid
flowchart TD
    Visitor["Visitor's browser"] -->|requests a page| Netlify["Netlify<br/>static hosting"]
    Netlify -->|"index.html, JS, CSS, fonts"| Index["index.js<br/>fonts, styles, React root"]
    Index --> App["App.js<br/>router and page layout"]

    App --> Shell["On every page<br/>ScrollToTop, Navbar, Footer"]
    App --> Home["Home"]
    App --> About["About"]
    App --> Projects["Projects"]
    App -. "loaded on demand" .-> Resume["ResumeNew"]

    Profile[("data/profile.js")] --> Shell
    Profile --> Home
    Profile --> About
    ProjectData[("data/projects.js")] --> Home
    ProjectData --> Projects
    PDF[("Neha_Bajjuri.pdf")] --> Resume
```

The code has four layers:

| Layer | Files | Responsibility |
| --- | --- | --- |
| Entry and routing | `src/index.js`, `src/App.js` | Start React, choose the page for each address |
| Pages | `Home`, `About`, `Projects`, `ResumeNew` | Read the data and arrange it |
| Reusable components | `ExperienceItem`, `FeaturedProject`, `Section`, `Tags` and others | Display what they are given through props |
| Content | `src/data/`, `src/Assets/` | Text, images and the resume PDF |

Data moves one way, from the content files to pages to components. The only state is local: whether the menu is open, and the width of the resume.

### Routes

| Address | Page | Shows |
| --- | --- | --- |
| `/` | `Home` | Introduction, short experience, projects and skills |
| `/about` | `About` | Full experience, education and interests |
| `/project` | `Projects` | Every project with its details |
| `/resume` | `ResumeNew` | Resume preview, open and download |
| Anything else | | Redirects to `/` |

### Design choices

- **The resume page loads separately.** The PDF viewer is large, so `React.lazy` downloads it only when someone opens `/resume`.
- **Content is separate from components.** Updating a job or project means editing data, not JSX.
- **The PDF worker is copied at build time.** It always matches the installed PDF.js version and doesn't depend on a CDN.
- **Styling has two layers.** `index.css` holds the design tokens (colors, type, spacing) and base styles. `style.css` holds layout and component styles.

## What each part does

### Entry and layout

| Part | What it does |
| --- | --- |
| `index.js` | Loads the fonts and stylesheets, then renders `App` into the page |
| `App.js` | Defines the routes, places the navbar and footer around each page, adds the skip link, and shows "Loading…" while the resume code downloads |
| `Navbar.js` | Shows the name and main links. On small screens it becomes a menu that closes on navigation or Escape |
| `Footer.js` | Shows the contact section, with email and social links |
| `ScrollToTop.js` | Displays nothing. Sets the page title, then scrolls to the linked section or the top |

### Pages

| Part | What it does |
| --- | --- |
| `Home/Home.js` | Shows the introduction, key facts, short experience, featured projects, a list of the other projects, and skills |
| `About/About.js` | Shows full work experience, education and interests |
| `Projects/Projects.js` | Shows featured projects in a large layout, then the rest as a grid of cards |
| `Resume/ResumeNew.js` | Draws the first page of the PDF to fit the screen, with open and download buttons |

### Reusable components

| Part | Used by | What it does |
| --- | --- | --- |
| `About/ExperienceItem.js` | Home, About | Shows one job: a summary and key figure, or every bullet and the stack when `detailed` is set |
| `Projects/FeaturedProject.js` | Home, Projects | Shows a project in the large layout, with a visual beside the text |
| `Projects/ProjectCards.js` | Projects | Shows a project as a card and skips any optional part that is missing |
| `Projects/Details.js` | Featured projects, cards | The expandable "How it works" section |
| `Projects/Visuals.js` | Featured projects, cards | `Flow` draws a project's steps in order. `MatchExample` shows how GoTrade fills orders by price, then time |
| `shared/Section.js` | Home, About | Lays out a section with its heading on the left and content on the right |
| `shared/Tags.js` | Jobs, projects | Shows a list of technologies |

### Content and scripts

| Part | What it does |
| --- | --- |
| `data/profile.js` | Holds the profile, links, experience, education, interests and skills |
| `data/projects.js` | Holds every project, including its stack, flow, details and repository link |
| `scripts/copy-pdf-worker.js` | Copies the PDF.js worker from `node_modules` into `public/`. Git ignores the copy |
| `public/_redirects` | Tells Netlify to return `index.html` for addresses that aren't files |

### Services and libraries

| Name | Role |
| --- | --- |
| Netlify | Hosts the built site, publishes `main` and builds pull request previews |
| React Router | Matches addresses to pages without reloading the site |
| react-pdf and PDF.js | Read and draw the resume. The parsing runs in a web worker, so the page stays responsive |
| Fontsource | Supplies the fonts as npm packages, so they are served with the site |
| Create React App | Runs the development server, tests and production build |

## How it flows

### Opening a page

```mermaid
sequenceDiagram
    actor Visitor
    participant Netlify
    participant App as App (React Router)
    participant Page
    participant Data as src/data

    Visitor->>Netlify: Open /about
    Netlify-->>Visitor: index.html, through the _redirects rule
    Visitor->>App: Load the scripts and start React
    App->>Page: Match /about and render About
    Page->>Data: Read experience and education
    Data-->>Page: Content
    Page-->>Visitor: Page between the navbar and footer
```

The data files are bundled with the site, so reading them makes no network request.

### Moving between pages

1. The visitor clicks a link, and React Router changes the address without reloading the site.
2. `App` swaps the page. The navbar and footer stay in place.
3. `ScrollToTop` updates the page title, then scrolls to the linked section (such as `/#skills`) or to the top.
4. `Navbar` closes the mobile menu if it was open.

### Showing a project

```mermaid
flowchart LR
    Data[("projects.js")] --> Check{"featured?"}
    Check -->|yes| Featured["FeaturedProject<br/>Home and Projects pages"]
    Check -->|no| List["Short list entry<br/>Home page"]
    Check -->|no| Card["ProjectCard<br/>Projects page"]
    List -->|"links to /project#id"| Card
```

### Viewing the resume

```mermaid
flowchart TD
    Open["Visitor opens /resume"] --> Load["Download the resume code<br/>and show Loading…"]
    Load --> Measure["Measure the available width<br/>up to 860px"]
    Measure --> Draw["react-pdf draws page 1"]
    Draw --> OK{"Loaded?"}
    OK -->|yes| Show["Show the preview"]
    OK -->|no| Message["Show a message pointing<br/>to the Open PDF button"]
    Show -->|window resized| Measure
```

### Publishing a change

1. Edit the content or code, and check it with `npm start` and `npm test`.
2. Push a branch and open a pull request. Netlify builds a preview.
3. Merge into `main`. Netlify builds and publishes the site.

## Project structure

```text
Neha_Portfolio/
├── public/
│   ├── _redirects              Netlify rule for client-side routing
│   ├── index.html              Page shell, default title and sharing tags
│   └── ...                     Favicons, manifest, robots.txt
├── scripts/
│   └── copy-pdf-worker.js      Runs before start and build
└── src/
    ├── index.js                Entry point
    ├── App.js                  Routes and page layout
    ├── App.test.js             Tests
    ├── setupTests.js           Test environment setup
    ├── index.css               Design tokens and base styles
    ├── style.css               Layout and component styles
    ├── Assets/                 Resume PDF and project images
    ├── data/
    │   ├── profile.js          Profile, experience, education, skills
    │   └── projects.js         Projects
    └── components/
        ├── Navbar.js
        ├── Footer.js
        ├── ScrollToTop.js      Page titles and scroll position
        ├── Home/               Home page
        ├── About/              Experience page and job entries
        ├── Projects/           Projects page, cards, details, diagrams
        ├── Resume/             PDF viewer
        └── shared/             Section layout and technology tags
```

## Editing the content

| What | Where |
| --- | --- |
| Name, headline, links, experience, education, skills | `src/data/profile.js` |
| Projects | `src/data/projects.js` |
| Resume | Replace `src/Assets/Neha_Bajjuri.pdf`, keeping the file name |
| Page titles | `src/components/ScrollToTop.js` |
| Default title and sharing description | `public/index.html` |
| Colors, type and spacing | `src/index.css` |
| Layout and component styles | `src/style.css` |

### Adding a project

Add an object to the `projects` array in `src/data/projects.js`. It then appears on both the home and projects pages, in array order within its group (featured or not).

```js
{
  id: "my-project",              // unique, also the link: /project#my-project
  title: "My Project",
  category: "Backend",
  status: "Personal project",
  year: "2025",                  // optional
  summary: "What it does, in a sentence or two.",
  stack: ["Go", "PostgreSQL"],
  flow: [["Client"], ["API"], ["Database"]],
  details: [["Design", "How this part works."]],
  repo: github("my-project"),    // optional
}
```

- For a standard card, `stack`, `flow`, `details` and `image` are all optional. An `image` takes the place of the flow diagram.
- Add `featured: true` for the larger layout. Featured projects need `stack`, `details` and `flow`, and don't show an `image`.

## Testing

```bash
npm test
```

The tests render the whole app and check that:

- the home page shows the headline, both jobs and the contact email
- the navigation opens the projects page, with every project listed
- the menu button reports its state and closes with Escape
- unknown addresses go to the home page

They read from the data files, so editing content doesn't normally break them.

## Deployment

Netlify publishes `main` and builds a preview for each pull request.

To host it elsewhere, run `npm run build` and serve the `build/` folder. Set the host to return `index.html` for unknown paths. Without that, opening `/about` directly gives a 404, because routing happens in the browser.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Resume preview doesn't load | Run `npm install`, then restart with `npm start` to copy the PDF worker again |
| `/about` gives a 404 on a new host | Add the `index.html` fallback described in [Deployment](#deployment) |
| Port 3000 is in use | Accept the prompt to use another port |
| Install or start fails with engine or syntax errors | Check that `node -v` is 20 or later |

## License

[Apache 2.0](LICENSE)
