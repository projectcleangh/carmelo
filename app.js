/**
 * The Lord's Prayer - Interactive Experience
 * For Carmelo
 */

(function() {
  'use strict';

  // Wait for DOM
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    setupIntersectionObserver();
    setupCardInteractions();
    setupRippleEffect();
  }

  /**
   * Intersection Observer for staggered reveal animations
   * Each prayer line animates in as it enters the viewport
   */
  function setupIntersectionObserver() {
    const prayerLines = document.querySelectorAll('.prayer-line');

    // Options for the observer
    const observerOptions = {
      root: null, // viewport
      rootMargin: '0px 0px -50px 0px', // trigger slightly before fully visible
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once animated, no need to observe anymore
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all prayer lines
    prayerLines.forEach(line => {
      observer.observe(line);
    });

    // Fallback: if IntersectionObserver isn't triggering (e.g., all visible on load)
    // Check after a brief delay
    setTimeout(() => {
      prayerLines.forEach(line => {
        const rect = line.getBoundingClientRect();
        if (rect.top < window.innerHeight && !line.classList.contains('visible')) {
          line.classList.add('visible');
        }
      });
    }, 100);
  }

  /**
   * Card tap/click interactions
   * Expands the meaning text on tap
   */
  function setupCardInteractions() {
    const prayerLines = document.querySelectorAll('.prayer-line:not(.amen)');

    prayerLines.forEach(line => {
      // Make focusable for accessibility
      line.setAttribute('tabindex', '0');
      line.setAttribute('role', 'button');
      line.setAttribute('aria-expanded', 'false');

      // Click handler
      line.addEventListener('click', handleCardTap);

      // Keyboard handler
      line.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardTap.call(line, e);
        }
      });
    });
  }

  /**
   * Handle card tap - toggle expanded state
   */
  function handleCardTap(e) {
    const card = this;
    const isExpanded = card.classList.contains('expanded');

    // Close any other expanded cards
    document.querySelectorAll('.prayer-line.expanded').forEach(other => {
      if (other !== card) {
        other.classList.remove('expanded');
        other.setAttribute('aria-expanded', 'false');
      }
    });

    // Toggle this card
    card.classList.toggle('expanded');
    card.setAttribute('aria-expanded', !isExpanded);

    // Scroll into view if expanded (with smooth behavior)
    if (!isExpanded) {
      setTimeout(() => {
        const rect = card.getBoundingClientRect();
        const isPartiallyHidden = rect.bottom > window.innerHeight - 20;

        if (isPartiallyHidden) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }
  }

  /**
   * Ripple effect on tap
   * Creates a visual feedback ripple from the tap point
   */
  function setupRippleEffect() {
    const prayerLines = document.querySelectorAll('.prayer-line');

    prayerLines.forEach(line => {
      line.addEventListener('pointerdown', (e) => {
        // Calculate tap position relative to the card
        const rect = line.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        // Set CSS custom properties for ripple origin
        line.style.setProperty('--tap-x', `${x}%`);
        line.style.setProperty('--tap-y', `${y}%`);

        // Trigger ripple animation
        line.classList.remove('tapped');
        // Force reflow to restart animation
        void line.offsetWidth;
        line.classList.add('tapped');

        // Remove class after animation
        setTimeout(() => {
          line.classList.remove('tapped');
        }, 600);
      });
    });
  }

  /**
   * Optional: Add gentle idle animations to icons
   * Creates subtle movement when cards are not being interacted with
   */
  function setupIdleAnimations() {
    const icons = document.querySelectorAll('.icon');

    icons.forEach((icon, index) => {
      // Add random subtle animation delay for organic feel
      const delay = Math.random() * 2;
      icon.style.animationDelay = `${delay}s`;
    });
  }

  // Initialize idle animations after main animations complete
  setTimeout(setupIdleAnimations, 2000);

})();
