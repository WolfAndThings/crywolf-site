# crywolf-site

The CryWolf Studios website (crywolfstudios.com). Static HTML, no build step.
Hosted the same way as loopworker-site: GitHub Pages, branch `main`. A push to `main` deploys in a minute or two.

## Layout
- `*.html`: the eight pages. `css/style.css`, `js/main.js`.
- `assets/img`, `assets/video`: every image and video the pages use (moved here from Wix media, Nov 29 2026).
- `404.html`: the not-found page. `about-1/`, `blog/`, `facebookads/`, `photography-video/`, `socialstrategy/`, `videosgifs/`:
  forwards for the old Wix site's addresses (GitHub Pages cannot send real redirects). Old blog posts (`/post/...`) land on `404.html`.
- `js/wix/`: the quote form's sender. The form on `contact.html` still saves to the Wix form "CryWolf quote form"
  through Wix's public API, using a public client id in `js/wix/config.js` (not a secret). It is the only Wix piece left.

## Going live on the domain
1. Add a file named `CNAME` at the top level containing `www.crywolfstudios.com`, and push.
2. In the domain's DNS: A records for `crywolfstudios.com` to 185.199.108.153, 185.199.109.153, 185.199.110.153,
   185.199.111.153, and the `www` CNAME to `wolfandthings.github.io`. Leave the MX and TXT records alone (email is Google).
3. In the repo's Pages settings, tick "Enforce HTTPS" once the certificate is issued.

Until step 1, the site previews at the repo's github.io address. All page links are relative so it works there too.
