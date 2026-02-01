/**
 * The Lord's Prayer - Quiz Mode
 * For Carmelo
 */

(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    setupIntersectionObserver();
    setupQuizInteractions();
    setupResetButton();
  }

  /**
   * Intersection Observer for staggered reveal animations
   */
  function setupIntersectionObserver() {
    const quizCards = document.querySelectorAll('.quiz-card');

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    quizCards.forEach(card => {
      observer.observe(card);
    });

    // Fallback for cards already in view
    setTimeout(() => {
      quizCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && !card.classList.contains('visible')) {
          card.classList.add('visible');
        }
      });
    }, 100);
  }

  /**
   * Setup quiz card interactions
   */
  function setupQuizInteractions() {
    const quizCards = document.querySelectorAll('.quiz-card');

    quizCards.forEach(card => {
      const input = card.querySelector('.answer-input');
      const revealBtn = card.querySelector('.reveal-btn');
      const answer = card.querySelector('.quiz-answer');

      // Handle Enter key in input
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          revealAnswer(card, input, answer);
        }
      });

      // Handle reveal button click
      revealBtn.addEventListener('click', () => {
        revealAnswer(card, input, answer);
      });

      // Prevent card click from triggering when interacting with input
      input.addEventListener('click', (e) => {
        e.stopPropagation();
      });

      revealBtn.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    });
  }

  /**
   * Reveal the answer for a quiz card
   */
  function revealAnswer(card, input, answer) {
    if (card.classList.contains('revealed')) {
      return;
    }

    // Mark as revealed
    card.classList.add('revealed');

    // Show the answer
    answer.classList.add('show');

    // Disable input and button
    input.disabled = true;
    const revealBtn = card.querySelector('.reveal-btn');
    revealBtn.disabled = true;
    revealBtn.textContent = 'Revealed';

    // Add visual feedback based on whether they typed something
    if (input.value.trim().length > 0) {
      card.classList.add('attempted');
    }

    // Scroll into view if needed
    setTimeout(() => {
      const rect = card.getBoundingClientRect();
      const isPartiallyHidden = rect.bottom > window.innerHeight - 20;

      if (isPartiallyHidden) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 300);

    // Update progress
    updateProgress();
  }

  /**
   * Update quiz progress
   */
  function updateProgress() {
    const total = document.querySelectorAll('.quiz-card').length;
    const revealed = document.querySelectorAll('.quiz-card.revealed').length;
    const scoreText = document.querySelector('.score-text');

    if (revealed === total) {
      scoreText.textContent = 'Well done! You\'ve completed the quiz!';
      scoreText.classList.add('complete');
    } else {
      scoreText.textContent = `${revealed} of ${total} revealed - Keep going!`;
    }
  }

  /**
   * Setup reset button
   */
  function setupResetButton() {
    const resetBtn = document.querySelector('.reset-btn');

    resetBtn.addEventListener('click', () => {
      const quizCards = document.querySelectorAll('.quiz-card');

      quizCards.forEach(card => {
        const input = card.querySelector('.answer-input');
        const revealBtn = card.querySelector('.reveal-btn');
        const answer = card.querySelector('.quiz-answer');

        // Reset card state
        card.classList.remove('revealed', 'attempted');
        answer.classList.remove('show');

        // Reset input
        input.value = '';
        input.disabled = false;

        // Reset button
        revealBtn.disabled = false;
        revealBtn.textContent = 'Reveal';
      });

      // Reset score text
      const scoreText = document.querySelector('.score-text');
      scoreText.textContent = 'Keep practicing to know the prayer by heart!';
      scoreText.classList.remove('complete');

      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

})();
