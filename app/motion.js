'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// All scroll and pointer animation for the page. Renders nothing.
export default function Motion() {
  const ran = useRef(false);
  useEffect(() => {
    // the setup rewrites text into letter spans, so it must run once even under dev Strict Mode
    if (ran.current) return;
    ran.current = true;
    const root = document.documentElement, $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];

    // videos: hover plays, click toggles sound (tap plays on touch)
    $$('.card').forEach(c => {
      const v = $('video', c);
      v.muted = true; // React does not reliably set the muted attribute
      c.addEventListener('mouseenter', () => v.play().catch(() => {}));
      c.addEventListener('mouseleave', () => { v.pause(); v.muted = true; });
      c.addEventListener('click', () => { if (v.paused) v.play().catch(() => {}); else v.muted = !v.muted; });
    });

    // with reduced motion the page stays static and fully readable
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.remove('js'); return; }
    gsap.registerPlugin(ScrollTrigger);

    const split = el => { const t = el.textContent; el.setAttribute('aria-label', t); el.innerHTML = t.split(' ').map(w => `<span style="display:inline-block;white-space:nowrap">${[...w].map(c => `<span class="ch" aria-hidden="true">${c}</span>`).join('')}</span>`).join(' '); return $$('.ch', el); };
    const pop = { scale: 0, rotate: -40, ease: 'back.out(2)', duration: .6 };
    const draw = (sel, trigger) => gsap.to(sel, { strokeDashoffset: 0, duration: .9, stagger: .15, ease: 'power2.out', scrollTrigger: { trigger, start: 'top 70%' } });

    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = a.getAttribute('href'); if (t.length > 1) { e.preventDefault(); lenis.scrollTo(t); } }));
    lenis.stop();

    // loader, then hero entrance
    gsap.timeline({ defaults: { ease: 'power4.out' }, onComplete: () => lenis.start() })
      .from(split($('#loadName')), { yPercent: 120, rotate: 12, stagger: .05, duration: .7 })
      .to('.loader', { yPercent: -100, duration: .9, ease: 'power4.inOut' }, '+=.25')
      .set('.loader', { display: 'none' })
      .from('.hero .ghost', { y: 120, opacity: 0, duration: 1.2 }, '-=.45')
      .from('.cut', { yPercent: 35, opacity: 0, duration: 1.2 }, '<.1')
      .from('.word', { clipPath: 'inset(-20% 100% -20% 0)', duration: .8, stagger: .25, ease: 'power2.inOut' }, '-=.6')
      .from('.hero .tag', { ...pop, stagger: .1 }, '-=.6')
      .from('.pitch > *', { y: 40, opacity: 0, stagger: .12, duration: .8 }, '-=.7')
      .from('.hero .scallop', { scale: 0, rotate: -180, duration: .9, ease: 'back.out(1.5)' }, '<')
      .from('.nav', { y: -80, opacity: 0, duration: .7 }, '<');

    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

    // hero on scroll: the word sinks behind her, she grows, stickers scatter
    const hs = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.hero .ghost', { yPercent: 45, ease: 'none', scrollTrigger: hs });
    gsap.to('.cut', { scale: 1.12, ease: 'none', scrollTrigger: hs });
    gsap.to('.hero .tag .pill, .word', { opacity: 0, ease: 'none', scrollTrigger: { ...hs, end: '60% top' } });

    // about: polaroid drops in, sticker lands, doodles draw
    gsap.from('.about .pol', { y: -160, rotate: -30, opacity: 0, duration: 1.1, ease: 'bounce.out', scrollTrigger: { trigger: '.about', start: 'top 60%' } });
    gsap.from('.about .tag', { ...pop, delay: .7, scrollTrigger: { trigger: '.about', start: 'top 60%' } });
    gsap.from('.about .copy > *', { y: 40, opacity: 0, stagger: .1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.about', start: 'top 60%' } });
    draw('.about .draw path', '.about');

    // world: photos get tossed onto the board as you scroll
    gsap.from('.world .script, .world h2', { y: 40, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: '.world', start: 'top 70%' } });
    $$('.board .item').forEach((it, i) => {
      gsap.from(it, { y: 420, x: (i - 1.5) * 160, rotate: (i % 2 ? 1 : -1) * 50, opacity: 0, ease: 'power2.out', scrollTrigger: { trigger: '.board', start: 'top 105%', end: 'top 40%', scrub: 1 } });
      gsap.from($('.tag', it), { ...pop, scrollTrigger: { trigger: '.board', start: 'top 40%' }, delay: i * .1 });
    });

    // values: ticks pop one by one
    gsap.fromTo('.values .ghost', { xPercent: 12 }, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '.values', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.values h2', { y: 50, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.values', start: 'top 65%' } });
    draw('.values .draw path', '.values');
    gsap.from('.checks .tick', { ...pop, rotate: -180, stagger: .14, scrollTrigger: { trigger: '.checks', start: 'top 75%' } });
    gsap.from('.checks li', { x: 40, opacity: 0, stagger: .14, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: '.checks', start: 'top 75%' } });

    const mm = gsap.matchMedia();
    mm.add('(min-width:900px)', () => {
      // work: vertical scroll drives the row sideways, cards lean with scroll speed
      const track = $('.track'), dist = () => track.scrollWidth - innerWidth;
      const skew = gsap.quickTo('.card', 'skewX', { duration: .4, ease: 'power3' });
      gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.work', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: s => skew(gsap.utils.clamp(-8, 8, s.getVelocity() / -300)) } });
    });

    mm.add('(max-width:899px)', () => {
      gsap.from('.intro > *', { y: 40, opacity: 0, stagger: .1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.work', start: 'top 70%' } });
      gsap.from('.card', { y: 120, rotate: i => (i % 2 ? 12 : -12), opacity: 0, stagger: .12, duration: .9, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.cards', start: 'top 80%' } });
    });

    // services
    gsap.from('.services .script, .services h2', { opacity: 0, y: 50, stagger: .1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.services', start: 'top 70%' } });
    gsap.from('.svc', { y: 260, rotate: i => (i % 2 ? 1 : -1) * 35, opacity: 0, stagger: .12, duration: 1, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.svcs', start: 'top 85%' } });
    gsap.from('.num', { ...pop, stagger: .12, delay: .5, scrollTrigger: { trigger: '.svcs', start: 'top 85%' } });

    // contact
    gsap.from(split($('#collab')), { yPercent: 120, rotate: 10, stagger: .04, scrollTrigger: { trigger: '.contact', start: 'top 75%', end: 'top 20%', scrub: 1 } });
    gsap.from('.desk > *', { y: 200, rotate: i => [-40, 180, 40][i], opacity: 0, stagger: .12, duration: 1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.desk', start: 'top 85%' } });
    gsap.from('.socials > *', { ...pop, stagger: .1, scrollTrigger: { trigger: '.socials', start: 'top 95%' } });

    // mouse only: hero layers shift at different depths, custom cursor, magnetic button
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
      const layers = $$('.hero [data-depth]').map(el => ({ d: +el.dataset.depth, x: gsap.quickTo(el, 'x', { duration: .8, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: .8, ease: 'power3' }) }));
      $('.hero').addEventListener('mousemove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; layers.forEach(l => { l.x(x * l.d); l.y(y * l.d * .6); }); });

      // custom cursor: a dot that tracks the pointer and a ring that trails it
      root.classList.add('has-cursor');
      const cur = $('.cursor'), ring = $('.ring');
      const cx = gsap.quickTo(cur, 'x', { duration: .1 }), cy = gsap.quickTo(cur, 'y', { duration: .1 });
      const rx = gsap.quickTo(ring, 'x', { duration: .5, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .5, ease: 'power3' });
      addEventListener('mousemove', e => { cx(e.clientX); cy(e.clientY); rx(e.clientX); ry(e.clientY); root.classList.add('cursor-on'); });
      document.addEventListener('mouseleave', () => root.classList.remove('cursor-on'));
      $$('[data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', () => { cur.textContent = el.dataset.cursor; cur.classList.add('big'); ring.classList.add('hide'); });
        el.addEventListener('mouseleave', () => { cur.classList.remove('big'); ring.classList.remove('hide'); });
      });
      $$('a, .svc, .board .pol').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
      });
      const m = $('#magnet'), mx = gsap.quickTo(m, 'x', { duration: .4 }), my = gsap.quickTo(m, 'y', { duration: .4 });
      m.addEventListener('mousemove', e => { const r = m.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .35); my((e.clientY - r.top - r.height / 2) * .35); });
      m.addEventListener('mouseleave', () => { mx(0); my(0); });
    }
  }, []);
  return null;
}
