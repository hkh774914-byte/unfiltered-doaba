/* ==========================================================================
   VIDEO REEL & INSTAGRAM REDIRECT (modal.js)
   Redirects story and reel card clicks to the Instagram reel on @unfiltered.doaba
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const DEFAULT_INSTAGRAM_URL = 'https://www.instagram.com/unfiltered.doaba/';
  const modal = document.getElementById('videoReelModal');
  const modalCloseBtn = document.querySelector('.modal-close-btn');
  const modalTitle = document.getElementById('modalReelTitle');
  const modalDesc = document.getElementById('modalReelDesc');
  const videoPlayer = document.getElementById('modalVideoPlayer');

  // Trigger elements for reels and stories
  const reelTriggers = document.querySelectorAll(
    '[data-reel-trigger], .story-editorial-card, .work-card, .insta-card'
  );

  const openReel = (trigger) => {
    const reelUrl = trigger.getAttribute('data-reel-url') ||
                    trigger.getAttribute('data-instagram-url') ||
                    DEFAULT_INSTAGRAM_URL;

    // Optional modal override if explicitly requested
    const forceModal = trigger.getAttribute('data-open-modal') === 'true';

    if (forceModal) {
      const title = trigger.getAttribute('data-reel-title');
      const desc = trigger.getAttribute('data-reel-desc');
      openModal(title, desc);
    } else {
      // Redirect directly to Instagram Reel / Account in new tab
      window.open(reelUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const openModal = (title, desc) => {
    if (!modal) return;
    if (modalTitle) modalTitle.textContent = title || 'Unfiltered Doaba Reel';
    if (modalDesc) modalDesc.textContent = desc || 'Real Stories from the heart of Doaba.';
    
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    // Play video if present
    if (videoPlayer) {
      videoPlayer.currentTime = 0;
      videoPlayer.play().catch(() => {});
    }
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    
    if (videoPlayer) {
      videoPlayer.pause();
    }
  };

  reelTriggers.forEach(trigger => {
    // Accessibility: make sure keyboard users can activate cards
    if (!trigger.getAttribute('role') && trigger.tagName !== 'BUTTON' && trigger.tagName !== 'A') {
      trigger.setAttribute('role', 'button');
      trigger.setAttribute('tabindex', '0');
    }

    trigger.addEventListener('click', (e) => {
      // If user clicked an internal navigation anchor link inside, let it navigate normally
      const link = e.target.closest('a');
      if (link && link !== trigger && !link.hasAttribute('data-reel-trigger') && link.getAttribute('href') && !link.getAttribute('href').startsWith('#') && !link.getAttribute('href').includes('instagram.com')) {
        return;
      }
      e.preventDefault();
      openReel(trigger);
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openReel(trigger);
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
      closeModal();
    }
  });
});
