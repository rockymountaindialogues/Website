# Rocky Mountain Dialogues

A static website for Rocky Mountain Dialogues and its 2027 conference.

## Files

- `index.html`: page content, institutions, event details, and external links.
- `assets/css/styles.css`: theme, shared components, and responsive layouts.
- `assets/js/navigation.js`: hash routes, active navigation, page titles, and section scrolling.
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

This is a preview website, not an official CU Boulder publication.
Event time, room, and parking arrangements remain subject to confirmation.
