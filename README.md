# RFP Partner Decision Tree

An interactive decision tree for selecting the right data platform partner (Collibra, Attaccama, Atlan, Coalesce, Dawiso) when responding to RFPs.

---

## Deploy to Vercel (recommended — ~10 minutes)

### Step 1: Install dependencies locally (optional — just to test)
```bash
npm install
npm run dev
```
Open http://localhost:5173 to preview locally.

### Step 2: Push to GitHub
1. Go to https://github.com/new and create a new repository (e.g. `rfp-decision-tree`)
2. Run these commands in this folder:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/rfp-decision-tree.git
git push -u origin main
```

### Step 3: Deploy on Vercel
1. Go to https://vercel.com and sign in (free account is fine)
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Leave all settings as defaults — Vercel auto-detects Vite
5. Click **Deploy**
6. In ~60 seconds you'll get a live URL like `https://rfp-decision-tree.vercel.app`

### Step 4: Add to Microsoft Teams
1. Open the Teams channel where you want to share it
2. Click the **+** icon next to the channel tabs at the top
3. Search for and select **"Website"**
4. Paste your Vercel URL
5. Give the tab a name like "RFP Partner Selector"
6. Click **Save**

Done! The tool is now live as a Teams tab for your whole team. ✅

---

## Project structure

```
rfp-decision-tree/
├── index.html          # HTML entry point
├── vite.config.js      # Vite configuration
├── package.json        # Dependencies
└── src/
    ├── main.jsx        # React entry point
    └── App.jsx         # The decision tree app
```

---

## Updating the content

All partner data and decision logic lives in `src/App.jsx`:

- **PARTNERS** object — edit partner names, colours, evidence points
- **TREE** object — edit the decision questions and logic
- **CATALOGUE_BRANCH** object — edit the catalogue-specific branch

After editing, just push to GitHub and Vercel redeploys automatically.
