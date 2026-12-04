# dwojcik1.github.io

Personal academic website of **Dariusz A. Wójcik**, space plasma physicist at NASA Goddard Space Flight Center (USRA) and the Space Research Centre, Polish Academy of Sciences.

Live site: <https://dwojcik1.github.io>

Built with [Jekyll](https://jekyllrb.com) and the [al-folio](https://github.com/alshedivat/al-folio) theme (MIT license, see `LICENSE`). The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site and publishes it to the `gh-pages` branch on every push to `main`.

## Where things live

| What                                                             | File(s)                                                                             |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Home page (bio, group, research, affiliations)                   | `_pages/about.md`                                                                   |
| News items on the home page                                      | `_news/*.md`                                                                        |
| Publications (all lists, selected papers, conference references) | `_bibliography/papers.bib`                                                          |
| PDFs (papers, posters, slides, CV)                               | `assets/pdf/`                                                                       |
| Conferences & Projects page (tabs by year)                       | `_pages/projects.md` + one file per conference in `_projects/` (`category: "YYYY"`) |
| CV page                                                          | `assets/json/resume.json` (+ `assets/pdf/CV_Dariusz_Wojcik.pdf`)                    |
| Teaching                                                         | `_pages/teaching.md`                                                                |
| Co-author links in author lists                                  | `_data/coauthors.yml`                                                               |
| Social links                                                     | `_data/socials.yml`                                                                 |
| Custom styles                                                    | `_sass/_custom.scss`                                                                |

### Adding a conference

1. Add the abstract to `_bibliography/papers.bib` as an `@inproceedings` entry.
2. Add a thumbnail (1200×600 px) to `assets/img/`.
3. Copy one of the files in `_projects/`, set `category: "YYYY"` and `importance` (order within the year), and cite the abstract with `{% cite KEY %}`.
4. A new year needs to be added to `display_categories` in `_pages/projects.md`.

## Local preview

```bash
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000>.
