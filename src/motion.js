import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

function animateHero(hero) {
  const visual = hero.querySelector('.hero__visual')
  const photo = hero.querySelector('.hero__photo')
  const brand = hero.querySelector('.hero__brand')

  // Offset only the part already scrolled past, keeping the visible frame covered.
  gsap.timeline({
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  })
    .fromTo(visual, { yPercent: 0 }, { yPercent: 40, duration: 1, ease: 'none' }, 0)
    .fromTo(photo, { scale: 1.28, yPercent: -4 },
      { scale: 1, yPercent: 0, duration: 0.72, ease: 'power1.out' }, 0)
    .to(brand, { opacity: 0, duration: 0.32, ease: 'sine.inOut' }, 0.14)
}

function revealWords(block, mobile) {
  const words = Array.from(block.querySelectorAll('.motion-word'))
  const clamp = gsap.utils.clamp(0, 1)
  let offsets = []
  let travel
  let duration

  // Measure only when layout changes. The wave follows actual line breaks in each language.
  function measure(trigger) {
    const box = block.getBoundingClientRect()
    const height = window.innerHeight
    travel = box.height + height * 0.85
    duration = height * (mobile ? 0.29 : 0.39)
    offsets = words.map(word => {
      const rect = word.getBoundingClientRect()
      const x = (rect.left + rect.width / 2 - box.left) / box.width
      return rect.top - box.top + height * ((mobile ? 0.12 : 0.18) + x * 0.24)
    })
    paint(trigger)
  }

  function paint({ progress }) {
    offsets.forEach((start, index) => {
      const amount = clamp((progress * travel - start) / duration)
      const opacity = 0.15 + 0.85 * amount
      if (Number(words[index].style.opacity) !== opacity) words[index].style.opacity = opacity
    })
  }

  gsap.set(words, { opacity: 0.15 })
  ScrollTrigger.create({
    trigger: block, start: 'top bottom', end: 'clamp(bottom 15%)',
    onRefresh: measure, onUpdate: paint,
  })
}

function revealPhoto(section, mobile, product) {
  const frame = section.querySelector(product ? '.product__frame' : '.origin__frame')
  const photo = frame.querySelector('img')
  const entrance = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: () => mobile && product ? `top bottom-=${frame.offsetTop}` : 'top bottom',
      end: mobile && !product ? 'center center' : 'top top',
      scrub: true, invalidateOnRefresh: true,
    },
  })
  entrance.fromTo(frame, {
    scale: 0.5,
    borderRadius: () => Math.min(frame.offsetHeight, frame.offsetWidth) * (mobile ? 0.25 : 0.4),
  }, { scale: 1, borderRadius: 0, duration: 1 }, 0)
  // The photograph extends 15% above and below its mask.
  entrance.fromTo(photo, { yPercent: -15 / 1.3 }, { yPercent: 0, duration: 1 }, 0)
  entrance.fromTo(frame.querySelectorAll(product ? '.product__slide:first-child .product__copy' : '.origin__stat'),
    { opacity: 0 }, { opacity: 1, duration: 0.28, stagger: product ? 0 : 0.055 }, mobile ? 0.48 : 0.61)

  const lastPhoto = product ? frame.querySelector('.product__slide:last-child img') : photo
  gsap.fromTo(lastPhoto, { yPercent: 0 }, {
    yPercent: 15 / 1.3, ease: 'none', immediateRender: false,
    scrollTrigger: {
      trigger: section, start: product ? 'bottom bottom' : mobile ? 'center center' : 'top top',
      end: 'bottom top', scrub: true,
    },
  })
}

function productStory(section) {
  const slides = Array.from(section.querySelectorAll('.product__slide'))
  const story = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
  })
  // Keep the previous photo opaque underneath the incoming one, including on reverse scroll.
  slides.slice(1).forEach((slide, i) => {
    const start = i + 0.46
    const previous = slides[i]
    story.fromTo(previous.querySelector('.product__copy'), { opacity: 1 },
      { opacity: 0, duration: 0.16, immediateRender: false }, start)
      .fromTo(slide, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.38 }, start)
      .fromTo(slide.querySelector('img'), { scale: 1.08 }, { scale: 1, duration: 0.58, ease: 'power2.out' }, start)
      .fromTo(slide.querySelector('.product__copy'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, start + 0.18)
      .set(previous, { autoAlpha: 0 }, start + 0.38)
  })
  story.set(slides.at(-1), { autoAlpha: 1 }, slides.length - 1)
}

export function setupMotion(root) {
  const media = gsap.matchMedia(root)
  media.add({
    all: 'all',
    mobile: '(max-width: 900px)',
    reduce: '(prefers-reduced-motion: reduce)',
  }, ({ conditions }) => {
    const { mobile, reduce } = conditions
    const product = root.querySelector('.product')
    if (reduce) {
      const slides = product.querySelectorAll('.product__slide')
      const showSlide = ({ progress }) => {
        const index = Math.round(progress * (slides.length - 1))
        slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index))
      }
      ScrollTrigger.create({ trigger: product, start: 'top top', end: 'bottom bottom', onUpdate: showSlide, onRefresh: showSlide })
      return () => showSlide({ progress: 0 })
    }

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.5 })
    const tick = time => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)

    animateHero(root.querySelector('.hero'))
    root.querySelectorAll('[data-word-reveal]').forEach(block => revealWords(block, mobile))
    revealPhoto(root.querySelector('.origin'), mobile, false)
    revealPhoto(product, mobile, true)
    productStory(product)

    root.querySelectorAll('.mission__labels, .contact__intro p, .contact__form, .footer__main').forEach(element => {
      gsap.fromTo(element, { opacity: 0, y: 16 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'clamp(top 92%)', once: true },
      })
    })
    ScrollTrigger.refresh()
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  })
  return () => media.revert()
}
