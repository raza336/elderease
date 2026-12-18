# ElderEase website (frontend)

The app people open in their browser: senior app, family dashboard, assistant dashboard and admin console.
Plain HTML/CSS/JS, no build step. Published to GitHub Pages automatically on every push to `main`.

All data lives on the ElderEase backend, which runs on the owner's computer and is reachable through a secure ngrok address.
`js/config.js` holds that address.

## Making a change
1. Edit the files.
2. Try it: double-click `login.html` (it talks to the backend address in `js/config.js`).
3. Publish:
   ```
   git add -A
   git commit -m "Describe the change"
   git push
   ```
   The **Publish website** action runs (Actions tab) and the site updates in about a minute.
   If a script has a syntax error, the publish stops and the old site stays up.

## Pages
| File | Who |
|---|---|
| `index.html` | Landing page |
| `login.html`, `register.html` | Sign-in and sign-up (seniors and family; assistants are added by an admin) |
| `senior.html` | Senior app |
| `family.html` | Family dashboard |
| `assistant.html` | Assistant dashboard |
| `admin.html` | Admin console |
