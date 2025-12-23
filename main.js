// Hamburger toggle
const hamburger = document.querySelector('.control--hamburger');
if (hamburger) {
  hamburger.addEventListener('click', function() {
    const icon = this.querySelector('.hamburger');
    const menu = document.querySelector('.mobile-menu');
    
    icon.classList.toggle('is-active');
    menu.classList.toggle('is-open');
    
    // Accessibility
    const isExpanded = icon.classList.contains('is-active');
    this.setAttribute('aria-expanded', isExpanded);
  });
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
  const menu = document.querySelector('.mobile-menu');
  const hamburger = document.querySelector('.control--hamburger');
  
  if (menu.classList.contains('is-open') && 
      !menu.contains(event.target) && 
      !hamburger.contains(event.target)) {
    menu.classList.remove('is-open');
    hamburger.querySelector('.hamburger').classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});


// Add to your existing JavaScript
window.addEventListener('resize', function() {
  const mobileMenu = document.querySelector('.mobile-menu');
  const hamburger = document.querySelector('.control--hamburger');
  const icon = document.querySelector('.hamburger');
  
  // If screen is desktop width (>768px) AND menu is open
  if (window.innerWidth > 768 && mobileMenu.classList.contains('is-open')) {
    // Close the mobile menu
    mobileMenu.classList.remove('is-open');
    
    // Reset hamburger icon
    if (icon) icon.classList.remove('is-active');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
  }
});