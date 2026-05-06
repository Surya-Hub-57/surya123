// script.js — smooth scroll, page transitions, dynamic project details support
(function() {
  // handle mobile navbar and additional smoothness
  document.addEventListener('DOMContentLoaded', () => {
    // smooth anchor scroll if any internal hash (optional)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // For project-details.html dynamic content based on URL param 'id'
    if (window.location.pathname.includes('project-details.html')) {
      const params = new URLSearchParams(window.location.search);
      const projectId = params.get('id');
      const detailsContainer = document.querySelector('.project-detail-container');
      if (detailsContainer && projectId) {
        const projectsData = {
          1: { name: 'Nova Finance', description: 'Revolutionary dashboard for investment analytics with realtime data and glassmorphic UI. CraftBrand delivered a complete design system and interactive components.', tech: 'React · D3 · Framer Motion', year: '2024' },
          2: { name: 'Artelier Studio', description: 'Award-winning creative portfolio with immersive gallery and custom CMS. Smooth scroll interactions and neon accents reflect artistic identity.', tech: 'Next.js · GSAP · Sanity', year: '2024' },
          3: { name: 'Orbit AI', description: 'AI-driven SaaS platform that automates customer workflows. Built for enterprise scalability with sleek onboarding and AI chatbot.', tech: 'Vue · Node · TensorFlow.js', year: '2025' }
        };
        const proj = projectsData[projectId];
        if (proj) {
          detailsContainer.innerHTML = `
            <div class="glass-card" style="padding:2.5rem;">
              <h1 style="font-size:2.5rem; margin-bottom:0.5rem;">${proj.name}</h1>
              <p style="margin:1rem 0; font-size:1.2rem;">${proj.description}</p>
              <hr style="border-color:#00d4ff30; margin:1rem 0;">
              <p><strong>Technologies:</strong> ${proj.tech}</p>
              <p><strong>Year:</strong> ${proj.year}</p>
              <div style="margin-top:2rem;"><a href="projects.html" class="btn-outline">← Back to projects</a></div>
            </div>
          `;
        } else {
          detailsContainer.innerHTML = '<div class="glass-card"><p>Project not found.</p><a href="projects.html" class="btn-primary">See projects</a></div>';
        }
      }
    }

    // Additional smooth background: update dynamic gradients via mousemove (very subtle)
    const bg = document.querySelector('.animated-bg');
    if (bg) {
      document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 40;
        const y = (e.clientY / window.innerHeight) * 40;
        bg.style.background = `radial-gradient(circle at ${20 + x*0.5}% ${30 + y*0.3}%, #0a1230, #010318)`;
      });
    }
    
    // re-run intersect on additional dynamic added cards (just safe)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('appear');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-up:not(.appear)').forEach(el => observer.observe(el));
  });
})();