# For my Schatzi

A small static Valentine’s website from Yuki to Bartosch. It uses plain HTML, CSS, and JavaScript, so it has no app server, build step, or secret keys. After it is published, GitHub Pages serves it independently of Yuki’s computer.

## Publish on GitHub Pages

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. Push to `main` (or run **Publish Valentine website** from the Actions tab). The workflow publishes the site and shows its address in the deployment details.

The site is already set up for this repository’s root directory. GitHub Pages keeps the published copy online when your computer is off.

## The shared game

The tic-tac-toe board is encoded in its link. Take a turn, choose **Copy game link**, and send the link in your usual chat. The other person opens it, makes their move, then sends their updated link back. No account or real-time server is needed.

The Valentine countdown uses the `Europe/Berlin` timezone. Coupon redemption copies a short message to share; it does not send anything automatically.
