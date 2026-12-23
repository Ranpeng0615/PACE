const $ = selector => document.querySelector(selector);
const film = $('#film');
const cover = $('.cover');
const viewer = $('#viewer');
const content = $('.content');

function playFilm() {
  cover.hidden = true;
  film.play().catch(() => film.focus());
}
cover.onclick = playFilm;
$('.watch').onclick = () => {
  $('#overview').scrollIntoView({ block: 'center' });
  playFilm();
};
film.addEventListener('play', () => cover.hidden = true);
film.addEventListener('ended', () => cover.hidden = false);

const players = [...document.querySelectorAll('video')];
for (const player of players) {
  player.addEventListener('play', () => {
    for (const other of players) if (other !== player) other.pause();
  });
}
const zoom = $('.zoom');
zoom.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  const image = new Image();
  image.src = zoom.href;
  image.alt = zoom.querySelector('img').alt;
  image.onclick = () => image.classList.toggle('full');
  $('.modal-head span').textContent = 'PACE architecture';
  content.replaceChildren(image);
  viewer.showModal();
  viewer.scrollTo(0, 0);
});
$('.modal-head button').onclick = () => viewer.close();
viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
viewer.onclose = () => content.replaceChildren();

$('#copy').onclick = async e => {
  const button = e.currentTarget;
  const code = $('code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = document.execCommand('copy') ? 'Copied' : 'Text selected';
  }
  setTimeout(() => button.textContent = 'Copy BibTeX', 2200);
};
