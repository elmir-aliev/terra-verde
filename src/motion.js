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

function animateAdvantages(section, reduce) {
  const steps = section.querySelectorAll('.advantage')
  const rows = section.querySelectorAll('.advantages__window span')
  if (!reduce) {
    const marker = section.querySelector('.advantages__marker')
    const center = step => step.offsetTop + step.offsetHeight / 2
    // Keep the marker inside the track while the copy scrolls past it.
    gsap.fromTo(marker, {
      y: () => center(steps[0]) - marker.offsetHeight / 2,
    }, {
      y: () => center(steps[steps.length - 1]) - marker.offsetHeight / 2,
      ease: 'none',
      scrollTrigger: {
        trigger: steps[0], start: 'center 76%',
        endTrigger: steps[steps.length - 1], end: 'center 24%',
        scrub: true, invalidateOnRefresh: true,
      },
    })
  }
  // Each boundary rolls both the units digit and its matching category.
  steps.forEach((step, index) => {
    if (!index) return
    gsap.fromTo(rows, { yPercent: -100 * (index - 1) }, {
      yPercent: -100 * index,
      ease: reduce ? 'steps(1)' : 'power2.inOut',
      immediateRender: false,
      scrollTrigger: {
        trigger: step,
        start: reduce ? 'top center' : 'top 62%',
        end: reduce ? '+=1' : 'top 38%',
        scrub: true,
      },
    })
  })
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

function revealPhoto(section, mobile) {
  const frame = section.querySelector('.origin__frame')
  const photo = frame.querySelector('img')
  const entrance = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: 'top bottom',
      end: mobile ? 'center center' : 'top top',
      scrub: true, invalidateOnRefresh: true,
    },
  })
  entrance.fromTo(frame, {
    scale: 0.5,
    borderRadius: () => Math.min(frame.offsetHeight, frame.offsetWidth) * (mobile ? 0.25 : 0.4),
  }, { scale: 1, borderRadius: 0, duration: 1 }, 0)
  // The photograph extends 15% above and below its mask.
  entrance.fromTo(photo, { yPercent: -15 / 1.3 }, { yPercent: 0, duration: 1 }, 0)
  entrance.fromTo(frame.querySelectorAll('.origin__stat'),
    { opacity: 0 }, { opacity: 1, duration: 0.28, stagger: 0.055 }, mobile ? 0.48 : 0.61)

  const ticker = frame.querySelector('[data-percentage]')
  gsap.fromTo(ticker, { textContent: 0 }, {
    textContent: Number(ticker.dataset.percentage),
    snap: { textContent: 1 },
    duration: 3,
    ease: 'sine.inOut',
    scrollTrigger: { trigger: section, start: mobile ? 'center 60%' : 'top 10%', once: true },
  })

  gsap.fromTo(photo, { yPercent: 0 }, {
    yPercent: 15 / 1.3, ease: 'none', immediateRender: false,
    scrollTrigger: {
      trigger: section, start: mobile ? 'center center' : 'top top',
      end: 'bottom top', scrub: true,
    },
  })
}

function productStory(section) {
  const slides = Array.from(section.querySelectorAll('.product__slide'))
  const frame = section.querySelector('.product__frame')
  const first = slides[0]
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: section, start: 'top bottom', end: 'top top', scrub: true },
  })
    .fromTo(frame, { clipPath: 'inset(5% 16% 12% round 28px)' },
      { clipPath: 'inset(0% 0% 0% round 0px)', duration: 1 }, 0)
    .fromTo(first.querySelector('img'), { scale: 1.16 }, { scale: 1, duration: 1 }, 0)
    .fromTo(first.querySelector('.product__copy'), { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: .32 }, .64)

  const story = gsap.timeline({
    defaults: { ease: 'sine.inOut' },
    scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
  })
  // Move the opaque slide over the previous one while its photo travels more slowly.
  slides.slice(1).forEach((slide, i) => {
    const start = i + .4
    const previous = slides[i]
    story.fromTo(previous.querySelector('.product__copy'), { opacity: 1, y: 0 },
      { opacity: 0, y: -48, duration: .14, immediateRender: false }, start - .045)
      .set(slide, { visibility: 'visible' }, start)
      .fromTo(slide, { yPercent: 100 }, { yPercent: 0, duration: .44 }, start)
      .fromTo(slide.querySelector('img'), { yPercent: -76, scale: 1.09 },
        { yPercent: 0, scale: 1, duration: .44 }, start)
      .fromTo(slide.querySelector('.product__copy'), { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: .18 }, start + .26)
  })
  story.set(slides.at(-1), { visibility: 'visible' }, slides.length - .75)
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
    animateAdvantages(root.querySelector('.advantages'), reduce)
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
    revealPhoto(root.querySelector('.origin'), mobile)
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
