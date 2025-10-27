
# Arcana Fetch

A lightweight React + Vite frontend prototype for managing research papers: search external libraries, upload PDFs for processing, organize a local library, and export selected data.

This repository contains a front-end UI (no backend included) with the following pages/components implemented:

- Search: query multiple digital libraries (simulated), filter sources, remove duplicates, and select results. (src/pages/SearchPage.tsx)
- Upload: drag-and-drop or browse and upload PDF files (client-side simulated upload/processing), show processing state, detect duplicates and display extracted sections. (src/pages/UploadPage.tsx)
- Library: browse and filter a local library of papers, grid/list views, category overview, and paper detail cards. (src/pages/LibraryPage.tsx)
- Export: configure export format (CSV/Excel/JSON), select fields and categories, and download a mock export file. (src/pages/ExportPage.tsx)
- Routing and layout are provided via React Router and a shared Layout component. (src/App.tsx, src/components/Layout.tsx)

Quick status

- UI: implemented using shadcn-ui style components (Radix + Tailwind helpers)
- Data interactions: mocked/simulated in the UI (no remote API wired). The components and pages are ready to be connected to real APIs.

Tech stack

- Vite + TypeScript
- React 18
- Tailwind CSS
- shadcn-ui (Radix-based UI primitives)
- @tanstack/react-query (client-side query provider present)

Scripts

- npm run dev — start dev server (Vite)
- npm run build — build production assets
- npm run preview — preview built assets
- npm run lint — run ESLint

How to run (local)

1. Install dependencies

```bash
npm install
```

2. Start the dev server

```bash
npm run dev
```

3. Open http://localhost:5173 (or the URL printed by Vite)

Notes on the current implementation

- Functionality is primarily UI and mock logic — search, upload, and export flows are simulated with placeholder data and timeouts. Integrations (e.g., querying remote digital libraries, real PDF processing/extraction, persistent storage) are not included and should be added server-side or via API endpoints.
- The Upload page accepts PDF files client-side and simulates processing and extraction. Duplicate detection and categorization are mocked.
- The Export page builds a mock file and triggers a download to demonstrate the export flow.

Where to start extending

- Connect a backend service to power search results and store uploaded/processed papers.
- Replace mock data with API responses, and wire up file uploads to a processing pipeline (serverless function, microservice, or third-party API).
- Persist the library state in a database and fetch it in `LibraryPage`.

Contributing

PRs welcome. Please open issues for feature requests or major changes.

License

This project has no license specified. Add a LICENSE file if you plan to open-source it.

---

If you want, I can also update this README with setup examples for integrating a simple Express/Koa backend or adding end-to-end tests — tell me which direction you prefer.
