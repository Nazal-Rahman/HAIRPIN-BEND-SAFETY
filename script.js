/**
 * HBSS — Hairpin Bend Smart Signal System
 * Professional Animation Engine & Interactive Logic
 */

// --- GSAP Registration ---
gsap.registerPlugin(ScrollTrigger);

// --- Global State ---
const state = {
    simulation: {
        phase: 0,
        signalStatus: 'green', // 'green', 'amber', 'red'
        lastUpdate: Date.now()
    }
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Safety Fallback: Force remove loading state if something hangs
    setTimeout(() => document.body.classList.remove('loading'), 3000);

    initCursor();
    initScrollAnimations();
    initTerminal();
    initNavigation();
    initContactForm();
    initHotspots();
    
    // Remove loading state
    setTimeout(() => {
        document.body.classList.remove('loading');
        gsap.to('.animate-in', {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "expo.out"
        });
        
        // Hero Diagram Entry
        gsap.from('.hero-bg-image', { opacity: 0, scale: 1.1, duration: 2, ease: "power2.out" });
        gsap.from('.hotspot', { opacity: 0, scale: 0, duration: 1, stagger: 0.2, ease: "back.out(1.7)", delay: 0.5 });
    }, 500);
});

// --- Custom Cursor ---
function initCursor() {
    const cursor = document.getElementById('cursor');
    if (!cursor) return;
    
    window.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.2,
            ease: "power2.out"
        });
    });

    document.querySelectorAll('a, button, .glass-panel, .hotspot').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

function initHotspots() {
    document.querySelectorAll('.hotspot').forEach(hs => {
        hs.addEventListener('click', () => {
            gsap.to(hs, { scale: 1.5, duration: 0.2, yoyo: true, repeat: 1 });
            // Could add a modal or tooltip here
        });
    });
}

// --- GSAP Scroll Animations ---
function initScrollAnimations() {
    // Reveal animations
    const revealElements = document.querySelectorAll('.glass-panel, .section-title, .split-layout > div, .stat-card');
    
    revealElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "expo.out"
        });
    });

    // Stat Count Up
    document.querySelectorAll('.stat-card').forEach(card => {
        const num = card.querySelector('.stat-number');
        const targetStr = card.getAttribute('data-stat');
        const targetVal = parseFloat(targetStr);

        if (!isNaN(targetVal)) {
            ScrollTrigger.create({
                trigger: card,
                start: "top 90%",
                onEnter: () => {
                    let obj = { val: 0 };
                    gsap.to(obj, {
                        val: targetVal,
                        duration: 2,
                        onUpdate: () => {
                            num.innerText = targetStr.includes('.') ? obj.val.toFixed(1) + 's' : Math.floor(obj.val).toLocaleString();
                        }
                    });
                }
            });
        }
    });

    // Architecture Node Pulse
    gsap.to('.node rect', {
        fill: "rgba(255, 140, 0, 0.2)",
        stroke: "var(--signal-amber)",
        duration: 2,
        stagger: 0.5,
        repeat: -1,
        yoyo: true
    });
}

// --- Terminal Emulator ---
function initTerminal() {
    const log = document.getElementById('terminal-log');
    const lines = [
        "> [SYSTEM_INIT] ANALYZING ROAD GEOMETRY... OK",
        "> [ENV_B] RADAR SENSOR CLUTTER RATIO: 0.12",
        "> [ENV_B] DHT11: 28°C / 72% HUMIDITY",
        "> [MASTER] SIDE_A DETECTION DISTANCE: 420cm",
        "> [MASTER] SIDE_B DETECTION DISTANCE: 380cm",
        "> [CTRL_C] SIGNAL_ARRAY: PULSING GREEN",
        "> [GSM] NODE_MCU CONNECTED TO SIM800L",
        "> [GSM] SIGNAL STRENGTH: -64dBm",
        "> [R&D] DATA LOGGING ACTIVE..."
    ];

    let i = 0;
    setInterval(() => {
        const div = document.createElement('div');
        div.className = 'log-line mono';
        div.style.fontSize = "12px";
        div.style.marginBottom = "5px";
        div.innerText = lines[i];
        log.appendChild(div);
        if (log.children.length > 12) log.removeChild(log.children[5]);
        i = (i + 1) % lines.length;
        
        // Auto-scroll
        log.scrollTop = log.scrollHeight;
    }, 2000);
}

// --- Contact Form ---
function initContactForm() {
    const form = document.getElementById('email-form');
    const status = document.getElementById('form-status');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;

        btn.innerText = "ESTABLISHING ENCRYPTED LINK...";
        btn.disabled = true;

        // Simulate Live Sending
        setTimeout(() => {
            btn.innerText = "MESSAGE DISPATCHED SUCCESSFULLY";
            btn.style.background = "var(--signal-green)";
            status.innerText = "> Status: Dispatch confirmed to nazalrahman14@gmail.com";
            status.style.color = "var(--signal-green)";
            
            form.reset();
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.disabled = false;
                btn.style.background = "var(--signal-amber)";
            }, 5000);
        }, 2000);
    });
}

// --- Navigation ---
function initNavigation() {
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('main-nav');
        if (window.scrollY > 100) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });
}
