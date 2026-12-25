# Dixit Properties — Website

React + Vite + Tailwind CSS + Framer Motion

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Folder structure
```
dixit-properties/
├── public/favicon.svg
├── src/
│   ├── assets/logo.jpeg          ← your logo
│   ├── data/site.js              ← EDIT phone, email, address, areas, services, stats here
│   ├── components/
│   │   ├── Navbar.jsx            (fixed, shrinks on scroll, animated underline)
│   │   ├── Footer.jsx            (on every page)
│   │   ├── Skyline.jsx           (animated house + towers hero illustration)
│   │   ├── OwnerCard.jsx         (3D tilt card + "Save contact" button)
│   │   ├── PageHero.jsx, PageTransition.jsx, ScrollProgress.jsx
│   │   ├── Reveal.jsx, Counter.jsx, Tilt.jsx
│   │   └── FloatingActions.jsx   (WhatsApp + Call buttons)
│   ├── pages/  Home.jsx · About.jsx · Contact.jsx
│   ├── App.jsx · main.jsx · index.css
├── index.html · package.json · vite.config.js
├── tailwind.config.js · postcss.config.js
```

## Contact form
The form sends enquiries to the email in `src/data/site.js` using FormSubmit.co.
**First time only:** submit one test enquiry, then open the activation email
FormSubmit sends to that inbox and click "Activate". After that every enquiry arrives by email.

## Adding the owner's photo
Put the photo in `src/assets/`, then in `src/components/OwnerCard.jsx`
replace the "ND" circle with an `<img>`.
