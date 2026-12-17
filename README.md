# Ventro Mart

Made with [Appio](https://appio.in). Built with React 18, Tailwind CSS and Vite.

## Run it

```bash
npm install
npm run dev
```

`npm run build` puts the finished site in `dist`. Upload that folder to any web host.

## Where things are

- `src/App.tsx`: the storefront and its existing browser-local data fallback
- `src/toast.tsx`: in-app feedback for actions such as adding a product to the cart
- `public/manifest.json`: the web app manifest served at `/manifest.json`

This standalone export does not include the Appio backend integration. Data saved by the fallback stays in the current browser and is not sent to the Appio Orders page.

## Prompt

> Create a professional Indian ecommerce shopping app and website named VENTRO MART.
> 
> Brand tagline: Everything You Need, All in One Place.
> 
> Languages: Hindi, Marathi and English.
> 
> Design:
> 
> - Premium green and white theme.
> - Modern shopping homepage.
> - Attractive product images.
> - Simple mobile-friendly interface.
> 
> Categories:
> 
> 1. Mobile Accessories
> 2. Bike Accessories
> 3. Home & Kitchen
> 4. Fashion
> 5. Electronics
> 
> Features:
> 
> - Product search
> - Product categories
> - Product details and prices in INR
> - Shopping cart
> - WhatsApp order button
> - Customer order form
> - Order history
> - Admin dashboard to manage products and orders
> - Customer support
> 
> Make the website and installable Android PWA responsive.
> 
> Use sample products initially. Do not activate real payments until configured.
