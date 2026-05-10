const topbar = document.getElementById('topbar');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const year = document.getElementById('year');
const contactForm = document.getElementById('contactForm');
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('modalClose');
const backToTop = document.getElementById('backToTop');
const workVideo = document.getElementById('workVideo');
const workSource = document.getElementById('workSource');
const workPrev = document.getElementById('workPrev');
const workNext = document.getElementById('workNext');
const workPlay = document.getElementById('workPlay');
const workTitle = document.getElementById('workTitle');
const workDescription = document.getElementById('workDescription');
const workCounter = document.getElementById('workCounter');
const workDots = document.getElementById('workDots');
const CONTACT_EMAIL = 'Carloso.aal@gmail.com';

year.textContent = new Date().getFullYear();

function updateHeaderState() {
  const scrolled = window.scrollY > 20;
  topbar.classList.toggle('scrolled', scrolled);
  backToTop.classList.toggle('visible', window.scrollY > 520);
}

window.addEventListener('scroll', updateHeaderState);
updateHeaderState();

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const workVideos = [
  {
    title: 'Bastidores da preparação',
    description: 'Um registro real da rotina de trabalho e do cuidado envolvido no processo aeronáutico.',
    src: 'assets/video/bastidores-01-preparacao.mp4',
    poster: 'assets/video/bastidores-01-poster.jpg'
  },
  {
    title: 'Rotina dentro do hangar',
    description: 'Ambiente de aviação, aeronave em manutenção e o profissional atuando próximo ao processo.',
    src: 'assets/video/bastidores-02-hangar.mp4',
    poster: 'assets/video/bastidores-02-poster.jpg'
  },
  {
    title: 'Aeronave em destaque',
    description: 'Mais um momento real dos bastidores, valorizando a presença de Antônio Carlos e da proposta Karlus Air.',
    src: 'assets/video/bastidores-03-aeronave.mp4',
    poster: 'assets/video/bastidores-03-poster.jpg'
  }
];

let currentVideo = 0;
let videoSequenceStarted = false;

function updateVideoDots(progress = 0) {
  if (!workDots) return;

  workDots.querySelectorAll('.video-dot').forEach((dot, index) => {
    dot.classList.toggle('active', index === currentVideo);
    dot.setAttribute('aria-pressed', String(index === currentVideo));
    dot.style.setProperty('--progress', index === currentVideo ? `${progress}%` : '0%');
  });
}

function renderWorkVideo(index, shouldPlay = false) {
  if (!workVideo || !workSource) return;

  currentVideo = (index + workVideos.length) % workVideos.length;
  const selectedVideo = workVideos[currentVideo];

  workSource.src = selectedVideo.src;
  workVideo.poster = selectedVideo.poster;
  workVideo.load();

  workTitle.textContent = selectedVideo.title;
  workDescription.textContent = selectedVideo.description;
  workCounter.textContent = `Vídeo ${currentVideo + 1} de ${workVideos.length}`;
  updateVideoDots(0);

  if (shouldPlay) {
    videoSequenceStarted = true;
    workVideo.play().catch(() => {
      workPlay.textContent = 'Reproduzir sequência';
    });
  }
}

function createVideoDots() {
  if (!workDots) return;

  workDots.innerHTML = '';
  workVideos.forEach((video, index) => {
    const dot = document.createElement('button');
    dot.className = 'video-dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Abrir ${video.title}`);
    dot.innerHTML = '<span></span>';
    dot.addEventListener('click', () => renderWorkVideo(index, true));
    workDots.appendChild(dot);
  });

  updateVideoDots(0);
}

if (workVideo && workSource) {
  createVideoDots();

  workPrev.addEventListener('click', () => renderWorkVideo(currentVideo - 1, true));
  workNext.addEventListener('click', () => renderWorkVideo(currentVideo + 1, true));

  workPlay.addEventListener('click', () => {
    if (workVideo.paused) {
      videoSequenceStarted = true;
      workVideo.play();
    } else {
      workVideo.pause();
    }
  });

  workVideo.addEventListener('play', () => {
    workPlay.textContent = 'Pausar vídeo';
  });

  workVideo.addEventListener('pause', () => {
    if (!workVideo.ended) {
      workPlay.textContent = 'Reproduzir sequência';
    }
  });

  workVideo.addEventListener('timeupdate', () => {
    const duration = workVideo.duration || 0;
    const progress = duration ? Math.min((workVideo.currentTime / duration) * 100, 100) : 0;
    updateVideoDots(progress);
  });

  workVideo.addEventListener('ended', () => {
    const nextVideo = (currentVideo + 1) % workVideos.length;
    renderWorkVideo(nextVideo, videoSequenceStarted);
  });
}

const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealElements.forEach((element) => observer.observe(element));

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    const fullImage = item.getAttribute('data-full');
    const imageAlt = item.querySelector('img').getAttribute('alt');
    modalImage.src = fullImage;
    modalImage.alt = imageAlt;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  modalImage.src = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  if (!nome || !mensagem) {
    alert('Preencha seu nome e sua mensagem antes de enviar.');
    return;
  }

  const subject = encodeURIComponent('Contato pelo site - Karlus Air');
  const body = encodeURIComponent(`Olá, Antônio Carlos!\n\nMeu nome é ${nome}.\n\n${mensagem}\n\nAguardo retorno.\nObrigado(a)!`);

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
