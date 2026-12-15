# Uday Kumar N - Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS v4, showcasing web development projects and skills with light/dark theme support.

## 🚀 Features

- **Responsive Design**: Mobile-first layout built with Tailwind CSS utilities
- **Light & Dark Mode**: Persistent theme switching via `ThemeContext` (`localStorage` + `.dark` class)
- **Modern Tech Stack**: Built with React 19, Vite 6, and Tailwind CSS v4
- **Smooth Animations**: Framer Motion (`SplitText`) and AOS (Animate On Scroll) integration
- **Contact Form**: Functional EmailJS integration with HTML5 form validation
- **Component-Based Architecture**: Modular, maintainable component structure
- **Accessibility**: ARIA labels, semantic HTML, and keyboard navigation

## 🛠️ Tech Stack

- **Frontend**: React 19, React Router 7
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), `tailwindcss-animate`
- **Animations**: Framer Motion, AOS (Animate On Scroll)
- **Icons**: Font Awesome 6, Lucide React
- **Contact**: EmailJS (`emailjs-com`)
- **Build Tool**: Vite 6

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-new
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory (see `env.example`):
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id_here
   VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🔧 Project Structure

```
src/
├── components/
│   └── react-bits/
│       └── SplitText.jsx       # Animated hero heading
├── lib/
│   └── utils.js                # Classname merge helper
├── main-comp/
│   ├── components/             # Page section components
│   │   ├── Header.jsx          # Navigation, mobile menu, and social sidebar
│   │   ├── ThemeToggle.jsx     # Light/dark mode toggle button
│   │   ├── Hero.jsx            # Main hero section
│   │   ├── About.jsx           # About and skills section
│   │   ├── Projects.jsx        # Projects showcase
│   │   ├── Contact.jsx         # Contact form (EmailJS)
│   │   └── Footer.jsx          # Footer with social links
│   ├── context/
│   │   └── ThemeContext.jsx    # Theme state provider
│   └── Portfolio.jsx           # Main portfolio page
├── assets/                     # Images and static assets
├── index.css                   # Tailwind v4 entry & theme variables
├── App.jsx                     # Root router component
└── main.jsx                    # Application entry point
```

## 🎨 Customization

### Adding New Projects

Edit `src/main-comp/components/Projects.jsx`:

```jsx
const projects = [
  {
    title: "Your Project Title",
    description: "Project description here...",
    image: projectImage,
    link: "https://your-project-url.com",
    technologies: ["React", "Node.js", "MongoDB"]
  },
  // ... more projects
];
```

### Modifying Styles & Theme

- Theme variables, dark mode variant (`@custom-variant dark`), and custom `@theme inline` tokens are in `src/index.css`.
- Component styling uses Tailwind CSS v4 utility classes directly in JSX.

### Updating Contact Form

1. Set up an EmailJS account and get your service ID, template ID, and public key.
2. Add them to `.env.local`.
3. Customize the form fields in `src/main-comp/components/Contact.jsx`.

## 🌐 Deployment

### Vercel / Netlify
1. Connect your repository or build with `npm run build` (outputs to `dist/`).
2. Set the `VITE_EMAILJS_*` environment variables in your hosting dashboard.

## 📞 Contact

- **LinkedIn**: [Uday Kumar N](https://www.linkedin.com/in/udaykumar-n-83907a230/)
- **GitHub**: [uday7223](https://github.com/uday7223)
- **Email**: Use the contact form on the website
