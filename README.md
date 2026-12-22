# Resume Builder

A lightweight, responsive Resume Builder website built with HTML, CSS, and JavaScript. Users can enter their details on the left and see a live resume preview update in real time on the right.

## Live Demo
- **Live Site:** https://Armangarg2008.github.io/resume-builder/
- **Repository:** https://github.com/Armangarg2008/resume-builder

## Features
- **Live Preview:** Updates instantly as you type using `oninput` events.
- **Dynamic Entries:** Add and remove multiple Education, Project, and Experience entries.
- **Two Layouts:** Switch between a classic single-column layout (`layout1`) and a two-column sidebar layout (`layout2`) with one click.
- **Customization:** Change the accent color and font family (Sans-Serif, Serif, Monospace).
- **PDF Download:** Uses `window.print()` with `@media print` CSS to hide the editor and export only the resume cleanly.
- **Auto-Save:** Uses `localStorage` so entered data stays saved across page refreshes.
- **Responsive Design:** Stacks into a single column on mobile screens (`max-width: 800px`).

## Tech Stack
- HTML5
- CSS3 (Flexbox, Grid, Media Queries, Print CSS)
- JavaScript (DOM Manipulation, Events, LocalStorage)

## How to Run Locally
1. Clone or download this repository.
2. Open `index.html` in any web browser.