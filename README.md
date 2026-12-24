# Full Stack Technologies Lab

A website that records each lab exercise, one per lab day. Built with plain HTML, CSS and JavaScript. Open `index.html` in a browser to view it; nothing to install.

## Add a new exercise

1. Copy the `template` folder and rename it, for example `exercise-02`.
2. In the new `index.html`, change `data-exercise="0"` to the exercise number, then fill in the sections.
3. Add an entry at the end of the list in `assets/exercises.js`:

```js
{
  no: 2,
  day: 2,
  date: "2026-12-31",
  title: "Title of the exercise",
  summary: "One line about it.",
  folder: "exercise-02"
}
```

Put a comma after the entry before it. The home page, page heading, contents and previous/next links update by themselves.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home page |
| `exercise-01/` | One folder per exercise |
| `template/` | Starting point for a new exercise |
| `assets/exercises.js` | List of exercises |
| `assets/site.js` | Shared behaviour |
| `assets/style.css` | Shared design; colours are at the top |
| `assets/fonts/` | Fonts and their open licences |
