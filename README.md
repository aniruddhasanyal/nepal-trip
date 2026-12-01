# Nepal Trip Planner: hosting and Google Drive sync setup

This kit turns the planner into an installable app at your own web address, with Google Drive used as shared storage that syncs both phones automatically. It's a one-time setup of about 15 minutes. Everything here is free.

Files in this kit:

| File | Purpose |
|---|---|
| `index.html` | The planner itself (the same file you've been using) |
| `sw.js` | Offline support: keeps the app and the map tiles you've viewed available without signal |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | Let Android install it to the home screen like an app |

> Google screens change from time to time. If a button is named slightly differently from what's written here, look for the closest match.

---

## Step 1: Put the planner online (GitHub Pages)

1. Sign in at https://github.com (create a free account if needed).
2. Click **+ → New repository**. Name it, for example, `nepal-trip`, keep it **Public** (free GitHub Pages needs a public repository), and click **Create repository**.
3. Click **uploading an existing file**, drag in all five files from this kit, and click **Commit changes**.
4. Open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
5. After a minute or two, the planner is live at:
   `https://YOUR-GITHUB-USERNAME.github.io/nepal-trip/`

**Privacy note:** the page itself is public. Anyone who has the link can see the itinerary text. Your journal (bookings, notes, expenses, photos, tickets) is **not** in the page. It stays on your phones and in your own Google Drive, encrypted if you turn on a trip passphrase. If you'd rather not publish the itinerary, any static host works the same way (for example Netlify or Cloudflare Pages); only the web address in Step 2 changes.

---

## Step 2: Create a Google Client ID (lets the app sign in to Drive)

1. Go to https://console.cloud.google.com and sign in with the Google account you'll use on **both** phones.
2. Create a project: click the project picker at the top, then **New project**, name it `Nepal trip planner`, and click **Create**. Make sure it's selected.
3. Turn on the Drive API: go to **APIs & Services → Library**, search **Google Drive API**, and click **Enable**.
4. Set up the sign-in screen: go to **Google Auth Platform** (older consoles call it **OAuth consent screen**) and click **Get started**.
   - App name: `Nepal trip planner`; support email: yours.
   - Audience: **External**.
   - Contact email: yours. Agree and click **Create**.
5. Under **Audience → Test users**, click **Add users** and add your Gmail address. Leave the app in *Testing*; that's fine for personal use.
6. Optional: under **Data access → Add or remove scopes**, tick `.../auth/drive.file` and save. The app only asks for this narrow permission, which covers just the files it creates itself. It can't see the rest of your Drive.
7. Under **Clients → Create client** (or *Credentials → Create credentials → OAuth client ID*):
   - Application type: **Web application**.
   - **Authorized JavaScript origins**: add `https://YOUR-GITHUB-USERNAME.github.io` (no path and no trailing slash).
   - Click **Create** and copy the **Client ID** (it ends in `.apps.googleusercontent.com`).

The Client ID is not a password. It's safe to paste into the app or to put inside `index.html`.

*Optional shortcut:* open `index.html` on GitHub, click the pencil icon, search for `const DRIVE_CLIENT_ID=""`, put your Client ID between the quotes, and commit. Then you don't need to type it on each phone.

---

## Step 3: Install on both phones and connect Drive

On **each** phone:

1. Open the planner's web address in **Chrome**, tap **⋮ → Add to Home screen** (or **Install app**), and open it from the home screen.
2. Go to **Trip toolkit → 🔄 Sync & Google Drive storage**.
3. Paste the **Client ID**, keep the folder name **Nepal trip planner** (it must be the same on both phones), and tap **Connect Google Drive**.
4. Pick the **same Google account** on both phones and tap **Allow**. If Google shows "Google hasn't verified this app", tap **Continue**: it's your own app, in testing.
5. The app creates the folder **Nepal trip planner** in your Drive and syncs.

Then set the **trip passphrase** on the same page, identically on both phones, and check that the **key codes match**. From then on, everything stored in Drive is encrypted.

---

## Step 4: Bring over what's already in the old file

The hosted app starts with an empty journal, because browsers keep data separately for each web address. To copy your existing journal across:

1. In the **old file**: Sync page, **Manual sync**, send to *A new device*, then **Create sync file → Download**. Alternatively, use **Bookings & journal → Download full backup**.
2. In the **installed app**: Sync page, **Open sync file**, or **Bookings & journal → Restore from backup**, and pick that file.
3. It syncs up to Drive on its own, and the other phone gets it on its next sync.

---

## Everyday use

- **Automatic sync:** while you're online, changes go to Drive about 15 seconds after you make them, and the app checks for the other phone's changes every 10 minutes.
- **☁ button** (top bar, and in the day view on phones): shows the sync status. Tap it to sync right away.
  - Google sign-in lasts about an hour. When it shows **☁ Tap to sync**, one tap signs you back in and syncs.
- **Offline:** the app and any map tiles you've looked at while online keep working. Changes wait and sync when you're back online.
- **Don't** rename the *Nepal trip planner* Drive folder or edit the files inside it.
- **Updating the app:** upload a new `index.html` to the repository. Phones pick it up the next time they open the app online. Your journal isn't affected.

## Troubleshooting

| Problem | Fix |
|---|---|
| "Error 400: origin_mismatch" or similar | The address in *Authorized JavaScript origins* must match exactly: `https://username.github.io`, with no `/nepal-trip` and no trailing slash. Changes can take a few minutes to apply. |
| "Access blocked: app has not completed verification" | Add your Gmail under **Audience → Test users**. |
| Sign-in window doesn't appear | Allow pop-ups for the site in Chrome settings, then tap Connect again. |
| "Drive data is locked with a trip passphrase" | Open the Sync page and enter the passphrase. Both phones need the same one. |
| Photos from the other phone don't appear | Check that "Download photos, videos & tickets" is ticked and that both phones use the same passphrase (same key code). |
