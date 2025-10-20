# NeuroWeave Website

This is the official website for the NeuroWeave project - a visionary research platform exploring the connection between human consciousness and technology through dream enhancement.

## Features

- **Responsive Design**: Fully responsive across all devices
- **Modern UI**: Built with Tailwind CSS for beautiful, consistent styling
- **Interactive Elements**: Smooth animations and transitions
- **Neural Network Background**: Dynamic particle animation representing neural connections
- **Six Main Pages**:
  - Home (index.html)
  - About (about.html)
  - Research (research.html)
  - Technology (technology.html)
  - Ethics (ethics.html)
  - Contact (contact.html)

## Setup Instructions

### Option 1: Using CDN (Quick Start)
The website is already configured to use Tailwind CSS via CDN. Simply open `index.html` in a web browser.

### Option 2: Local Development with Tailwind CLI

1. **Install Dependencies**
   ```powershell
   cd website
   npm install
   ```

2. **Build CSS**
   ```powershell
   npm run build
   ```

3. **Development Mode (with watch)**
   ```powershell
   npm run dev
   ```

4. **Open in Browser**
   - Open `index.html` in your web browser
   - Or use a local server:
     ```powershell
     python -m http.server 8000
     ```
   - Navigate to `http://localhost:8000`

## File Structure

```
website/
├── index.html          # Home page
├── about.html          # About NeuroWeave
├── research.html       # Research applications
├── technology.html     # Technology stack
├── ethics.html         # Ethics and safety
├── contact.html        # Contact form
├── css/
│   ├── input.css       # Tailwind source
│   └── output.css      # Compiled CSS (generated)
├── js/
│   └── main.js         # Interactive features
├── images/             # Image assets (add as needed)
├── package.json        # Node dependencies
└── tailwind.config.js  # Tailwind configuration
```

## Customization

### Colors
Edit the color scheme in `tailwind.config.js`:
```javascript
colors: {
  'neural-purple': '#7C3AED',
  'neural-blue': '#3B82F6',
  'neural-indigo': '#6366F1',
  'dream-dark': '#0F172A',
  'dream-darker': '#020617',
}
```

### Animations
Custom animations are defined in `tailwind.config.js` and can be modified:
- `animate-float`: Floating effect for hero elements
- `animate-glow`: Glowing effect for interactive elements
- `animate-pulse-slow`: Slow pulsing background elements

### JavaScript Features
The `main.js` file includes:
- Mobile menu toggle
- Smooth scroll for anchor links
- Fade-in animations on scroll
- Neural network particle animation
- Contact form handling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images (add webp format when images are added)
- Lazy loading for heavy content
- Efficient CSS with Tailwind's JIT compiler
- Minimal JavaScript for fast load times

## Accessibility

- Semantic HTML5 elements
- ARIA labels where appropriate
- Keyboard navigation support
- Sufficient color contrast ratios
- Responsive text sizing

## Future Enhancements

- [ ] Add actual images and graphics
- [ ] Implement backend for contact form
- [ ] Add blog/news section
- [ ] Create interactive demo/visualization
- [ ] Add internationalization (i18n)
- [ ] Implement dark/light mode toggle
- [ ] Add research paper downloads section
- [ ] Create participant portal

## License

MIT License - see [../LICENSE](../LICENSE) for details

## Contributing

Contributions welcome! Please ensure any UI changes maintain:
- Accessibility standards
- Responsive design principles
- Consistent color scheme and branding
- Performance optimization

---

Built with 💜 for the future of consciousness technology
