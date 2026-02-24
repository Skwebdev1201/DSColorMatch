# How to Load Your Figma Plugin

## Step-by-Step Instructions

### Step 1: Install Dependencies (First Time Only)

Open Terminal and run:
```bash
cd /Users/cutehuna/Downloads/DSColorMatch-main
npm install
```

**Note:** If you get permission errors, try:
```bash
sudo npm install
```

Or if you prefer not to use sudo, you can install locally:
```bash
npm install --prefix .
```

### Step 2: Build the TypeScript (Optional - code.js already exists)

If you make changes to `code.ts`, rebuild with:
```bash
npm run build
```

**Note:** The `code.js` file already exists and has all the latest features, so you can skip this step for now.

### Step 3: Load Plugin in Figma

1. **Open Figma Desktop App** (not the web version - plugins work better in desktop)

2. **Open the Plugins Menu:**
   - Go to: `Menu → Plugins → Development → Import plugin from manifest...`
   - Or use shortcut: `Cmd + Option + P` (Mac) or `Ctrl + Alt + P` (Windows)

3. **Select the manifest.json file:**
   - Navigate to: `/Users/cutehuna/Downloads/DSColorMatch-main`
   - Select the `manifest.json` file
   - Click "Open"

4. **Run the Plugin:**
   - Go to: `Menu → Plugins → Development → DS Color Match`
   - Or use shortcut: `Cmd + Option + P` and search for "DS Color Match"

### Step 4: Test the Plugin

1. **Create a shape with a color:**
   - Draw a rectangle or any shape in Figma
   - Fill it with any color

2. **Select the shape:**
   - Click on the shape
   - The plugin should **automatically** detect the color and show results!

3. **You should see:**
   - ✅ Light Mode suggestions (exact matches and closest alternatives)
   - ✅ Dark Mode suggestions with WCAG AA/AAA badges
   - ✅ Contrast ratios for dark mode colors

### Troubleshooting

**If the plugin doesn't appear:**
- Make sure you're using Figma Desktop (not web)
- Check that `manifest.json`, `code.js`, and `ui.html` are all in the same folder
- Try restarting Figma

**If you see errors:**
- Make sure `code.js` exists (it should - it's already there)
- Check the Figma Console: `Menu → Plugins → Development → Open Console`

**If auto-fetch doesn't work:**
- Make sure you have a layer selected with a solid color fill
- Try clicking the pick button (eyedropper icon) manually

### Quick Test Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] Plugin loaded in Figma (via manifest.json)
- [ ] Plugin appears in Plugins → Development menu
- [ ] Can select a colored layer
- [ ] Plugin automatically shows color matches
- [ ] Dark mode suggestions appear with WCAG badges

---

**That's it!** Your plugin should now work with:
- ✅ Auto-fetch on selection
- ✅ Light mode suggestions
- ✅ Dark mode suggestions with WCAG compliance
