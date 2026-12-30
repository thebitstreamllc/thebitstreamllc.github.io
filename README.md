# The Bitstream

Hugo site for **The Bitstream**, by Joey Reed. Live at [https://thebitstreamllc.github.io/](https://thebitstreamllc.github.io/).

The layout is a small custom Hugo site: no theme dependency, self-hosted Geist Mono fonts, and short project cards on the home page.

## Local development

Install [Hugo](https://gohugo.io/installation/) 0.146 or newer (extended is fine), then from the repository root:

```bash
hugo server
```

Open [http://localhost:1313](http://localhost:1313). To write production files into `public/`:

```bash
hugo --minify
```

`public/`, `resources/`, and `.hugo_build.lock` are gitignored. GitHub Actions builds the site on deploy.

## Create a new post

Posts are short project entries, not long articles. Create one with:

```bash
hugo new content posts/<name>.md
```

That uses `archetypes/posts.md`. New files start as `draft: true` so they stay unpublished until you set `draft: false`.

### Front matter

| Field | Purpose |
| --- | --- |
| `title` | Project title shown on the card and post page |
| `date` | Publication date |
| `tags` | Short labels shown on the card and post page |
| `summary` | Blurb on the card and under the post title |
| `github` | Repository URL. Leave empty to hide the GitHub button |
| `youtube` | Video URL or bare ID. Leave empty to hide the YouTube button and embed |
| `draft` | `true` keeps the post unpublished |

`youtube` accepts a bare 11-character ID or a full URL, including `youtu.be/...`, `youtube.com/watch?v=...`, and `youtube.com/shorts/...`. Embeds use `youtube-nocookie.com`.

Optional `image` may be set to a path under `static/` if a card should show a picture. Cards omit the image when the field is unset.

The About page copy lives in `content/about.md`. Site title, author, intro, and contact email live in `hugo.toml`.

## Deploy

Pushes to `main` run `.github/workflows/hugo.yml`. The workflow installs Hugo Extended, builds with the GitHub Pages base URL, and deploys with the official Pages actions.

The workflow triggers **only** on:

- `push` to `main`
- `workflow_dispatch` (manual run from the Actions tab)

It does **not** run on `pull_request` or any other event. Forks and pull requests cannot trigger a deploy. Only a push to `main` by someone who can write to this repository, or a manual run by the owner, publishes the site.

### First-time GitHub Pages setup

If the first workflow run fails at the deploy step, set the Pages source once:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Re-run the workflow from the Actions tab, or push another commit to `main`.

## Custom domain (`thebitstream.me`)

Do **not** add a `CNAME` file to this repository. This site publishes with GitHub Actions, and Pages ignores a `CNAME` file in that mode. Set the domain in the repository settings instead.

`thebitstream.me` is registered at Bluehost. After the GitHub Pages site is live:

1. **Verify the domain (optional, recommended).** In GitHub, open the account **Settings → Pages**, add `thebitstream.me`, and create the TXT record GitHub shows (`_github-pages-challenge-thebitstreamllc.thebitstream.me`) at Bluehost. Wait for DNS, then click **Verify**. This helps prevent domain takeover.
2. **Set the custom domain on the Pages site.** In this repository, go to **Settings → Pages**. Under **Custom domain**, enter `thebitstream.me` and save. Do this *before* pointing DNS at GitHub.
3. **Apex DNS at Bluehost.** For host `@`, create these records and remove any conflicting default A/AAAA records Bluehost added:
   - `A` → `185.199.108.153`
   - `A` → `185.199.109.153`
   - `A` → `185.199.110.153`
   - `A` → `185.199.111.153`
   - `AAAA` → `2606:50c0:8000::153`
   - `AAAA` → `2606:50c0:8001::153`
   - `AAAA` → `2606:50c0:8002::153`
   - `AAAA` → `2606:50c0:8003::153`
4. **`www` DNS at Bluehost.** Create a `CNAME` record for host `www` pointing to `thebitstreamllc.github.io`.
5. Wait for DNS to propagate (up to 24 hours). Confirm with:

   ```bash
   dig thebitstream.me +noall +answer -t A
   dig thebitstream.me +noall +answer -t AAAA
   dig www.thebitstream.me +nostats +nocomments +nocmd
   ```

6. **Enforce HTTPS.** Back in **Settings → Pages**, enable **Enforce HTTPS** once the certificate is ready. That option can take up to 24 hours to appear.
7. After the custom domain works, update `baseURL` in `hugo.toml` to `https://thebitstream.me/` and push to `main`.

GitHub Pages will redirect between the apex and `www` once both DNS records are in place.
