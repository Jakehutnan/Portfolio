# Jake Hutnan — Engineering Portfolio

A complete, self-contained GitHub Pages copy of the portfolio, with the saved text, captions, 11 images, and 2 videos from content revision 21. The photo overlays remain removed.

All media files are included in `media/`. The website uses relative paths and does not need the original website, a database, ChatGPT sign-in, an API key, npm, or a build service to run.

## Publish on GitHub Pages

1. Extract the ZIP.
2. Create a public GitHub repository named `portfolio` (or another name you prefer). Public repositories support GitHub Pages on GitHub Free.
3. Choose **Add file → Upload files**. Upload the contents of this folder, including the `media` folder. Upload the extracted files, not the ZIP or an extra parent folder. `index.html` must be at the top level of the repository.
4. Commit the upload to `main`.
5. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then **Save**.
6. GitHub displays the site link after publishing. For a repository named `portfolio`, its address is normally `https://YOUR-USERNAME.github.io/portfolio/`.

Each included media file is smaller than GitHub's 25 MiB browser-upload limit, and the folder has fewer than 100 files, so it can be uploaded in one batch. If hidden files are omitted by your file picker, the included files still work without `.nojekyll` because the site does not use Jekyll-specific paths.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Edit the GitHub version

- Edit `portfolio.json` to change descriptions, captions, dates, skills, and contact information. The page loads this file when it opens.
- Upload new images or videos into `media/`, then add their relative paths to `portfolio.json`. A gallery item has `url`, `name`, and `caption` fields.
- Keep video clips in MP4 for broad browser support.
- Edit `style.css` or `app.js` to change the layout or interactions.
- Optionally run `node build.js` to refresh the initial HTML after changing the content. This is useful for offline viewing and search previews; it does not require npm dependencies.

This GitHub Pages version is a published snapshot. Edits made later using the original site's **Edit portfolio** button do not automatically sync here. GitHub Pages has no server upload editor; update this copy through your repository files. The original site and its editor have not been changed.

## Check the package

`export-manifest.json` lists every included media file, its size, and its SHA-256 checksum. All 13 referenced media files are included. Original media quality and captions are preserved.
