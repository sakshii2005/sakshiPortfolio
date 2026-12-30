import './fancy.css';

export default function fancy() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // soft reveal on scroll
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      seen.unobserve(e.target);
      setTimeout(() => e.target.classList.remove('reveal'), i * 120);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.proj, .job, .sticky, .trio > div, .paper, #notes li, .pc')
    .forEach((el) => { el.classList.add('reveal'); seen.observe(el); });

  // big scroll-driven type, inspired by smooth-scroll showcase sites
  const hero = document.querySelector('#home section');
  const about = document.querySelector('#about');
  const work = document.querySelector('#work');

  const marquee = document.createElement('div');
  marquee.className = 'marquee';
  marquee.setAttribute('aria-hidden', 'true');
  marquee.innerHTML = `<p>${'Curious by nature ✦ Engineer by choice ✦ '.repeat(4)}</p>`;
  about.before(marquee);

  const statement = document.createElement('div');
  statement.className = 'statement';
  statement.innerHTML = '<p>' + 'I like building software that makes information easier to find and use.'
    .split(' ').map((w) => `<span>${w}</span>`).join(' ') + '</p>';
  work.before(statement);
  const words = [...statement.querySelectorAll('span')];

  for (let el = hero.nextElementSibling; el; el = el.nextElementSibling) el.classList.add('over');

  const update = () => {
    const vh = innerHeight;
    const pinned = hero.offsetHeight <= vh;
    hero.classList.toggle('pinned', pinned);
    const p = pinned ? Math.min(scrollY / vh, 1) : 0;
    hero.firstElementChild.style.transform = `translateY(${p * -60}px) scale(${1 - p * 0.12})`;
    hero.firstElementChild.style.opacity = 1 - p * 0.8;
    hero.lastElementChild.style.transform = `translateY(${p * -160}px)`;

    marquee.firstElementChild.style.transform = `translateX(${(marquee.getBoundingClientRect().top - vh) * 0.6}px)`;

    const top = statement.getBoundingClientRect().top;
    const lit = ((vh * 0.85 - top) / (vh * 0.6)) * words.length;
    words.forEach((w, i) => { w.style.opacity = i < lit ? 1 : 0.15; });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();

  if (!matchMedia('(pointer: fine)').matches) return;

  // 3D tilt on project covers
  document.querySelectorAll('.cover').forEach((c) => {
    c.onpointermove = (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    };
    c.onpointerleave = () => { c.style.transform = ''; };
  });
}
