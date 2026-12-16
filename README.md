# Rocky Mountain Dialogues

A static website for Rocky Mountain Dialogues and its 2027 conference.

## Files

- `index.html`: page content, institutions, event details, and external links.
- `assets/css/styles.css`: theme, shared components, and responsive layouts.
- `assets/js/navigation.js`: hash routes, active navigation, page titles, and section scrolling.
- `assets/js/subscribe.js`: email signup, validation, and submission feedback.
- `RMD_Netlify_Ready_Website.zip`: original upload archive; retained for reference and not the current source.

## Preview locally

From the repository directory, run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Use an HTTP server so the JavaScript module loads correctly.
No package installation or build step is required.

## Editing

Update text and links in `index.html`, appearance in `assets/css/styles.css`,
and navigation behavior in `assets/js/navigation.js`. Routes are `#about`,
`#conference`, and `#partners`; Partners scrolls to the section on the About page.

## Deployment

Publish the repository root, including `index.html` and the `assets` directory.
For Netlify, leave the build command empty and use `.` as the publish directory.
The original ZIP does not include current edits; deploy the source files instead.

## Email updates (Netlify Forms)

The `rmd-updates` form collects an email address and explicit opt-in. It uses
Netlify's form processing and a hidden honeypot. There are no public API keys
or public subscriber lists in this repository.

1. In the intended Netlify project, open **Forms** and enable form detection.
2. Redeploy the current source from GitHub. Confirm `rmd-updates` appears in Forms.
3. Submit an authorized QA email and verify the corresponding submission in Forms
   (including the Spam view if necessary).
4. Export verified submissions as CSV from the form dashboard. Deduplicate
   addresses before importing into the team's approved mailing-list service.
   Send event announcements only to opted-in contacts and honor unsubscribe
   requests; use a mailing tool with an unsubscribe link. Limit access to the
   organizers and keep the CSV out of GitHub and other public storage.

Local preview intentionally does not store emails. Form collection becomes
active only on a Netlify deploy that has successfully detected the form.

This is a preview website, not an official CU Boulder publication.
Event time, room, and parking arrangements remain subject to confirmation.
