# Nexa Studio — Premium Multi-page Business Website

A responsive five-page business / digital-studio website built with HTML5, CSS3 and vanilla JavaScript. Designed as an original internship portfolio project.

## Pages
- `index.html` — Home, positioning, services overview and calls to action
- `about.html` — Studio story and values
- `services.html` — Service details and four-step process
- `faq.html` — Accessible interactive FAQ accordion
- `contact.html` — Contact enquiry form

## Features
- Premium editorial visual identity and responsive layouts
- Mobile navigation with accessible expanded state
- Interactive FAQ accordion
- Scroll reveal effects with reduced-motion support
- Semantic page structure and form validation
- Consistent reusable stylesheet and shared JavaScript

## Run locally
1. Extract the ZIP.
2. Open the folder in Visual Studio Code.
3. Open `index.html` with the VS Code Live Server extension (or open the file directly in a browser).

## Activate the contact form
The form is wired to FormSubmit's email endpoint, but the recipient is a placeholder.
1. Open `contact.html`.
2. Replace `your-email@example.com` in the form action URL with your own email address.
3. Deploy the website, submit a test message and complete FormSubmit's email verification.
4. Test again after verification. The form will not deliver messages until this setup is complete.

For a production site, add suitable spam protection, a privacy policy and a real business contact address.

## Deploy with GitHub Pages
1. Create a public GitHub repository named `Nexa-Business-Website`.
2. Open this project folder in VS Code and open Terminal.
3. Run:
   ```bash
   git init
   git add .
   git commit -m "Create Nexa multi-page business website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/Nexa-Business-Website.git
   git push -u origin main
   ```
4. On GitHub, open **Settings → Pages**.
5. Select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to display the live website URL.

## Final quality checklist
- Replace sample studio name, email and any placeholder business copy if required.
- Check all page links, mobile navigation and FAQ accordion.
- Configure and test the contact form.
- Test at mobile, tablet and desktop widths.
- Add the repository and deployed URL to your LinkedIn project/post.

## Project note
Nexa is a fictional studio concept created for a front-end development portfolio. Do not present fictional client results, testimonials or business contact details as real.
