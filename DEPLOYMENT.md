# Deployment Guide — Julian Zachar-Fink Portfolio

This guide walks you through connecting this project to GitHub and Netlify for automatic deployment.
After the one-time setup, every `git push` to `main` will trigger a live site update in ~60 seconds.

---

## Prerequisites

- [Git](https://git-scm.com/downloads) installed on your machine
- A [GitHub](https://github.com) account
- A [Netlify](https://netlify.com) account (free tier is fine)

---

## Step 1 — Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Name the repository (e.g. `portfolio`)
3. Set visibility to **Public** or **Private** — either works with Netlify
4. **Do NOT** check "Add a README file" or any other initialisation options
5. Click **Create repository**
6. Copy the repository URL shown (e.g. `https://github.com/YOUR_USERNAME/portfolio.git`)

---

## Step 2 — Push the Code to GitHub

Open a terminal in the project root (`c:\Users\Humbik\Desktop\AI Projects\Person Website`) and run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME/portfolio.git` with the URL you copied in Step 1.

After this, refresh your GitHub repository page — you should see all the project files.

---

## Step 3 — Connect Netlify to GitHub

1. Log in to [app.netlify.com](https://app.netlify.com)
2. Click **Add new site** → **Import an existing project**
3. Choose **Deploy with GitHub**
4. Authorise Netlify to access your GitHub account if prompted
5. Select your repository (`portfolio`)
6. On the build settings page:
   - **Branch to deploy:** `main`
   - **Build command:** *(leave blank)*
   - **Publish directory:** `src`
   
   > The `netlify.toml` file already configures these settings, so Netlify may auto-fill them.

7. Click **Deploy site**

Netlify will deploy your site and give you a URL like `https://random-name.netlify.app`.

---

## Step 4 — Netlify Forms (Contact Form)

The contact form is already configured to work with Netlify Forms — no extra setup needed.

Netlify automatically detects the `<form data-netlify="true">` tag when it deploys the site.

To view form submissions:
- Go to your Netlify site dashboard
- Click **Forms** in the top navigation
- Click on the **"contact"** form to see all submissions

You can also set up email notifications for new submissions under **Forms → Settings → Form notifications**.

---

## Step 5 — Auto-Deploy Workflow

After the one-time setup, the workflow is:

```bash
# Make changes to any file in the project, then:
git add .
git commit -m "feat: description of what changed"
git push
```

Netlify detects the push and starts a new deployment automatically.
The live site updates within ~60 seconds. You can watch the progress in the Netlify dashboard under **Deploys**.

---

## Optional: Custom Domain

1. In your Netlify site dashboard, go to **Domain management** → **Add a custom domain**
2. Enter your domain (e.g. `julianzf.com`)
3. Follow the instructions to update your domain's DNS:
   - Add a **CNAME record** pointing `www` → `your-site-name.netlify.app`
   - Or point the apex domain using Netlify DNS
4. Netlify provides a free SSL certificate automatically via Let's Encrypt

---

## Adding New Content

When you want to add new projects, certificates, or sections, just tell Claude Code:

- **New mechanical project:** "Add a new mechanical project: [name], [description], [tech used]"
- **New software project:** "Add a new software project: [name], [description], [tech used]"
- **New certificate:** "Add a new certificate: [name], [issuer], [year], [description]"
- **New section:** "Add a new [section name] section with [content]"

Attach images as `.jpg`/`.png` and PDFs directly in the chat — Claude will place them in the right folder and update the HTML.

Claude will commit and push automatically.
