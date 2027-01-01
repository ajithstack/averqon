# ForgeLine — Industrial Digital Solutions Website

A responsive React + TypeScript + Vite landing page for an industrial digital solutions company.

## Included sections
- Hero and company introduction
- Industrial software, IoT, AI, robotics, embedded engineering and integration services
- Delivery approach
- Contact enquiry form UI
- Responsive mobile navigation
- Vercel SPA rewrite configuration

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Click **Deploy**.

The included `vercel.json` provides a fallback rewrite for client-side routes.

## Important before publishing

- Replace the sample brand name **ForgeLine** with your registered or chosen company name.
- Update the contact details and footer.
- The contact form is currently a front-end demo. It does not send email or save enquiries. Connect it to a backend, a form service, or an API before using it with customers.
- The visual metrics and system-status graphics are illustrative, not live industrial data.
