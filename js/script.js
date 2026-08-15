// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle) {
    toggle.addEventListener('click', () => menu.classList.toggle('active'));
  }

  // Dropdown open on mobile tap
  document.querySelectorAll('.nav-menu > li.has-dropdown > a').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 992) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-item .faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const parent = q.parentElement;
      parent.classList.toggle('active');
    });
  });

  // Form submit
  document.querySelectorAll('form.contact-form-el').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Your request has been received. Our team will contact you shortly at 949-359-3284.');
      form.reset();
    });
  });
});
