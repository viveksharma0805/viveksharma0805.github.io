# Vivek Sharma — Professional Portfolio Website

A clean, responsive, single-page executive portfolio website for **Vivek Sharma** (Product Owner / Business Analyst — Automation & Document Processing).

Built with semantic HTML5 and modern **Tailwind CSS via CDN**, requiring zero build steps or npm installations.

---

## 🚀 Live Preview & Architecture

- **Live Profile Links:**
  - **LinkedIn:** [linkedin.com/in/viveshar/](https://linkedin.com/in/viveshar/)
  - **Email:** [viveksharma0805@gmail.com](mailto:viveksharma0805@gmail.com)
  - **Location:** Dublin, Ireland
- **Tech Stack:** HTML5, Modern Tailwind CSS (v3 CDN), Vanilla JavaScript, Google Fonts (*Plus Jakarta Sans* & *JetBrains Mono*).
- **Core Sections:**
  1. **Header & Navigation:** Sticky glassmorphic navbar with mobile responsive drawer and quick action links.
  2. **Hero Section:** Value proposition, credentials ribbon (`ABBYY MVP 2026`, `CSPO®`, `PRINCE2®`, `AZ-900`, `MBA`), and high-impact key metrics dashboard (€200K+ revenue, 97% time reduction, 99% manual effort cut, 100% audit compliance).
  3. **Executive Profile & Philosophy:** 8+ years background, delivery approach, and core methodologies.
  4. **Featured Enterprise Case Studies (Interactive):**
     - *Enterprise Invoicing & PO Digital Transformation* (€200K+ revenue, Power Platform, Dataverse, Document AI)
     - *Aviation Lease Contract Extraction with LLMs & IDP* (97% time reduction: 30m → <1m)
     - *High-Volume Broker Document Classification Engine* (99% manual work cut, 50+ templates, ABBYY FlexiCapture)
     - *HSE Centralised Fund-Request & Governance Platform* (100% auditable approvals, zero record conflicts)
     - *An Post Managed Identity Azure Integration* (Zero-trust Azure Functions, APIM, Blob Storage)
     - *Next-Gen IDP Evaluation Benchmark* (76-scenario test protocol & org-wide Wrike rollout)
     - *Filter controls* (All, IDP & AI, Power Platform, Cloud Integration) and *interactive deep-dive architecture modal*.
  5. **Core Competencies & Technology Matrix:** 4 pillars covering AI & IDP, Power Platform & Cloud, Agile Delivery, and Data & Tools.
  6. **Professional Experience Timeline:** Milestones at Inpute (Dublin), Amdocs (Telefónica LatAm), and Xcaliber Infotech.
  7. **Certifications & Education:** ABBYY MVP 2026, CSPO®, PRINCE2®, Azure AZ-900, MBA (UCD Michael Smurfit), B.E. Computer Science.
  8. **Interactive Contact Card & Direct Form:** Direct email launcher, phone, location, and one-click copy email button with animated toast notification.

---

## 💻 Local Testing & Preview

To preview the portfolio on your local machine:

### Option 1: Using Python Built-in Server (Recommended)
Open PowerShell or Terminal in `C:\Users\v.sharma\portfolio` and run:
```powershell
python -m http.server 8000
```
Then open your browser at: `http://localhost:8000`

### Option 2: Direct File Launch
Simply double-click `index.html` or run in PowerShell:
```powershell
Start-Process "C:\Users\v.sharma\portfolio\index.html"
```

### Option 3: VS Code Live Server
If using VS Code:
1. Open the folder `C:\Users\v.sharma\portfolio`.
2. Right click `index.html` and click **"Open with Live Server"**.

---

## 🌐 Deployment Instructions

### Method 1: GitHub Pages (Recommended — 100% Free Forever)

#### Step 1: Initialize Git and Create a GitHub Repository
1. Log in to your GitHub account (associated with `viveksharma0805@gmail.com`).
2. Click the **+** icon in the top right and select **New repository**.
3. Repository name options:
   - **User site (URL will be `https://viveshar.github.io`):** Name the repository exactly `<username>.github.io` (e.g. `viveshar.github.io`).
   - **Project site (URL will be `https://<username>.github.io/portfolio`):** Name it `portfolio` or `vivek-sharma-portfolio`.
4. Leave it as **Public** and do NOT check "Initialize this repository with a README". Click **Create repository**.

#### Step 2: Push the code from your local machine
Open PowerShell in `C:\Users\v.sharma\portfolio`:
```powershell
# Navigate to portfolio directory
cd C:\Users\v.sharma\portfolio

# Initialize Git
git init

# Add all files
git add .

# Commit files
git commit -m "Initial portfolio release for Vivek Sharma"

# Rename branch to main
git branch -M main

# Link to your remote GitHub repo (replace URL with your repository URL)
git remote add origin https://github.com/viveshar/portfolio.git

# Push to GitHub
git push -u origin main
```

#### Step 3: Enable GitHub Pages
1. Go to your GitHub repository in the browser.
2. Click **Settings** (top tab) &rarr; **Pages** (in the left sidebar).
3. Under **Build and deployment**:
   - **Source:** Select `Deploy from a branch`.
   - **Branch:** Select `main` and folder `/ (root)`.
   - Click **Save**.
4. Within 1 to 2 minutes, GitHub will show a banner at the top:
   > *Your site is live at `https://viveshar.github.io/portfolio/`*

#### Step 4 (Optional): Custom Domain
If you purchase a custom domain like `viveksharma.ie` or `viveksharma.dev`:
1. In **Settings** &rarr; **Pages** &rarr; **Custom domain**, enter your domain name.
2. Add a `CNAME` DNS record at your domain registrar pointing to `<username>.github.io`.

---

### Method 2: Vercel Deployment (Instant, Global CDN)

#### Step 1: Sign up with GitHub
1. Go to [vercel.com](https://vercel.com) and sign up/log in with your GitHub account.

#### Step 2: Import Project
1. Click **Add New...** &rarr; **Project**.
2. Select your `portfolio` or `viveshar.github.io` repository.
3. Leave Framework Preset as **Other** (static HTML).
4. Click **Deploy**.
5. Your site is live in under 20 seconds with automatic HTTPS and global edge CDN caching! Every time you `git push`, Vercel deploys automatically.

---

### Method 3: Netlify Drop (Zero Git Required)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `C:\Users\v.sharma\portfolio` folder directly into the browser window.
3. Your site is live immediately!

---

## 🛠️ How to Update and Customize Content

### 1. Adding or Modifying a Case Study
Each case study is configured in two places in `index.html`:

1. **The Grid Card (HTML):**
   Search for `<div class="project-card` in `index.html`. You can edit the title, tag (`idp`, `powerplatform`, or `cloud`), highlight metric, and description bullets.

2. **The In-Depth Architecture Modal (JavaScript):**
   Near the bottom of `index.html`, locate the `modalData` object:
   ```javascript
   'modal-powerplatform': {
     tag: 'Microsoft Power Platform & Document AI',
     title: 'Enterprise Digital Transformation: Invoice & PO Automation',
     impact: '€200K+ Commercial Value & 85% Error Reduction',
     challenge: '...',
     solution: '...',
     architecture: [ ... ],
     results: [ ... ]
   }
   ```
   Add a new entry or edit an existing one to update challenge details, technical architecture bullets, or quantifiable results.

### 2. Updating Key Metrics in Hero
Search for `Quick Metrics Dashboard` in `index.html` to adjust the 4 highlight stats:
- Revenue Generated (`€200K+`)
- Contract Processing Time Cut (`97%`)
- Manual Work Cut (`99%`)
- Audit Compliance (`100%`)

### 3. Adding New Certifications
Search for `<section id="certifications"` in `index.html`. Duplicate any certificate card block to add new certifications (e.g. AWS, PMI-ACP, etc.).

### 4. Updating Contact Information
All contact links are centralized:
- Email: `viveksharma0805@gmail.com`
- Phone: `+353 89 977 5918`
- LinkedIn: `https://linkedin.com/in/viveshar/`
- Location: `Dublin, Ireland`

---

## 📄 License & Attribution
Designed for **Vivek Sharma**. Custom animations, Tailwind CSS components, and modal architecture are open for personal modification and career presentation.
