/**
 * ALIEN TECHNOLOGIES - Executive Main Interactive Script
 * Provides:
 * - Header Scroll Glass & Border Transition
 * - Smooth Scrolling to Navigation Sections
 * - Active Section Link Tracking (IntersectionObserver)
 * - Scroll Reveal Motion Animations (.reveal-on-scroll)
 * - Mobile Navigation Hamburger Drawer Toggle with Outside Click Auto-Close
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('top-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const mobileToggle = document.getElementById('mobile-toggle');
  const headerNav = document.getElementById('header-nav');
  const yearElement = document.getElementById('year');

  // Set Copyright Current Year
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Header Background Transition on Scroll
  const handleHeaderScroll = () => {
    if (window.scrollY > 30) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Set Active Navigation Link Helper
  const setActiveNavLink = (targetSectionId) => {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute('data-target');
      if (targetId === targetSectionId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  // Close Mobile Menu Function
  const closeMobileMenu = () => {
    if (headerNav?.classList.contains('nav-open')) {
      headerNav.classList.remove('nav-open');
      mobileToggle?.setAttribute('aria-expanded', 'false');
    }
  };

  // Smooth Scroll on Nav Link Click
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        e.preventDefault();
        closeMobileMenu();

        const headerOffset = header ? header.offsetHeight : 70;
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset + 10;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        setActiveNavLink(targetId);
      }
    });
  });

  // Mobile Navigation Hamburger Toggle
  if (mobileToggle && headerNav) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = headerNav.classList.toggle('nav-open');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close Menu when Clicking Outside
    document.addEventListener('click', (e) => {
      if (headerNav.classList.contains('nav-open') && !headerNav.contains(e.target) && !mobileToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Close Menu on Window Resize to Desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 880) {
        closeMobileMenu();
      }
    });
  }

  // Active Navigation Section Observer
  const observerOptions = {
    root: null,
    rootMargin: '-25% 0px -55% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        if (id) {
          setActiveNavLink(id);
        }
      }
    });
  }, observerOptions);

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

  // Scroll Reveal Observer for Cards and Elements
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el, idx) => {
      // Optional slight delay stagger for grid siblings
      if (el.classList.contains('service-card') || el.classList.contains('project-card')) {
        el.style.transitionDelay = `${(idx % 3) * 0.1}s`;
      }
      revealObserver.observe(el);
    });
  }
});
