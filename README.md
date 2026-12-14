# janaknepal.github.io

Personal portfolio of Janak Nepal: Engineer | Software Developer | IT Educator.
A static site served by GitHub Pages; no build step.

## Structure

```
index.html              Page layout (hero, about, engineering, contact are written here)
cv.html                 Printable CV, rendered from the same data
about.html              Redirect for the old About page
assets/js/data.js       ← ALL editable content: profile, experience, education,
                          skills, projects, teaching resources, exploration
assets/js/main.js       Rendering and interactions
assets/css/style.css    Design system (dark green & gold, plus light theme)
assets/img/             Optimised photos, favicon, social preview image
assets/cv/              Downloadable CV (PDF)
```

## Common updates

All of these are edits to `assets/js/data.js`:

- **LinkedIn**: set `profile.linkedin` to your profile URL. It then appears in the hero, contact section, footer and CV.
- **Project status**: set `status` to `"Completed"`, `"In Progress"`, `"Prototype"` or `"Concept"`.
- **Project links**: fill `repo` (GitHub) and `demo` (live site). Empty values hide the buttons.
- **Project screenshots**: save an image in `assets/img/projects/` and set `image`, e.g. `"assets/img/projects/my-blood-nepal.webp"` (16:9 works best). Empty shows the illustrated cover.
- **New project**: copy an existing project object and edit it.
- **Workshops, lectures, presentations, resources, student projects**: add items such as `{ title, date, description, link }` to `teaching.resources`.

## Contact form

Messages are delivered through [FormSubmit](https://formsubmit.co) to the address in `contactForm.endpoint`.
The first submission sends a one-time **activation email** to that address. Click the link in it, and every later message is delivered.

## Regenerating the CV PDF

After changing `data.js`, re-export the CV with Microsoft Edge or Chrome:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=6000 --print-to-pdf="$PWD\assets\cv\Janak-Nepal-CV.pdf" "file:///$($PWD -replace '\\','/' -replace ' ','%20')/cv.html"
```

Or open `cv.html` in a browser and use **Print → Save as PDF** (A4, no headers/footers).
