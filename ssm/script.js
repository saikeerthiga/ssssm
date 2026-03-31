document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    // Sticky Navbar shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger Menu Toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.innerHTML = navLinks.classList.contains('active') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // Smooth Scroll & close mobile menu on click
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const targetId = item.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Close menu
                    navLinks.classList.remove('active');
                    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
                    
                    // Smooth scroll with offset for navbar
                    const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    // WhatsApp Form Submission
    const waForm = document.getElementById('whatsappForm');
    if (waForm) {
        waForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('waName').value.trim();
            const phone = document.getElementById('waPhone').value.trim();
            const message = document.getElementById('waMessage').value.trim();
            
            if (name && message) {
                const waNumber = "917708026407"; // SSM Leather Goods Number
                const phoneText = phone ? `\nPhone: ${phone}` : '';
                // Encode the text precisely for WhatsApp URL
                const text = encodeURIComponent(`Hi, I am ${name}.${phoneText}\n${message}`);
                const waUrl = `https://wa.me/${waNumber}?text=${text}`;
                
                window.open(waUrl, '_blank');
                waForm.reset();
            }
        });
    }
});
