# Content Calendar

[Português](README.md) · [Live demo](https://nyczindev.github.io/calendario-de-conteudo/) · [Download the latest release](https://github.com/nyczindev/calendario-de-conteudo/releases/latest)

A small web app for planning social media posts: write the caption, pick a
date and platform, and track what is still an idea, in draft, scheduled or
already published.

I built it with plain HTML, CSS and JavaScript on purpose. Before jumping
into a framework, I wanted to understand the DOM, events, forms and local
persistence well enough to explain every part of it.

![Content Calendar screenshot](docs/screenshot.png)

## What it does

- Create, edit, duplicate and delete posts
- Overdue-post alert: a post whose date has passed and is not published
  yet is flagged on its card
- Counters at the top: total, ideas, scheduled, published and overdue
- Search by title or caption; filter by status and platform
- Copy a caption straight into the social network
- Export/import a JSON backup, or export CSV for a spreadsheet
- Responsive layout, so it works on a phone

## Run it

Nothing to install. Clone the repo and open `index.html`, or serve it:

```bash
git clone https://github.com/nyczindev/calendario-de-conteudo.git
cd calendario-de-conteudo
python -m http.server 8000
# open http://localhost:8000
```

## Decisions and limitations

Data lives in the browser's `localStorage`. That keeps the app free and
instant, but it also means no login, no sync between devices, and clearing
browser data deletes the posts — hence the JSON backup. It also does not
publish automatically; planning is the job, posting stays manual.

User text is escaped before it reaches the HTML, and the two sample posts on
first visit are there to be edited or deleted.

Next things I want to try: a monthly calendar view and drag-and-drop to move
a post to another date.

MIT licensed.
