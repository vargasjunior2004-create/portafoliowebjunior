import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const hasFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

function splitHeadline(el: HTMLElement): SplitText {
  return new SplitText(el, {
    type: 'words',
    wordsClass: 'split-word',
  })
}

function initHeroIntro(): void {
  const title = document.querySelector<HTMLElement>('#hero-title')
  const panel = document.querySelector<HTMLElement>('.hero-copy-panel')

  if (panel) gsap.set(panel, { autoAlpha: 1 })

  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.08 })

  timeline
    .from('.site-header .wordmark', { autoAlpha: 0, y: -14, duration: 0.7 })
    .from('.site-header .nav-link', { autoAlpha: 0, y: -10, duration: 0.6, stagger: 0.06 }, '<0.1')
    .from('.hero-video-card', { autoAlpha: 0, scale: 0.97, duration: 1.15, clearProps: 'scale' }, 0.15)
    .from(
      '.hero-copy-panel > :not(#hero-title)',
      { autoAlpha: 0, y: 22, duration: 0.85, stagger: 0.09 },
      0.3,
    )

  if (title) {
    const headline = splitHeadline(title)
    timeline.from(
      headline.words,
      { yPercent: 55, autoAlpha: 0, duration: 0.95, ease: 'power4.out', stagger: 0.045 },
      0.34,
    )
  }
}

function initScrollReveals(): void {
  const elements = gsap.utils
    .toArray<HTMLElement>('[data-reveal]')
    .filter((el) => !el.closest('.hero-grid'))

  if (!elements.length) return

  gsap.set(elements, { autoAlpha: 0, y: 34 })

  elements.forEach((el) => {
    gsap.to(el, {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
  })
}

function initSectionHeadlines(): void {
  const contactTitle = document.querySelector<HTMLElement>('#contacto h2')
  if (!contactTitle) return

  const headline = splitHeadline(contactTitle)
  gsap.from(headline.words, {
    yPercent: 55,
    autoAlpha: 0,
    duration: 0.9,
    ease: 'power4.out',
    stagger: 0.045,
    scrollTrigger: { trigger: contactTitle, start: 'top 90%', once: true },
  })
}

function initCardTilt(): void {
  if (!hasFinePointer()) return

  gsap.utils.toArray<HTMLElement>('.bento-card').forEach((card) => {
    const rotateX = gsap.quickTo(card, 'rotationX', { duration: 0.45, ease: 'power2.out' })
    const rotateY = gsap.quickTo(card, 'rotationY', { duration: 0.45, ease: 'power2.out' })

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      rotateX(y * -4)
      rotateY(x * 4)
    })

    card.addEventListener('pointerenter', () => {
      gsap.to(card, { z: 14, duration: 0.4, ease: 'power2.out' })
    })

    card.addEventListener('pointerleave', () => {
      rotateX(0)
      rotateY(0)
      gsap.to(card, { z: 0, duration: 0.5, ease: 'power2.out' })
    })
  })
}

function initMagneticWhatsApp(): void {
  if (!hasFinePointer()) return

  gsap.utils.toArray<HTMLElement>('.whatsapp-button').forEach((button) => {
    const moveX = gsap.quickTo(button, 'x', { duration: 0.4, ease: 'power2.out' })
    const moveY = gsap.quickTo(button, 'y', { duration: 0.4, ease: 'power2.out' })

    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect()
      moveX((event.clientX - (rect.left + rect.width / 2)) * 0.14)
      moveY((event.clientY - (rect.top + rect.height / 2)) * 0.2)
    })

    button.addEventListener('pointerleave', () => {
      moveX(0)
      moveY(0)
    })
  })
}

function initAmbientMotion(): void {
  gsap.to('.hero-video', {
    yPercent: 7,
    scale: 1.06,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero-grid',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  })

  gsap.to('.about-orb span', {
    y: -10,
    duration: 3.2,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
  })

  gsap.to('.live-dot, .availability-dot', {
    scale: 1.18,
    boxShadow: '0 0 22px rgba(167, 120, 255, .95)',
    duration: 1.4,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
    stagger: 0.2,
  })
}

export function initSiteAnimations(): void {
  if (typeof window === 'undefined' || prefersReducedMotion()) return

  document.documentElement.classList.add('js')

  initHeroIntro()
  initScrollReveals()
  initSectionHeadlines()
  initCardTilt()
  initMagneticWhatsApp()
  initAmbientMotion()

  document.fonts.ready.then(() => ScrollTrigger.refresh())
}
