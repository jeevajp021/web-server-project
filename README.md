# CyberClash 2026 - Cyber Security Hackathon Website

A complete, production-ready website for a cyber security hackathon event with a modern hacker theme.

## 🎯 Features

### Pages Included
- **Home** - Hero section with event details and key features
- **About** - Detailed benefits, perks, and event schedule
- **Register** - Registration form with validation
- **Login** - User authentication form
- **FAQ** - Expandable questions and answers
- **Location** - Google Maps integration and venue details
- **Contact** - Contact form and information

### Design Highlights
- **Hacker Theme** - Black background with green (#2cff05) and red (#ff0000) accents
- **Custom Cursor** - Animated cursor follower effect
- **Matrix Rain** - Animated background effect on hero section
- **Glitch Effects** - Text glitch animations
- **Smooth Scrolling** - Enhanced user experience
- **Fully Responsive** - Mobile-first design approach
- **SEO Optimized** - Meta tags and semantic HTML
- **WCAG 2.1 AA** - Accessibility compliant

### Interactive Features
- ✅ Form validation (Register, Login, Contact)
- ✅ FAQ accordion with smooth animations
- ✅ Counter animations for statistics
- ✅ Mobile-responsive navigation menu
- ✅ Scroll-triggered animations
- ✅ Google Maps integration
- ✅ Social media sharing buttons

## 📁 File Structure

```
cyberclash-2026/
├── index.html          # Homepage
├── about.html          # About page
├── register.html       # Registration form
├── login.html          # Login form
├── faq.html            # FAQ page
├── location.html       # Location with map
├── contact.html        # Contact form
├── styles.css          # Main stylesheet
├── pages.css           # Inner pages stylesheet
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🚀 Quick Start

### Option 1: Local Development
1. Download all files to a folder
2. Open `index.html` in a web browser
3. Navigate through the site using the menu

### Option 2: Deploy to Hosting
1. Upload all files to your web hosting service (e.g., Netlify, Vercel, GitHub Pages)
2. Ensure all files are in the same directory
3. Access via your domain

### Option 3: GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```
Enable GitHub Pages in repository settings.

## 🔧 Configuration

### Google Maps API
To enable the map on the Location page:
1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Open `location.html`
3. Replace `YOUR_API_KEY` in line with script tag:
```html
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_API_KEY&callback=initMap" async defer></script>
```

### Customization Points

#### Colors (in `styles.css`)
```css
:root {
    --primary-black: #000000;
    --primary-green: #2cff05;
    --accent-red: #ff0000;
}
```

#### Event Details (in `index.html`)
- Event date: Line 48
- Location: Footer contact info
- Registration slots: Line 102

#### Contact Information
Update email, phone, and address in:
- Footer (all pages)
- Contact page

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance

- Optimized CSS with minimal dependencies
- Vanilla JavaScript (no jQuery)
- Lightweight Google Fonts
- Lazy loading for map
- Target: <3 second page load

## ♿ Accessibility

- Semantic HTML5 structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Color contrast ratio compliant

## 📝 Form Validation

All forms include client-side validation:

### Registration Form
- Name: Min 2 characters
- Email: Valid email format
- Phone: 10 digits
- Terms: Must be checked

### Login Form
- Username: Min 3 characters
- Password: Min 6 characters

### Contact Form
- Name: Min 2 characters
- Email: Valid email format
- Message: Min 10 characters

## 🎨 Typography

- **Display Font**: Share Tech Mono (monospace hacker style)
- **Body Font**: Roboto Mono (readable monospace)

## 🔐 Security Notes

This is a front-end only website. For production:
1. Implement backend form handling
2. Add HTTPS encryption
3. Sanitize all user inputs
4. Implement CAPTCHA on forms
5. Add rate limiting
6. Secure API keys

## 📊 SEO Optimization

- Meta descriptions on all pages
- Semantic HTML structure
- Open Graph tags for social sharing
- Keyword optimization
- Mobile-friendly design
- Fast load times

## 🎯 Target Audience

Cyber security students looking to:
- Test their hacking skills
- Learn from experts
- Win prizes
- Network with peers

## 💡 Key Messages

- "Register soon" - Primary CTA
- "Breach the limits. Own the challenge." - Hero tagline
- Focus on: Learning, Prizes, Networking, Real challenges

## 🐛 Known Limitations

1. Google Maps requires API key
2. Forms submit client-side only (no backend)
3. Cursor follower disabled on touch devices
4. Matrix rain may impact performance on low-end devices

## 🔄 Future Enhancements

- Backend integration for form submission
- User dashboard after login
- Live event countdown timer
- Team formation system
- Real-time leaderboard
- Blog/News section

## 📞 Support

For questions or issues:
- Email: info@cyberclash.com
- Website: [Your Domain]

## 📄 License

This website template is created for CyberClash 2026 Hackathon.

## 🙏 Credits

- Design inspired by modern hacker aesthetics
- Matrix rain effect: Custom JavaScript
- Icons: Inline SVG
- Fonts: Google Fonts

---

**Built with ❤️ for the cybersecurity community**

Last Updated: February 2026
