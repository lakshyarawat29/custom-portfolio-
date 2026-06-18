# PERSONAL PORTFOLIO CMS SPEC

## Goal

Build a personal developer portfolio with:

1. Public Portfolio Website
2. Admin Dashboard

The purpose of the admin dashboard is to allow me to update content without modifying code.

Whenever I add a project, achievement, experience, blog, or skill from the admin panel, it should automatically appear on the public website.

The project should prioritize:

* Simplicity
* Beautiful design
* Easy maintenance
* Fast development

Avoid enterprise-level complexity.

---

# Tech Stack

Frontend:

* Next.js
* TypeScript
* TailwindCSS
* Framer Motion
* React Three Fiber
* Drei

Backend:

* Next.js API Routes

Database:

* PostgreSQL (Supabase)

Authentication:

* NextAuth

Deployment:

* Vercel

Storage:

* Supabase Storage

---

# Core Features

## Public Website

Pages:

* Home
* Projects
* Experience
* Achievements
* Contact

---

## Admin Dashboard

Protected by login.

Capabilities:

* Add Project

* Edit Project

* Delete Project

* Add Experience

* Edit Experience

* Delete Experience

* Add Achievement

* Edit Achievement

* Delete Achievement

* Add Skill

* Edit Skill

* Delete Skill

* Change Hero Section

* Upload Images

---

# Design Philosophy

The portfolio should feel like:

"A futuristic digital showcase room."

Not:

* A dashboard
* A resume website
* A Bootstrap template

Inspired by:

* Apple
* Stripe
* Linear
* Awwwards

---

# 3D Experience

Use React Three Fiber.

Create:

## Hero Scene

A floating 3D room.

Contains:

* Floating cards
* Soft particles
* Dynamic lighting
* Camera movement

---

## Project Showcase

Projects appear as:

* Floating glass cards
* Hover animations
* Smooth transitions

---

## Skills Galaxy

Skills represented as floating nodes.

Categories:

* Backend
* Frontend
* Cloud
* AI

---

# Database Tables

## Hero

```sql
id
title
subtitle
description
profile_image
resume_link
github_link
linkedin_link
```

## Project

```sql
id
title
description
stack
github_url
live_url
image_url
featured
created_at
```

## Experience

```sql
id
company
role
description
start_date
end_date
logo_url
```

## Achievement

```sql
id
title
description
year
image_url
```

## Skill

```sql
id
name
category
level
```

---

# Public Website Layout

## Home

Sections:

Hero

Featured Projects

Skills Galaxy

Experience Timeline

Achievements

Contact

---

## Projects Page

Grid Layout

Project Card:

* Image
* Title
* Description
* Tech Stack
* Github
* Live Demo

---

## Experience Page

Timeline Layout

Show:

* Company
* Role
* Duration
* Description

---

# Animations

Use:

* Framer Motion
* GSAP if necessary

Animations:

* Fade In
* Slide Up
* Scale
* Hover Lift
* Smooth Page Transition

Avoid:

* Excessive spinning
* Flashy effects
* Distracting animations

---

# Admin Dashboard

Sidebar:

* Dashboard
* Hero
* Projects
* Experience
* Skills
* Achievements

Dashboard should show:

* Total Projects
* Total Skills
* Total Achievements

---

# Folder Structure

```text
src/

app/
  (public)/
  admin/

components/
  ui/
  sections/
  three/

lib/
  db/
  auth/

actions/

types/

hooks/
```

---

# Coding Rules

* Use TypeScript everywhere
* No any types
* Reusable components
* Server Components when possible
* Client Components only when necessary

---

# UI Components

Create reusable:

* Button
* Card
* Modal
* Section Wrapper
* Project Card
* Timeline Item
* Skill Badge

---

# Theme

Dark Mode First

Colors:

* Black
* White
* Purple Accent
* Cyan Accent

Use glassmorphism sparingly.

---

# Mobile

Must work on:

* Mobile
* Tablet
* Desktop

The 3D scene should gracefully degrade on low-end devices.

---

# Deliverables

Generate:

1. Database schema
2. Supabase setup
3. Authentication
4. Admin dashboard
5. Public website
6. CRUD operations
7. Responsive UI
8. 3D hero section
9. Deployment configuration

Build the project incrementally and keep the architecture simple.
