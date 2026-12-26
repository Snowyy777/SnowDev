'use strict';

const projects = [
  {
    id: 'SnowMenu',
    brand: 'Burger House',
    segment: 'Hamburgueria',
    description: 'Explore o cardápio, personalize seu lanche e confira a prévia do pedido por WhatsApp.',
    features: ['Cardápio', 'Pesquisa', 'Carrinho'],
  },
  {
    id: 'SnowBarber',
    brand: 'Royal Barber',
    segment: 'Barbearia',
    description: 'Veja os cortes, compare preços e duração e escolha com quem quer agendar.',
    features: ['Galeria', 'Profissionais', 'Agenda'],
  },
  {
    id: 'SnowShop',
    brand: 'Urban Wear',
    segment: 'Loja de roupas',
    description: 'Filtre a coleção, compare cores e tamanhos e salve suas peças favoritas.',
    features: ['Filtros', 'Favoritos', 'Sacola'],
  },
  {
    id: 'SnowFlora',
    brand: 'Flora Jardim',
    segment: 'Floricultura',
    description: 'Escolha um buquê para a ocasião, escreva um cartão e defina a data da entrega.',
    features: ['Buquês', 'Cartão', 'Encomendas'],
  },
  {
    id: 'SnowPet',
    brand: 'Happy Paws',
    segment: 'Pet shop',
    description: 'Encontre produtos para cães e gatos e simule um banho ou uma tosa para o seu pet.',
    features: ['Catálogo', 'Carrinho', 'Agenda'],
  },
];

const $ = (selector) => document.querySelector(selector);
const cards = $('#cards');
const preview = $('dialog');
const modes = [...preview.querySelectorAll('.modes button')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let selected;

function demoUrl(id) {
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (local && id !== 'SnowMenu') return '../' + id + '/';
  return 'https://snowyy777.github.io/' + id + '/';
}

function setScreen(mobile) {
  const image = preview.querySelector('img');
  image.src = 'assets/' + selected.id + (mobile ? '-mobile' : '') + '.webp';
  image.alt = selected.brand + (mobile ? ' no celular' : ' no computador');
  modes.forEach((button, i) => button.setAttribute('aria-pressed', i === Number(mobile)));
}

function showPreview(project) {
  selected = project;
  $('#preview-title').textContent = project.brand + ' · ' + project.id;
  preview.querySelector('a').href = demoUrl(project.id);
  setScreen(matchMedia('(max-width:600px)').matches);
  preview.showModal();
}
preview.querySelector('.round').addEventListener('click', () => preview.close());
modes.forEach((button, i) => button.addEventListener('click', () => setScreen(i === 1)));

function projectCard(project) {
  const fragment = $('#project').content.cloneNode(true);
  const find = (selector) => fragment.querySelector(selector);
  find('.capture').setAttribute('aria-label', 'Ampliar prévia de ' + project.brand);
  find('.capture').addEventListener('click', () => showPreview(project));
  find('img').src = 'assets/' + project.id + '.webp';
  find('img').alt = 'Página inicial de ' + project.brand;
  find('.meta span').textContent = project.segment + '  /  ' + project.id;
  find('h3').textContent = project.brand;
  find('p').textContent = project.description;
  for (const feature of project.features) {
    const item = document.createElement('li');
    item.textContent = feature;
    find('ul').append(item);
  }
  find('a').href = demoUrl(project.id);
  find('a').setAttribute('aria-label', 'Abrir demonstração de ' + project.brand + ' em nova aba');
  return fragment;
}
cards.append(...projects.map(projectCard));

function move(direction) {
  const max = cards.scrollWidth - cards.clientWidth;
  const step = cards.children[1].offsetLeft - cards.children[0].offsetLeft;
  const end = direction > 0 && cards.scrollLeft >= max - 2;
  const start = direction < 0 && cards.scrollLeft < 2;
  cards.scrollTo({
    left: end ? 0 : start ? max : cards.scrollLeft + step * direction,
    behavior: reducedMotion.matches ? 'instant' : 'smooth',
  });
}
$('#prev').addEventListener('click', () => move(-1));
$('#forward').addEventListener('click', () => move(1));

const toggle = $('.toggle');
const menu = $('nav');
function toggleMenu(open) {
  toggle.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
}
toggle.addEventListener('click', () => {
  const opening = !menu.classList.contains('open');
  toggleMenu(opening);
  if (opening) menu.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', (event) => {
  if (!toggle.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    toggleMenu(false);
    toggle.focus();
  }
});
matchMedia('(min-width:930px)').addEventListener('change', () => toggleMenu(false));
const sections = [...menu.querySelectorAll('a')];
function markSection() {
  const current = sections.filter((link) => $(link.hash).getBoundingClientRect().top <= 125).pop();
  for (const link of sections) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', markSection, { passive: true });
markSection();

$('#email').addEventListener('click', async () => {
  const email = $('#email span');
  try {
    await navigator.clipboard.writeText(email.textContent);
    $('#feedback').textContent = 'E-mail copiado.';
  } catch {
    window.getSelection().selectAllChildren(email);
    $('#feedback').textContent = 'Endereço selecionado. Use a opção Copiar.';
  }
});
