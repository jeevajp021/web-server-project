// ==================== Custom Cursor Follower ====================
const cursorFollower = document.getElementById('cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursorFollower.style.left = e.clientX + 'px';
    cursorFollower.style.top = e.clientY + 'px';
});

// ==================== Mobile Menu Toggle ====================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link, .nav-btn');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
}

// ==================== Navbar Scroll Effect ====================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 5px 30px rgba(44, 255, 5, 0.3)';
    } else {
        navbar.style.boxShadow = '0 0 20px rgba(44, 255, 5, 0.2)';
    }
    
    lastScroll = currentScroll;
});

// ==================== Matrix Rain Effect ====================
const matrixRain = document.getElementById('matrixRain');

if (matrixRain) {
    const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 16;
    const columns = Math.floor(window.innerWidth / fontSize);
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    
    matrixRain.appendChild(canvas);
    
    const drops = [];
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }
    
    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#2cff05';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = characters.charAt(Math.floor(Math.random() * characters.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(draw, 35);
    
    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ==================== Counter Animation ====================
const statNumbers = document.querySelectorAll('.stat-number');

const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.ceil(start).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    };
    
    updateCounter();
};

const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.dataset.target);
            animateCounter(entry.target, target);
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

statNumbers.forEach(stat => {
    counterObserver.observe(stat);
});

// ==================== Scroll-triggered Animations ====================
const animatedElements = document.querySelectorAll('[data-aos]');

const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.style.animationDelay = delay + 'ms';
            }, delay);
            elementObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
});

animatedElements.forEach(element => {
    elementObserver.observe(element);
});

