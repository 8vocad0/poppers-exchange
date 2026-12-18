# How to edit the Poppers Exchange website (no coding needed)

Everything on the website — words, dates, events, guests, photos and videos —
lives in **one file: `content/site.yml`**. You never need to touch the other files.

There are two ways to edit. Pick whichever feels easier.

---

## Option A — Point-and-click editor (recommended)

[Pages CMS](https://pagescms.org) is a free editor that works with GitHub and
gives you normal forms, date pickers and photo upload buttons.

1. Go to **https://app.pagescms.org** and click **Sign in with GitHub**.
2. Allow it to access your website repository.
3. Open your repository → **Website content**.
4. Edit anything, upload photos with the image buttons, then click **Save**.
5. Your live website updates by itself in about 1 minute.

> Note: Pages CMS may tidy up the file when it saves, which removes the
> helper notes (lines starting with `#`). That's harmless.

---

## Option B — Edit directly on GitHub

### Change text
1. Open your repository on github.com → open the `content` folder → click `site.yml`.
2. Click the **pencil icon ✏️** (top right of the file).
3. Change the words **after the colon**. Example:
   `title: "Where Singapore pops with the world."`
4. Click **Commit changes…** → **Commit changes**.
5. Wait about 1 minute, then refresh your website.

### Upload photos
1. In your repository, open the `images` folder (or a folder inside it, like `images/events`).
2. Click **Add file → Upload files**, drag your photos in, and click **Commit changes**.
3. In `site.yml`, type the path to the photo, e.g.
   `cover: images/events/vol2-poster.jpg`

**Photo tips**
- Use simple file names with no spaces: `vol1-battle-01.jpg` ✅ — `My Photo (1).JPG` ❌
- File names are case-sensitive: `Photo.jpg` and `photo.jpg` are different.
- Keep photos under ~1–2 MB each so the site stays fast
  (use a free tool like https://squoosh.app to shrink them).
- Guest photos look best in **portrait** (3:4). Event covers look best in **landscape**.

---

## Common tasks

### Add a new event
Copy an existing event block in the `events:` list (starting from `- title:`),
paste it underneath, and change the details. Example:

```yaml
  - title: "Poppers Exchange Vol. 3"
    type: "Battle"
    date: 2027-09-18
    end_date: 2027-09-19
    time: "1:00 PM"
    venue: "Scape, Singapore"
    cover: images/events/vol3-poster.jpg
    summary: "One-line summary shown on the card."
    description: |
      Longer description shown when someone clicks the event.

      Leave a blank line to start a new paragraph.
    ticket_link: "https://your-registration-link"
    ticket_text: "Register now"
    guests:
      - "Guest Dancer A"
    photos: []
    video: ""
```

**Upcoming vs past is automatic.** Once an event's date has passed, it moves
from *Upcoming* to the *Past Events* portfolio by itself. Afterwards, just add
photos and a recap video to the same event:

```yaml
    photos:
      - images/events/vol3-01.jpg
      - images/events/vol3-02.jpg
    video: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
```

### Add a guest dancer
Copy a guest block in the `guests:` list and change it. To link a guest to an
event, write their name **exactly the same** in the event's `guests:` list —
the website then connects their profile and the event to each other.

### Add a gallery photo or a video
```yaml
gallery:
  - image: images/gallery/cypher-01.jpg
    caption: "Monthly cypher"

videos:
  - title: "Vol. 1 Recap"
    url: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
```

### Make a word in the headline red
By default the **last word** of the headline is red. To choose different
words, wrap them in stars: `title: "Where *Singapore* pops with the world."`

### Hide a section
For the gallery or videos, delete all items and leave the list empty, e.g. `videos: []`.
The section (and its menu link) disappears.

---

## The 4 rules that avoid 99% of mistakes

1. **Keep the spaces** at the start of each line exactly as they are — they matter.
2. If your text contains a **colon `:`** or a **`#`**, wrap the whole text in `"quotes"`.
3. Dates are always **YEAR-MONTH-DAY**: `2027-03-14`.
4. Every item in a list starts with a **dash and a space**: `- `

If something goes wrong, the website shows a **red message at the bottom**
telling you which line to look at. You can always undo: on GitHub open
`site.yml` → **History** → pick an older version.

---

## Changing colours (optional)
Open `css/style.css`. At the very top you'll see `--red: #e81c2c;` etc.
Change the colour codes there and commit.

## Changing the logo
Replace `images/logo-white.png` (used on the website, white version for dark
backgrounds) with a new file of the same name. `images/logo-original.png` is a
black version with a transparent background, for printing or light backgrounds.
