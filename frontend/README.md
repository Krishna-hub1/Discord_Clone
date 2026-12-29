# Discord Clone Frontend

The frontend is a Discord-inspired authentication interface built with React, TypeScript, and Vite. It includes responsive login and registration views, client-side form validation, password visibility controls, and switches between the two forms.

## Requirements

- Node.js (LTS recommended)
- npm

## Getting started

From this folder, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
src/
├── components/auth/  # Auth forms, fields, branding, and social buttons
├── pages/            # Authentication page and login/register layout
├── types/            # Shared TypeScript types
├── main.tsx          # React entry point
└── styles.css        # Global and responsive styles
```

## Authentication status

Login and registration currently validate form input in the browser. The Django API and social sign-in providers are not connected yet, so submitting valid details displays an informational message instead of creating a session or account.
