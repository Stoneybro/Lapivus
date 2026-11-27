# Lapivus

A responsive institutional data sourcing website built with the Next.js App Router, TypeScript, and Tailwind CSS. Fonts and map artwork are served locally.

## Development

Use Node.js 22 and npm. Run `npm ci` and `npm run dev`, then open the local address printed by Next.js.

## Production

Run `npm run build`. The complete static website is exported to `out/` and can be hosted on a static web server at the domain root. Run `npm run typecheck` to check TypeScript.

## Content and design

Page content is in `app/page.tsx`. Global styling is in `app/globals.css`, metadata in `app/layout.tsx`, and navigation in `components/Header.tsx`. Buyer and holder links lead to the contact form. The form submits in the background to FormSubmit for delivery to hello@lapivus.com. Visitors stay on the contact section for confirmation or retry. Test it on the hosted website and confirm the activation email in that mailbox on first use. The direct email link is also available.

The cartography uses Natural Earth country boundaries distributed by world-atlas and Earth relief imagery from the three-globe example image collection. The hero highlights Nigeria along the West African coastline. Instrument Serif and DM Sans are distributed through Fontsource under the SIL Open Font License.
