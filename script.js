
const menu = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');

menu.addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

let filter = 'all';

const cards = [
  ...document.querySelectorAll('#listings article')
];

const search = document.getElementById('search');

function filterCards() {
  let term = search.value.toLowerCase().trim();
  let shown = 0;

  cards.forEach(c => {
    let ok =
      (filter === 'all' || c.dataset.platform === filter) &&
      (c.dataset.name + ' ' + c.dataset.platform)
        .toLowerCase()
        .includes(term);

    c.hidden = !ok;

    if (ok) shown++;
  });

  let empty = document.getElementById('empty');

  if (!shown && !empty) {
    empty = document.createElement('p');
    empty.id = 'empty';
    empty.className = 'notice';
    empty.textContent = 'No demo categories match that search.';

    document.getElementById('listings').after(empty);

  } else if (shown && empty) {
    empty.remove();
  }
}

document.querySelectorAll('#filters button').forEach(b => {
  b.addEventListener('click', () => {

    document.querySelectorAll('#filters button').forEach(x => {
      x.classList.remove('active');
    });

    b.classList.add('active');

    filter = b.dataset.filter;

    filterCards();
  });
});

search.addEventListener('input', filterCards);


// SHOWCASE SLIDESHOW

const slides = [
  [
    'DJIGSGIGS MOTION / 01',
    'Turn your<br>presence into<br><i>possibility.</i>',
    'linear-gradient(135deg,#48327b,#17152b 65%,#10101b)'
  ],
  [
    'DJIGSGIGS MOTION / 02',
    'Build a brand<br>that <i>moves</i><br>with you.',
    'linear-gradient(135deg,#304c3c,#17251f 65%,#101713)'
  ],
  [
    'DJIGSGIGS MOTION / 03',
    'Unlock a new<br>kind of <i>digital</i><br>value.',
    'linear-gradient(135deg,#73412d,#2a1c24 65%,#15101b)'
  ]
];

let n = 0;

function render() {
  document.getElementById('slideTag').textContent =
    slides[n][0];

  document.getElementById('slideTitle').innerHTML =
    slides[n][1];

  document.getElementById('visual').style.background =
    slides[n][2];

  document.getElementById('slideCount').textContent =
    '0' + (n + 1) + ' / 03';
}

document.getElementById('prev').onclick = () => {
  n = (n + 2) % 3;
  render();
};

document.getElementById('next').onclick = () => {
  n = (n + 1) % 3;
  render();
};

setInterval(() => {
  n = (n + 1) % 3;
  render();
}, 6500);


// GIFT CARD REQUEST PREVIEW

document.getElementById('giftForm').addEventListener('submit', e => {
  e.preventDefault();

  let brand = document.getElementById('brand').value;

  let currency = document.getElementById('currency').value;

  let value = Number(
    document.getElementById('value').value
  );

  document.getElementById('giftResult').textContent =
    `Request preview: ${brand} · ${currency} ${value.toLocaleString()}. A live quote requires verified rates and a secure backend. No card code was collected.`;
});


// EARLY ACCESS FORM

document.getElementById('joinForm').addEventListener('submit', e => {
  e.preventDefault();

  document.getElementById('joinResult').textContent =
    'Thanks! This demo does not store or send your email. Connect an email-list service to activate early access.';
});
