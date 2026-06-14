# Aarav Sharma - Student Portfolio

A modern, responsive student portfolio website built with **HTML, CSS, JavaScript, Node.js, and Express** for the GEMMA Clubs assignment.

## Features

### Required Sections (All 11)
1. **Homepage** - Photo, name, grade, school, introduction, about me, quick statistics
2. **About the Student** - Full details, career aspirations, hobbies
3. **Academic Performance** - Grades table with progress bars
4. **GEMMA Club Participation** - 5 clubs with achievements
5. **Competition Achievements** - Interactive timeline
6. **Project Showcase** - 3 projects with images and descriptions
7. **Certificates Gallery** - Interactive lightbox gallery
8. **Skills Section** - Academic, technical, and soft skills with progress bars
9. **Student Blog** - 3 sample blog posts with full content modals
10. **Testimonials** - Teacher, parent, and mentor feedback
11. **Contact Section** - Working contact form with Express API

### Bonus Features
- Animated statistics counters
- Achievement timeline
- Interactive certificates lightbox (keyboard navigation)
- Downloadable/printable resume
- Video introduction embed
- Dark mode toggle (persisted in localStorage)
- Smooth scroll navigation
- Mobile responsive design
- Scroll-triggered animations

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or higher)

### Installation

```bash
# Install dependencies
npm install

# Start the server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── server.js              # Express server & API routes
├── package.json
├── public/
│   ├── index.html         # Main portfolio page
│   ├── resume.html        # Downloadable resume
│   ├── css/
│   │   └── style.css      # All styles (light + dark mode)
│   └── js/
│       └── main.js        # Interactivity & animations
```

## Customization

Replace the placeholder student information in `public/index.html` with your own details:
- Student name, photo, school, grade
- Academic grades and achievements
- Club participation and projects
- Blog posts and testimonials
- Contact email and social links

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Node.js, Express.js
- **Fonts:** Google Fonts (Inter, Playfair Display)
- **Icons:** Font Awesome 6

## License

MIT
