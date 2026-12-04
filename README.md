# Nora Ellis personal site

A MkDocs starter with a fictional photographer and writer. Edit the pages in `docs/` to make it your own. The menu and site title live in `mkdocs.yml`.

## Run locally

Requires Python 3 and pip.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/mkdocs serve
```

Open [the local preview](http://127.0.0.1:8000). Run `.venv/bin/mkdocs build --strict` to generate the static site in `site/`.

## Enable email delivery

Create a form in [Formspree](https://formspree.io/), set the recipient inbox there, and copy your form endpoint into `mkdocs.yml` under `extra.contact_endpoint`. It should look like `https://formspree.io/f/your-form-id`. Rebuild the site and send a test message to verify delivery. The form starts disabled until an endpoint is configured. Keep provider credentials out of the repository.

## Replace the images

The example photographs are from Pexels and Unsplash. Replace their references and alt text in `docs/index.md` and `docs/about.md`.

- [Sample portrait on Pexels](https://www.pexels.com/photo/415829/)
- [Forest by Philipp Schlabs](https://unsplash.com/photos/white-fog-on-forest-jew8Kj3nFSs)
- [Mountain lake on Pexels](https://www.pexels.com/photo/2662116/)
- [Misty ridge on Pexels](https://www.pexels.com/photo/167684/)