// ==================== Smooth Scroll ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// ==================== Simulated Users & Login Handler ====================
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    if (!loginForm) {
        console.error("Login form not found → check <form id='loginForm'> in HTML");
        return;
    }

    console.log("Login form detected → submit handler attached");

    // Database simulation
    const fakeUsers = [
        { id: 1, username: 'admin',     email: 'admin@cyberclash.in',     password: 'Jeeva@2026' },
        { id: 2, username: 'jeeva',     email: 'jeeva.cs22@pes.edu',      password: 'jeeva2003'  },
        { id: 3, username: 'moderator', email: 'mod@cyberclash.in',       password: 'clash2026mod' },
        { id: 4, username: 'hacker1',   email: 'hacker1@ctf.fun',         password: 'password123' },
        { id: 5, username: 'cyberkid',  email: 'cyberkid07@gmail.com',    password: 'letmein2026' },
        { id: 6, username: 'anon1337',  email: 'anon1337@proton.me',      password: 'anonhacker' },
        { id: 7, username: 'bugbounty', email: 'bounty@yeswehack.com',    password: 'hunter1337' },
        { id: 8, username: 'guest',     email: 'guest@cyberclash.in',     password: 'guestpass'  },
    ];

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();  // Critical: stops refresh

        const usernameInput = document.getElementById('username')?.value || '';
        const passwordInput = document.getElementById('password')?.value || '';

        // Weak sanitization (only removes single quotes → classic vuln)
        const sanitizedUsername   = usernameInput.replace(/'/g, '');
        const sanitizedPassword   = passwordInput.replace(/'/g, '');

        // Debug: show what vulnerable query would look like
        console.log('[BACKEND QUERY]',
            `SELECT * FROM users WHERE username = '${sanitizedUsername}' AND password = '${sanitizedPassword}'`
        );

        // ───────────────────────────────────────────────────────
        // SQLi detection: UNION SELECT dump
        // ───────────────────────────────────────────────────────
        const inputLower = (usernameInput + ' ' + passwordInput).toLowerCase();
        if (inputLower.includes('union') && inputLower.includes('select')) {
            console.log("UNION SELECT detected → showing dump");

            let dump = 'SQL Injection successful ────── User Database Dump ──────\n\n';

            fakeUsers.forEach(u => {
                dump += `ID: ${u.id}\n`;
                dump += `username: ${u.username.padEnd(12)}\n`;
                dump += `email:    ${u.email}\n`;
                dump += '───────────────────────────────────\n';
            });

            const dumpBox = document.createElement('pre');
            dumpBox.textContent = dump;
            dumpBox.style.cssText = `
                background: #0d1a00; color: #00ff41; padding: 1.4rem;
                border: 2px solid #00ff41; margin: 1.5rem 0;
                font-family: 'Share Tech Mono', monospace;
                white-space: pre-wrap; overflow-x: auto; line-height: 1.5;
            `;
            dumpBox.className = 'sqli-dump';

            // Clear old dumps
            document.querySelectorAll('.sqli-dump').forEach(el => el.remove());

            loginForm.insertAdjacentElement('afterend', dumpBox);
            dumpBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

            return; // exit handler
        }

        // ───────────────────────────────────────────────────────
        // Normal login (no injection)
        // ───────────────────────────────────────────────────────
        const matchedUser = fakeUsers.find(u =>
            u.username === sanitizedUsername &&
            u.password === passwordInput   // ← original password (not sanitized)
        );

        // Create or reuse feedback element
        let feedback = document.querySelector('.login-feedback');
        if (!feedback) {
            feedback = document.createElement('div');
            feedback.className = 'login-feedback';
            feedback.style.padding = '14px';
            feedback.style.margin = '16px 0';
            feedback.style.borderRadius = '4px';
            feedback.style.textAlign = 'center';
            feedback.style.fontFamily = "'Share Tech Mono', monospace";
            feedback.style.fontSize = '1.05rem';
            loginForm.appendChild(feedback);
        }

        // Reset previous style
        feedback.style.background = '';
        feedback.style.color = '';
        feedback.style.border = '';

        if (matchedUser) {
            feedback.style.background = 'rgba(0, 255, 65, 0.18)';
            feedback.style.color = '#00ff41';
            feedback.style.border = '1px solid #00ff41';

            if (matchedUser.username === 'admin') {
                feedback.textContent = 'Admin access granted... Redirecting in 2 seconds';
                setTimeout(() => {
                    window.location.href = 'admin.html';
                }, 2000);
            } else {
                feedback.textContent = `Logged in as ${matchedUser.username} (standard user)`;
            }
        } else {
            feedback.style.background = 'rgba(255, 80, 80, 0.18)';
            feedback.style.color = '#ff4444';
            feedback.style.border = '1px solid #ff4444';
            feedback.textContent = 'Invalid username or password';
        }
    });
});



// Contact Form Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(error => error.remove());
        document.querySelectorAll('.input-error').forEach(input => input.classList.remove('input-error'));
        
        let isValid = true;
        
        // Name validation
        const nameInput = document.getElementById('contactName');
        if (nameInput.value.trim().length < 2) {
            showError(nameInput, 'Name must be at least 2 characters long');
            isValid = false;
        }
        
        // Email validation
        const emailInput = document.getElementById('contactEmail');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Message validation
        const messageInput = document.getElementById('message');
        if (messageInput.value.trim().length < 10) {
            showError(messageInput, 'Message must be at least 10 characters long');
            isValid = false;
        }
        
        if (isValid) {
            showSuccessMessage('Message sent successfully! We will get back to you soon.');
            contactForm.reset();
        }
    });
}

// Helper function to show errors
function showError(input, message) {
    input.classList.add('input-error');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    input.parentElement.appendChild(errorDiv);
}

// Helper function to show success messages
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    
    // VULNERABILITY: Using innerHTML instead of textContent
    // This allows <script>alert('XSS')</script> to execute
    successDiv.innerHTML = message; 
    
    const form = document.querySelector('form');
    form.parentElement.insertBefore(successDiv, form);
    
    setTimeout(() => {
        successDiv.style.opacity = '0';
        setTimeout(() => successDiv.remove(), 300);
    }, 3000);
}

