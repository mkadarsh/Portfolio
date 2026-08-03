# Adarsh M K - Professional Portfolio Website

A modern, responsive portfolio website built with HTML5, CSS3, and JavaScript. Showcasing full-stack development skills, AI/ML expertise, and professional projects.

## 📋 Features

- **Responsive Design**: Fully responsive and mobile-friendly layout
- **Modern UI**: Clean, professional design with gradient accents
- **Smooth Animations**: Scroll animations and interactive elements
- **Sections Included**:
  - Hero section with quick introduction
  - About section with education and background
  - Technical skills organized by category
  - Featured projects with descriptions
  - Work experience timeline
  - Certifications showcase
  - Contact form and information
  - Mobile-optimized navigation

## 🚀 Quick Start

### Option 1: Open in Browser (Simplest)
1. Navigate to the `Portfolio Website` folder
2. Double-click `index.html` to open in your default browser

### Option 2: Use VS Code Live Server
1. Install the "Live Server" extension from VS Code marketplace
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 3: Local Server
Using Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then navigate to `http://localhost:8000` in your browser.

## 📁 File Structure

```
Portfolio Website/
├── index.html       # Main HTML file
├── style.css        # Styling and responsive design
├── script.js        # Interactive elements and animations
└── README.md        # This file
```

## 🎨 Customization

### Update Personal Information
Edit the following in `index.html`:
- **Name & Title**: Hero section
- **Contact Details**: Contact section and footer
- **Social Links**: Update href attributes with your profiles
- **About Content**: Modify the about section
- **Projects**: Update or add project cards
- **Experience**: Modify timeline entries

### Change Colors
Edit the CSS variables in `style.css` (`:root` section):
```css
:root {
    --primary-color: #6366f1;      /* Main color */
    --accent-color: #ec4899;       /* Accent color */
    --text-dark: #1e293b;          /* Dark text */
    --text-light: #64748b;         /* Light text */
    /* ... more variables ... */
}
```

### Add More Sections
Follow the existing HTML structure and add new sections with the same class patterns.

## 🎯 Sections Overview

### Hero Section
- Eye-catching introduction
- Call-to-action buttons
- Social media links
- Animated profile icon

### About Section
- Professional summary
- Statistics (projects, internships, certifications)
- Education details
- Languages spoken

### Skills Section
- Organized by category:
  - Programming Languages
  - Web Technologies
  - Databases
  - AI/ML & Tools
  - Other Technologies
  - Soft Skills

### Projects Section
- Card-based layout
- Project descriptions
- Technology tags
- Hover effects

### Experience Section
- Timeline visualization
- Work experience details
- Key responsibilities

### Certifications Section
- Grid layout of certifications
- Icons and descriptions

### Contact Section
- Contact information
- Contact form
- Social links

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## ✨ Interactive Features

- **Mobile Menu**: Hamburger menu for mobile devices
- **Smooth Scrolling**: Smooth scroll to sections
- **Form Validation**: Contact form validation
- **Scroll Animations**: Elements animate on scroll
- **Counter Animation**: Statistics counter animation
- **Active Navigation**: Highlights current section in navbar
- **Scroll to Top**: Button appears when scrolling down
- **Parallax Effect**: Hero section parallax on scroll

## 📬 Contact Form

The contact form uses the `mailto:` protocol. When submitted, it will:
1. Validate that required fields are filled
2. Open the user's default email client
3. Pre-fill the email with form data

## 🔧 Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Grid and Flexbox
- **JavaScript (ES6+)**: Interactive elements
- **Font Awesome**: Icons library (CDN)
- **Google Fonts Compatible**: System fonts optimized

## 🌐 Deployment

### Deploy on GitHub Pages
1. Push the portfolio files to a GitHub repository.
2. Go to repository Settings → Pages.
3. Under Build and deployment, choose "Deploy from a branch".
4. Select the `main` branch and `/ (root)` as the folder.
5. GitHub Pages will publish the site using the root `index.html`.
6. The included `404.html` helps redirect unknown paths back to the home page.
7. Your site will be live at `https://yourusername.github.io/<repo-name>`.

### Deploy on Netlify
1. Connect the repository or drag and drop the project folder to Netlify.
2. Netlify will use the root `index.html` as the site entry point.
3. The included `netlify.toml` sets the publish directory to the repository root.
4. Your site will be live immediately.

### Deploy on Vercel
1. Push to GitHub
2. Connect Vercel to your GitHub account
3. Select the repository
4. Deploy!

## 🎯 SEO Optimization Tips

- Update `<title>` and meta description
- Add meta tags for social sharing
- Ensure proper heading hierarchy
- Add schema.org structured data
- Optimize image sizes
- Add alt text to images

## 🐛 Troubleshooting

### Contact form not working
- Ensure your default email client is configured
- Use an email service integration for better reliability

### Styles not loading
- Clear browser cache (Ctrl+Shift+Delete)
- Check file paths in HTML

### JavaScript errors
- Open browser console (F12) to check errors
- Ensure all files are in the same directory

## 📈 Future Enhancements

- [ ] Dark mode toggle
- [ ] Blog section
- [ ] Project filtering
- [ ] Backend email service
- [ ] Resume download button
- [ ] Multi-language support
- [ ] Analytics integration
- [ ] Case studies section

## 📄 License

This portfolio template is free to use and modify for personal use.

## 💡 Tips

1. **Add a Profile Photo**: Replace the icon with an actual photo in the hero section
2. **Update Project Images**: Add real project screenshots
3. **Link to Live Projects**: Add GitHub or live project links
4. **Keep It Fresh**: Update projects and experience regularly
5. **Test on Mobile**: Always test responsive design on actual devices
6. **Performance**: Optimize images before adding them

## 📞 Support

For questions or issues, refer to the code comments or check browser console for debugging information.

---

**Last Updated**: April 29, 2026
**Version**: 1.0.0
