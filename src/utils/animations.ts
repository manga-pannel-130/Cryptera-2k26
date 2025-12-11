export const useIntersectionObserver = (options = {}) => {
  const defaultOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
    ...options,
  };

  return defaultOptions;
};

export const setupAnimationObserver = () => {
  if (typeof window === 'undefined') return;

  try {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).style.opacity = '1';
          (entry.target as HTMLElement).style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe all event cards and sections
    const elements = document.querySelectorAll('.event-card, .section-title');
    elements.forEach((el) => {
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = 'translateY(20px)';
      (el as HTMLElement).style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });

    return observer;
  } catch (error) {
    console.error('Animation observer setup failed:', error);
    return null;
  }
};

export const smoothScroll = () => {
  if (typeof window === 'undefined') return;

  const handleSmoothScroll = (e: Event) => {
    const target = e.target as HTMLAnchorElement;
    if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      const href = target.getAttribute('href');
      if (href) {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }
    }
  };

  // Use event delegation to avoid duplicate listeners
  document.removeEventListener('click', handleSmoothScroll);
  document.addEventListener('click', handleSmoothScroll);
};

export const handleNavbarScroll = () => {
  if (typeof window === 'undefined') return;

  try {
    const scrollHandler = () => {
      const navbar = document.querySelector('.navbar');
      if (navbar) {
        if (window.scrollY > 100) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }
    };
    
    // Remove any existing listener first to prevent duplicates
    window.removeEventListener('scroll', scrollHandler);
    window.addEventListener('scroll', scrollHandler);
  } catch (error) {
    console.error('Navbar scroll setup failed:', error);
  }
};
