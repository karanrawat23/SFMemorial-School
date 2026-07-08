# Client Application

This directory contains the React frontend for the S.F. Memorial ERP platform. It provides the public-facing pages along with dedicated admin, teacher, and student interfaces.

## Stack

- React 19
- Vite
- React Router
- Axios
- Tailwind CSS
- Framer Motion
- Lucide React

## Development Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## Environment Variable

Create a `.env` file in this folder if you want to override the default backend URL:

```env
VITE_API_BASE_URL=http://localhost:5000
```

If this variable is omitted, the frontend connects to `http://localhost:5000` by default.

## Notes

- Authentication tokens for staff and students are stored in `localStorage`.
- The frontend expects the backend API to be running and reachable.
- For complete project setup, refer to the root [README](../README.md).
