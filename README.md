This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Customer accounts and order emails

Guest checkout remains available. To enable customer registration and sign-in, run the account-table setup once against the configured MySQL database:

```bash
npm run setup:customer-accounts
```

Order confirmation emails use Resend. Add these server-only variables to the deployment environment to enable delivery (the sender address must be verified with Resend):

```text
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=Charmistry Orders <orders@your-verified-domain.com>
```

Without both variables, orders still complete normally and the confirmation page explains that email delivery is not configured.

## Chain artwork uploads

Admin chain artwork accepts PNG and JPEG files, uploads them to Cloudinary, and eagerly applies background removal followed by vectorization to SVG. Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` on the server. Cloudinary's background-removal feature must be available for the account; processing errors are shown in the chain editor. Uploaded and transformed assets are stored and delivered by Cloudinary, not the app's public directory.

## Homepage testimonials and FAQs

Set up the database tables and seed the current homepage testimonials and FAQs once:

```bash
npm run setup:homepage-content
```

After setup, manage reviews and FAQs in **Admin → Homepage**. Each entry can be edited, reordered, hidden from the homepage, or deleted.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
