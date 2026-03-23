document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navigation Background Change on Scroll
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            header.style.padding = "10px 0";
            header.style.boxShadow = "0 5px 25px rgba(0,0,0,0.1)";
        } else {
            header.style.padding = "18px 0";
            header.style.boxShadow = "none";
        }
    });

    // 2. Smooth Scrolling logic
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    console.log("Namma Bengaluru Site Loaded Successfully.");
    
    // 3. Tech Grid Animation on Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe tech and lifestyle items
    document.querySelectorAll('.tech-item, .lifestyle-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
});
