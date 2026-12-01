# Goodform Studio

A Next.js agency website with landing, services, work, and contact pages.

## Getting started

Install dependencies with `npm install`, then run `npm run dev`. Open http://localhost:3000.

## Contact form

The contact form sends inquiries to your inbox using the ZeptoMail email API.
In ZeptoMail, verify your sending domain and create a Mail Agent send mail token.
Add these server-only variables to `.env.local` and to your hosting environment:

```env
ZEPTOMAIL_API_URL=https://zeptomail.zoho.com/v1.1/email
ZEPTOMAIL_TOKEN=your_send_mail_token
ZEPTOMAIL_FROM=inquiries@your-verified-domain.com
CONTACT_EMAIL=your-personal-email@example.com
```

Use the API URL shown in your ZeptoMail Mail Agent for your account's data center.
The token may include the `Zoho-enczapikey` prefix copied from ZeptoMail, or just
the token itself. The sender must use your
verified domain; the recipient can be your personal email address. Replies go
to the visitor's email address. Restart the server after changing local
environment variables. A successful submission means ZeptoMail accepted the
message, not that delivery is guaranteed; check its email logs for bounces.

The endpoint needs a deployment that supports Next.js route handlers. Before
launch, configure rate limiting or bot protection at your hosting provider for
`/api/contact`; the form's hidden field alone does not prevent abuse.

## Before launch

- Replace the temporary Goodform Studio name and site metadata with the agency's real details.
- Update case-study content in `public/works.json`; the work listing, home page, and detail routes are generated from it.
- Configure ZeptoMail and test delivery to your inbox; add contact details and a booking link if needed. The form does not book calls.

## Project imagery

Set a project's `image` and `imageAlt` in `public/works.json` for its showcase
cover. Set `coverImg` and `coverAlt` to use a different image on its case-study
page; otherwise it uses the showcase image. Projects without an image use the
typographic cover. Each case study has
two image slots; to populate them, add a `caseImages` array to the project:

```json
"caseImages": [
  { "src": "/project-detail-1.webp", "alt": "Description of the first image" },
  { "src": "/project-detail-2.webp", "alt": "Description of the second image" }
]
```

Place the image files in `public`. Add more entries for additional images, or
use `null` for a slot that is not ready yet.

### Image sizes

- **Showcase cover:** use one landscape image per project, ideally
  2400 x 1800 pixels (4:3) for the selected-work cards. Those cards show the
  entire image, with space around images of other aspect ratios. The work listing
  and case-study headers use `object-fit: cover`, so they may crop the image.
  Keep the important content near the centre and away from the edges. Set
  `imagePosition` in the project data (for example, `"top"` or `"50% 30%"`)
  to adjust the crop.
- **Case-study detail images:** use 2400 x 1800 pixels (4:3) for each slot.
  The slots stay 4:3 on desktop and mobile. Other aspect ratios are displayed
  without cropping, with space around the image.

WebP is recommended for smaller files; PNG is useful for crisp interface
screenshots. Next.js serves appropriately sized variants to different devices.
