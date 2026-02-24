# 🚀 Quick Start - Load Plugin in Figma (2 Minutes)

## ✅ Your plugin is ready! All files are in place.

### **Option 1: Load Immediately (No Build Needed)**

Since `code.js` already exists with all features, you can load it right now:

1. **Open Figma Desktop App** (required - not web version)

2. **Import Plugin:**
   - Menu: `Plugins → Development → Import plugin from manifest...`
   - Or shortcut: `Cmd + Option + P` (Mac) / `Ctrl + Alt + P` (Windows)
   - Navigate to: `/Users/cutehuna/Downloads/DSColorMatch-main`
   - Select: `manifest.json`
   - Click "Open"

3. **Run Plugin:**
   - Menu: `Plugins → Development → DS Color Match`
   - Or shortcut: `Cmd + Option + P` → search "DS Color Match"

4. **Test It:**
   - Draw a rectangle in Figma
   - Fill it with any color
   - **Select the shape** → Plugin automatically shows matches! 🎉

---

### **Option 2: Install Dependencies First (For Future Development)**

If you want to modify `code.ts` later, install dependencies:

```bash
cd /Users/cutehuna/Downloads/DSColorMatch-main
npm install
```

**If you get permission errors, try:**
```bash
# Option A: Use sudo (if comfortable)
sudo npm install

# Option B: Install locally (recommended)
npm install --prefix .

# Option C: Use npx (no global install)
npx npm install
```

Then build TypeScript changes:
```bash
npm run build
```

---

## 🎯 What You Should See

When you select a colored layer:

1. **Light Mode Section:**
   - Exact matches (green badge)
   - Closest alternatives

2. **Dark Mode Section:** 🌙
   - WCAG compliant suggestions
   - Badges: AAA, AA, AAA Large, AA Large
   - Contrast ratios (e.g., "4.5:1")

3. **Auto-fetch:** Color automatically detected when you select a layer!

---

## ❓ Troubleshooting

**Plugin not showing?**
- Use Figma Desktop (not web)
- Check all files are in same folder
- Restart Figma

**Auto-fetch not working?**
- Select a layer with a solid color fill
- Try the eyedropper button manually

**Need help?** Check `SETUP_INSTRUCTIONS.md` for detailed steps.
