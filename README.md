# Musa AI Hub — React Website (MVC structure)

Built with React 18, Vite, Tailwind CSS and React Router.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in /dist

## MVC layout
    src/
      models/        Model      - data + business rules (company, services, projects,
                                  technologies, inquiry validation / mailto / WhatsApp)
      controllers/   Controller - custom hooks that connect Models to Views
                                  (useFilter, useProjectModal, useInquiryForm, useMobileMenu,
                                   useScrollEffects, useCountUp)
      views/
        components/  View       - reusable UI (Navbar, Footer, cards, modal, form, ...)
        pages/       View       - Home, About, Services, Projects, Technologies, Contact, 404
      App.jsx        Routes

## Edit your content
- Company details, email, WhatsApp, founder bio, social links: src/models/company.js
- Services: src/models/services.js   - Projects: src/models/projects.js
- Tech stack: src/models/technologies.js   - Images: src/models/images.js

## Deploy
Works on Vercel / Netlify (SPA rewrites included). Upload the dist folder after npm run build.
