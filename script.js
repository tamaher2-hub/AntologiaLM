document.addEventListener('DOMContentLoaded', () => {
    
    // Accordion Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            
            // Close other items
            const allItems = item.parentElement.querySelectorAll('.accordion-item');
            allItems.forEach(i => {
                if (i !== item) i.classList.remove('active');
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // Smooth Scroll Reveal Animation
    const sections = document.querySelectorAll('.section');
    const observerOptions = {
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease-out';
        revealObserver.observe(section);
    });

    // Mobile Navigation Toggle (Simple placeholder)
    const burger = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');
    
    if(burger) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            // Check if CSS would handle visibility
        });
    }

    // Scroll-Spy for Navbar highlighting
    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        document.querySelectorAll(".nav-links a").forEach((li) => {
            li.style.color = "white";
            if (li.getAttribute("href").includes(current)) {
                li.style.color = "#DF931B";
            }
        });
    });
});