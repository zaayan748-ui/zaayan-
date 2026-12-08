// Add your TikTok profile URL below when you are ready to share it.
// Example: tiktokUrl: "https://www.tiktok.com/@yourusername"
const siteConfig = {
  tiktokUrl: ""
};

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
    });
  });
}

const tiktokLink = document.getElementById('tiktok-link');
const profileNote = document.getElementById('profile-note');
if (tiktokLink && profileNote && siteConfig.tiktokUrl.trim()) {
  try {
    const url = new URL(siteConfig.tiktokUrl);
    if (url.protocol === 'https:' && (url.hostname === 'www.tiktok.com' || url.hostname === 'tiktok.com')) {
      tiktokLink.href = url.href;
      tiktokLink.textContent = 'Visit my TikTok profile ↗';
      profileNote.textContent = 'Come say hello on TikTok!';
    }
  } catch (error) {
    console.warn('The TikTok profile URL is not valid. Add a full TikTok URL in script.js.', error);
  }
}

document.getElementById('current-year').textContent = new Date().getFullYear();
