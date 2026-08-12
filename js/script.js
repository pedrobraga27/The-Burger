const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.main-nav');
const yearElement = document.getElementById('current-year');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox img');
const galleryButtons = document.querySelectorAll('[data-gallery]');
const contactForm = document.getElementById('contact-form');
const formResponse = document.getElementById('form-response');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('open');
  });
}

if (lightbox && lightboxImage) {
  galleryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const src = button.dataset.gallery;
      const alt = button.dataset.alt || 'Imagem ampliada';
      lightboxImage.src = src;
      lightboxImage.alt = alt;
      lightbox.classList.add('open');
    });
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target.closest('.lightbox-close')) {
      lightbox.classList.remove('open');
      lightboxImage.src = '';
    }
  });
}

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const nome = formData.get('nome').trim();
    const email = formData.get('email').trim();
    const telefone = formData.get('telefone').trim();
    const assunto = formData.get('assunto').trim();
    const preferencia = formData.get('preferencia');
    const avaliacao = formData.get('avaliacao');
    const mensagem = formData.get('mensagem').trim();

    if (!nome || !email || !telefone || !assunto || !preferencia || !avaliacao || !mensagem) {
      formResponse.textContent = 'Por favor, preencha todos os campos obrigatórios antes de enviar.';
      formResponse.className = 'form-response error';
      return;
    }

    formResponse.textContent = 'Obrigado! Sua mensagem foi recebida com sucesso. Entraremos em contato em breve.';
    formResponse.className = 'form-response success';
    contactForm.reset();
  });
}

const internalLinks = document.querySelectorAll('a[href^="#"]');
internalLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
});
