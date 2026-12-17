const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
const form = document.getElementById('form');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

// "Enquire" selects the course in the form
document.querySelectorAll('[data-course]').forEach(button => {
  button.addEventListener('click', () => {
    form.elements.topic.value = button.dataset.course;
    document.getElementById('contact').scrollIntoView();
  });
});

// Opens WhatsApp with the enquiry filled in
form.addEventListener('submit', event => {
  event.preventDefault();
  const { name, topic, message } = form.elements;
  const text = `Hi New Look, I'm ${name.value}. I'm interested in ${topic.value}. ${message.value}`;
  window.open(`https://wa.me/919403706334?text=${encodeURIComponent(text)}`, '_blank');
});

// Until a work photo is added, hide the broken image and keep the coloured arch
document.querySelectorAll('figure img').forEach(img => {
  const hide = () => { img.style.display = 'none'; };
  img.addEventListener('error', hide);
  if (img.complete && !img.naturalWidth) hide();
});

document.getElementById('year').textContent = new Date().getFullYear();
