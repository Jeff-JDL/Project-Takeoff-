PROJECT TAKEOFF: PUT IT ONLINE FOR FREE (GitHub Pages)

What's in this folder
  index.html          the app
  manifest.json       lets phones install it with a name and icon
  sw.js               lets it open with no internet
  icon-192.png, icon-512.png, apple-touch-icon.png   the app icon
  README.txt          these steps (optional to upload)

1. Make a free GitHub account at github.com (Sign up). Pick a short username;
   it becomes part of your app's address.

2. Make a place for the app: tap + (top right) > New repository.
   Name it: takeoff
   Choose Public (free accounts need Public for this; only the app's code is
   public, never anyone's data). Tap Create repository.

3. Upload the files: on the new page, tap "uploading an existing file".
   Choose all the files in this folder (not the folder itself).
   Scroll down and tap Commit changes.

4. Turn it on: Settings > Pages (left menu; on a phone it may be under the
   Settings menu). Under "Build and deployment":
   Source = Deploy from a branch, Branch = main, folder = / (root). Tap Save.

5. Wait a few minutes (it can take up to 10). Your app's address will be:
   https://YOUR-USERNAME.github.io/takeoff/
   (all lowercase, even if your username has capitals)

6. Install it on your phone:
   iPhone: open that address in Safari > Share button > Add to Home Screen > Add.
   Android: open it in Chrome > menu (three dots) > Add to Home screen / Install app.

7. Share the same address with anyone. Each person who opens it gets their own
   blank copy, saved only on their own phone. Nobody can see anyone else's data.

Keep your data safe
  Your data lives on your phone only. In the app, tap the gear > Save a backup file
  now and then, and keep it in Files, iCloud Drive, Google Drive or your email.
  Use Restore from a backup to bring it back or move to a new phone.
  Deleting the home-screen app can erase what's saved, so back up first.

Updating the app later
  Upload the new index.html the same way (it replaces the old one). Also open
  sw.js and change takeoff-v1 to takeoff-v2 so phones pick up the new version.
  Everyone's saved data stays as it is.

Costs: none. GitHub Pages is free for public repositories.
