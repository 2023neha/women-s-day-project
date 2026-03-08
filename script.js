document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Scroll Progress Bar
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        scrollProgress.style.width = scrollPercentage + '%';
    });

    // Particle Background System
    const canvas = document.getElementById('particles-bg');
    const ctx = canvas.getContext('2d');
    
    // Set canvas to full window size
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1; // 1px to 4px
            this.speedX = (Math.random() - 0.5) * 0.5; // Very slow
            this.speedY = (Math.random() - 0.5) * 0.5;
            // Generate a color between primary and secondary gradients
            const isPink = Math.random() > 0.5;
            this.color = isPink ? `rgba(255, 0, 127, ${Math.random() * 0.3})` : `rgba(176, 38, 255, ${Math.random() * 0.3})`;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Bounce off edges
            if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const particleArray = [];
    // Increase density based on screen width
    const numberOfParticles = window.innerWidth < 768 ? 50 : 100;

    for (let i = 0; i < numberOfParticles; i++) {
        particleArray.push(new Particle());
    }

    const animateParticles = () => {
        // Clear canvas but leave a slight trail
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particleArray.length; i++) {
            particleArray[i].update();
            particleArray[i].draw();
        }
        requestAnimationFrame(animateParticles);
    };
    animateParticles();

    // Emergency Alert System
    const navEmergencyBtn = document.getElementById("nav-emergency-btn");
    const mainEmergencyBtn = document.getElementById("main-emergency-btn");
    const sosModal = document.getElementById("sos-modal");
    const cancelSosBtn = document.getElementById("cancel-sos");
    const countdownSpan = document.getElementById("countdown");
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toast-message");
    const progressBar = document.querySelector(".progress");

    let countdownInterval;

    const triggerSOS = () => {
        sosModal.classList.remove("hidden");
        progressBar.style.width = "100%";
        
        let timeLeft = 10;
        countdownSpan.innerText = timeLeft;
        
        // Restart transition to ensure it animates from 0 to 100
        setTimeout(() => {
            progressBar.style.width = "0%";
        }, 50);

        countdownInterval = setInterval(() => {
            timeLeft--;
            if (timeLeft > 0) {
                countdownSpan.innerText = timeLeft;
            } else {
                clearInterval(countdownInterval);
                finishSOS();
            }
        }, 1000);
    };

    const finishSOS = () => {
        sosModal.classList.add("hidden");
        showToast("🚨 Emergency Alert Sent to Trusted Contacts!");
    };

    const cancelSOS = () => {
        clearInterval(countdownInterval);
        sosModal.classList.add("hidden");
        showToast("SOS Alert Cancelled.");
    };

    if(navEmergencyBtn) navEmergencyBtn.addEventListener("click", triggerSOS);
    if(mainEmergencyBtn) mainEmergencyBtn.addEventListener("click", triggerSOS);
    if(cancelSosBtn) cancelSosBtn.addEventListener("click", cancelSOS);

    // Toast Notification logic
    const showToast = (message) => {
        toastMessage.innerText = message;
        toast.classList.remove("hidden");
        
        setTimeout(() => {
            toast.classList.add("hidden");
        }, 4000);
    };

    // Live Location Sharing Logic
    const shareLocationBtn = document.getElementById("share-location-btn");
    
    if (shareLocationBtn) {
        shareLocationBtn.addEventListener("click", () => {
            if ("geolocation" in navigator) {
                showToast("Fetching location...");
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const lat = position.coords.latitude;
                        const lng = position.coords.longitude;
                        const mapUrl = `https://www.google.com/maps?q=${lat},${lng}`;
                        
                        // Create a WhatsApp share link
                        const message = encodeURIComponent(`🚨 EMERGENCY! I need help. This is my current location: ${mapUrl}`);
                        const whatsappUrl = `https://wa.me/?text=${message}`;
                        
                        window.open(whatsappUrl, '_blank');
                        showToast("Location sharing link opened!");
                    },
                    (error) => {
                        showToast("Error: Enable location permissions.");
                    }
                );
            } else {
                showToast("Geolocation is not supported by your browser.");
            }
        });
    }

    // Fake Phone Call Logic
    const navFakeCallBtn = document.getElementById("nav-fake-call-btn");
    const mainFakeCallBtn = document.getElementById("main-fake-call-btn");
    const fakeCallModal = document.getElementById("fake-call-modal");
    
    const incomingScreen = document.querySelector(".fake-call-screen:not(#active-call-screen)");
    const activeScreen = document.getElementById("active-call-screen");
    
    const acceptCallBtn = document.getElementById("accept-call");
    const declineCallBtn = document.getElementById("decline-call");
    const endActiveCallBtn = document.getElementById("end-active-call");
    const callTimerElement = document.getElementById("call-timer");
    
    let callInterval;
    let callTimerInterval;

    const startFakeCall = () => {
        showToast("Fake call will ring in 3 seconds...");
        setTimeout(() => {
            fakeCallModal.classList.remove("hidden");
            incomingScreen.classList.remove("hidden");
            activeScreen.classList.add("hidden");
            // Vibrate pattern if supported
            if("vibrate" in navigator) {
                navigator.vibrate([1000, 500, 1000, 500, 1000]);
            }
        }, 3000);
    };

    const acceptCall = () => {
        if("vibrate" in navigator) navigator.vibrate(0); // Stop vibrating
        
        incomingScreen.classList.add("hidden");
        activeScreen.classList.remove("hidden");
        
        let seconds = 0;
        callTimerElement.innerText = "00:00";
        
        callTimerInterval = setInterval(() => {
            seconds++;
            const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
            const secs = String(seconds % 60).padStart(2, '0');
            callTimerElement.innerText = `${mins}:${secs}`;
        }, 1000);
    };

    const endCall = () => {
        if("vibrate" in navigator) navigator.vibrate(0);
        clearInterval(callTimerInterval);
        fakeCallModal.classList.add("hidden");
    };

    if (navFakeCallBtn) navFakeCallBtn.addEventListener("click", startFakeCall);
    if (mainFakeCallBtn) mainFakeCallBtn.addEventListener("click", startFakeCall);
    
    if (acceptCallBtn) acceptCallBtn.addEventListener("click", acceptCall);
    if (declineCallBtn) declineCallBtn.addEventListener("click", endCall);
    if (endActiveCallBtn) endActiveCallBtn.addEventListener("click", endCall);

    // Form Submission Logic
    const reportForm = document.getElementById("report-form");
    const formSuccessOverlay = document.getElementById("form-success");
    const closeSuccessBtn = document.getElementById("close-success");

    if (reportForm) {
        reportForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Simulate API call and saving
            setTimeout(() => {
                formSuccessOverlay.classList.remove("hidden");
                reportForm.reset();
            }, 500);
        });
    }

    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener("click", () => {
            formSuccessOverlay.classList.add("hidden");
        });
    }
    
    // Add subtle reveal animations on scroll
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.glass-card').forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "all 0.6s ease-out";
        observer.observe(card);
    });
});
