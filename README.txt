# Mudhouse Cafe PWA QR Menu

A mobile-first sample digital menu that can be hosted free on GitHub Pages and installed as a PWA.

## Files
- `index.html` — page structure and text
- `styles.css` — dark coffee-brown and gold design
- `menu.js` — editable sample menu data
- `app.js` — menu rendering, search, category tabs, install prompt and service worker registration
- `manifest.json` — PWA settings
- `sw.js` — offline cache
- `assets/` — generated app icons

## Publish from an Android phone
1. Sign in at https://github.com/ and create a **public** repository named `mudhouse-cafe-menu`.
2. Open the repository, tap **Add file → Upload files**.
3. Upload all files and folders from this ZIP. Make sure `index.html` is in the repository root, not inside another folder.
4. Commit the upload.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Choose branch **main** and folder **/(root)**, then Save.
8. Wait a few minutes. GitHub Pages will show your public site URL, normally `https://YOUR-USERNAME.github.io/mudhouse-cafe-menu/`.
9. Open the URL in Chrome on Android. Use Chrome menu → **Install app** or **Add to Home screen** to install it.

## Create the QR code
After the site is published, copy its exact HTTPS URL. Create a **static URL QR code** using a QR generator such as https://www.qrcode-monkey.com/ or https://qr-code-generator.com/. Paste the published URL, add the cafe logo if supported, then download and test the QR with another phone before printing. A static QR keeps working when you edit the menu, as long as the website URL does not change.

## Edit the menu later
Open `menu.js` in GitHub and edit the `MENU_ITEMS` list. Each item has:
- `name`: food/drink name
- `price`: number only, in INR
- `category`: category tab
- `desc`: short description
- `emoji`: placeholder icon when no photo is supplied
- `tag`: small label
- `image`: optional public image URL; leave as `""` to use the emoji placeholder

Example:
`{name:"Masala Chai",price:49,category:"Coffee",desc:"Freshly brewed Indian tea.",emoji:"🍵",tag:"Hot",image:""}`

Keep category names consistent if you want items grouped under the same tab.

## Add your original logo
When you upload the cafe logo, replace the letter M in the `.brand-mark` element in `index.html` with an image, and replace `assets/icon-192.png` and `assets/icon-512.png` with square versions of the logo. Keep the file names the same, then commit the changes.

## Important
- This is a sample menu. Confirm actual menu items, prices, food photos, address and contact details with the cafe before using it with customers.
- GitHub Pages public sites are public. Do not put private customer or business information in this repository.
- PWA installation is supported on compatible browsers. A QR scan opens the hosted page in a browser; it cannot force the phone to install the PWA.
- Google Fonts are used when online; the system falls back to local serif/sans-serif fonts if unavailable.