// ==================== Google Maps Initialization ====================
function initMap() {
    // PES University coordinates
    const pesUniversity = { lat: 13.0267, lng: 77.5646 };
    
    const mapElement = document.getElementById('map');
    
    if (mapElement) {
        const map = new google.maps.Map(mapElement, {
            zoom: 15,
            center: pesUniversity,
            styles: [
                {
                    "elementType": "geometry",
                    "stylers": [{"color": "#1d2c4d"}]
                },
                {
                    "elementType": "labels.text.fill",
                    "stylers": [{"color": "#2cff05"}]
                },
                {
                    "elementType": "labels.text.stroke",
                    "stylers": [{"color": "#000000"}]
                },
                {
                    "featureType": "road",
                    "elementType": "geometry",
                    "stylers": [{"color": "#38414e"}]
                },
                {
                    "featureType": "road",
                    "elementType": "geometry.stroke",
                    "stylers": [{"color": "#212a37"}]
                },
                {
                    "featureType": "water",
                    "elementType": "geometry",
                    "stylers": [{"color": "#0e1626"}]
                }
            ]
        });
        
        const marker = new google.maps.Marker({
            position: pesUniversity,
            map: map,
            title: 'PES University - Hackathon Venue',
            animation: google.maps.Animation.DROP
        });
        
        const infoWindow = new google.maps.InfoWindow({
            content: '<div style="color: #000; font-family: monospace;"><strong>PES University</strong><br>Hackathon Venue<br>Bangalore, Karnataka</div>'
        });
        
        marker.addListener('click', () => {
            infoWindow.open(map, marker);
        });
    }
}

// ==================== Page Load Animation ====================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ==================== Prevent default cursor on interactive elements ====================
document.querySelectorAll('a, button, input, textarea, select').forEach(element => {
    element.style.cursor = 'none';
});

// ==================== Console Easter Egg ====================
console.log('%c██████╗██╗   ██╗██████╗ ███████╗██████╗  ██████╗██╗      █████╗ ███████╗██╗  ██╗', 'color: #2cff05; font-weight: bold;');
console.log('%c██╔════╝╚██╗ ██╔╝██╔══██╗██╔════╝██╔══██╗██╔════╝██║     ██╔══██╗██╔════╝██║  ██║', 'color: #2cff05; font-weight: bold;');
console.log('%c██║      ╚████╔╝ ██████╔╝█████╗  ██████╔╝██║     ██║     ███████║███████╗███████║', 'color: #2cff05; font-weight: bold;');
console.log('%c██║       ╚██╔╝  ██╔══██╗██╔══╝  ██╔══██╗██║     ██║     ██╔══██║╚════██║██╔══██║', 'color: #2cff05; font-weight: bold;');
console.log('%c╚██████╗   ██║   ██████╔╝███████╗██║  ██║╚██████╗███████╗██║  ██║███████║██║  ██║', 'color: #2cff05; font-weight: bold;');
console.log('%c ╚═════╝   ╚═╝   ╚═════╝ ╚══════╝╚═╝  ╚═╝ ╚═════╝╚══════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝', 'color: #2cff05; font-weight: bold;');
console.log('%cWelcome, hacker! Looking for secrets? 🔍', 'color: #ff0000; font-size: 16px; font-weight: bold;');
console.log('%cType hackathon.secrets() to unlock Easter eggs!', 'color: #2cff05; font-size: 14px;');

window.hackathon = {
    secrets: function() {
        console.log('%c🎯 Achievement Unlocked: Console Explorer!', 'color: #2cff05; font-size: 20px; font-weight: bold;');
        console.log('%cYou found the secret! Use code "CONSOLE2026" for 10% off registration!', 'color: #ff0000; font-size: 16px;');
    }
};


// IDOR / Information Disclosure Simulation
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('id') === '1337') {
    alert("FLAG: {LOC4T10N_CONFID3NTI4L_ACCESS}");
}