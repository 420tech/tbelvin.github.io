# 📄 Product Requirements Document (PRD)

**Project Name:** Tim Belvin Portfolio & Blog  
**Type:** Static Website  
**Hosting:** GitHub Pages  
**Tech Stack:** HTML, CSS, JavaScript (optional), Markdown (for blog), GitHub Pages

---

## 🎯 Purpose & Goals

- Showcase Tim Belvin’s professional accomplishments, apps, and technical skills.
- Provide a personal blog space for sharing insights, tutorials, and reflections.
- Serve as a lightweight, fast-loading, mobile-friendly site.
- Be easy to maintain and update via GitHub and VS Code.

---

## 🧩 Core Features

| Feature             | Description                                                                 |
|---------------------|-----------------------------------------------------------------------------|
| **Home Page**        | Hero section with name, tagline, featured projects, and call-to-action.     |
| **About Page**       | Bio, tech stack, mission, and values.                                       |
| **Apps Page**        | Gallery of apps with screenshots, tech used, and links to GitHub or stores. |
| **Blog Page**        | List of blog posts written in Markdown, sorted by date.                     |
| **Blog Post Layout** | Individual post pages with title, date, tags, and content.                  |
| **Contact Section**  | Email, GitHub, LinkedIn, and optional contact form.                         |
| **Responsive Design**| Mobile-first layout using CSS Flexbox or Grid.                             |

---

## 🖼️ Design Guidelines

- Clean, modern aesthetic with emotional warmth.
- Use a neutral color palette with accent colors for highlights.
- Typography: Sans-serif fonts for readability.
- Include subtle animations or transitions for interactivity.

---

## 🧱 Technical Requirements

- Static HTML/CSS/JS files stored in GitHub repository.
- Blog posts written in Markdown (`/blog/posts/*.md`).
- Optional use of a static site generator (e.g., Jekyll or Hugo) if needed.
- Site must build and deploy via GitHub Pages.
- All links and images must use relative paths for portability.
- SEO-friendly metadata and Open Graph tags.

---

## 🗂️ Folder Structure (Suggested)
/root ├── index.html ├── about.html ├── apps.html ├── blog.html ├── /blog │     └── /posts │          └── post1.md ├── /assets │     ├── /images │     └── /css └── /scripts


---

## 📝 Initial Content Suggestions

- **Hero tagline:** “Empathetic Engineering. Real-World Impact.”
- **Featured apps:** PropertyInspectorApp, plus other notable tools.
- **First blog post idea:** “Why Emotional Design Matters in SaaS”
- **About section:** Blend technical bio with personal values (Pam, Cocoa, emotional design)

---

## ✅ Success Criteria

- Site loads quickly and displays correctly on desktop and mobile.
- GitHub Pages deployment is stable and automatic.
- Blog posts are easy to add and render cleanly.
- Visitors can easily navigate to apps, blog, and contact info.
