
# 🌸 Hassani Khadidja — Developer Portfolio

A modern **personal portfolio website** built with **Next.js and TypeScript** to showcase projects, technical skills, and professional experience.

The portfolio presents selected work, highlights technical expertise, and offers a simple way for collaborators, recruiters, or clients to connect.

---

# ✨ Features

* 🎨 Clean and modern responsive design
* 🚀 Built with **Next.js App Router**
* 📱 Fully responsive layout
* 🧩 Reusable component-based architecture
* 📂 Featured projects showcase
* 🛠 Skills & tools section
* 📬 Contact and social links
* 🔍 SEO optimized metadata
* ⚡ Smooth UI transitions
* 🎯 Simple and maintainable code structure

---

# 🛠 Tech Stack

**Framework**

* Next.js (App Router)

**Language**

* TypeScript

**Frontend**

* React

**Styling**

* CSS with design tokens

**Deployment**

* Vercel (recommended)

---

# 📁 Project Structure

```
app/
│
├── layout.tsx        # Root layout with Navbar and Footer
├── page.tsx          # Homepage
├── globals.css       # Global styles and design tokens
│
├── about/
│   └── page.tsx
│
├── projects/
│   └── page.tsx
│
├── contact/
│   └── page.tsx
│
└── icon.png


components/
│
├── Hero.tsx
├── Navbar.tsx
├── Footer.tsx
├── ProjectCard.tsx
└── SocialLinks.tsx


data/
└── projects.ts       # Featured project data


lib/
└── sendEmail.ts      # Contact form email handler


public/
└── picture.png
```

---

# 🚀 Getting Started

## 1️⃣ Install dependencies

```bash
npm install
```

or

```bash
yarn
```

---

## 2️⃣ Run the development server

```bash
npm run dev
```

Then open your browser and visit:

```
http://localhost:3000
```

---

# 🌐 Environment Variables

Create a `.env.local` file in the root directory:

```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

This variable is used for:

* OpenGraph metadata
* SEO configuration
* Social sharing previews

---

# 🎨 Design System

The portfolio uses a **soft pink gradient design system** built with CSS variables and reusable tokens.

### Design principles

* consistent spacing
* soft shadows
* clean typography
* smooth transitions
* reusable color tokens

### Example token

```
--pink-500: #ff6eb4;
```

---

# 🔤 Typography

The design uses a combination of friendly and modern fonts:

| Font          | Usage              |
| ------------- | ------------------ |
| **Nunito**    | Body text          |
| **Pacifico**  | Display / headings |
| **Quicksand** | UI elements        |

---

# 📸 Main Sections

The homepage includes the following sections:

### Hero Section

Introduction and personal branding.

### Featured Projects

A curated list of highlighted projects.

### Skills & Tools

Technologies and tools used by the developer.

### Contact / Social Links

Links to professional profiles and contact methods.

---

# 📦 Deployment

The recommended deployment platform is:

**Vercel**

### Build the project

```bash
npm run build
```

### Start production server

```bash
npm start
```

---

# 📬 Contact

If you would like to collaborate or discuss a project, feel free to reach out.

* GitHub
* LinkedIn
* Email

More details are available on the **Contact page** of the website.

---

# 📄 License

This project is open source and available under the **MIT License**.

You are free to use, modify, and distribute it.

---

⭐ If you like this project, consider giving it a **star** on GitHub!
