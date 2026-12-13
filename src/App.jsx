import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import InteractiveRegionMap from './InteractiveRegionMap.jsx'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const languages = [
  { code: 'ru', label: 'RU', flag: '🇷🇺', name: 'Русский' },
  { code: 'en', label: 'EN', flag: '🇬🇧', name: 'English' },
  { code: 'pt', label: 'PT', flag: '🇵🇹', name: 'Português' },
]

function withAnimatedWords(content) {
  if (typeof content === 'string') {
    return content.split(/(\s+)/).filter(Boolean).map((part, index) => (
      /^\s+$/.test(part)
        ? part
        : <span className="motion-word-mask" key={`${part}-${index}`}><span className="motion-word">{part}</span></span>
    ))
  }

  if (Array.isArray(content)) return content.map((child, index) => <span className="motion-fragment" key={index}>{withAnimatedWords(child)}</span>)
  if (isValidElement(content)) {
    return cloneElement(content, {}, Children.map(content.props.children, withAnimatedWords))
  }

  return content
}

const copy = {
  ru: {
    language: 'Язык сайта', hero: 'Terra Verde', mission: 'Миссия компании', export: 'ЭКСПОРТ ИЗ ГВИНЕИ-БИСАУ', season: 'СЕЗОН УРОЖАЯ 2026: АКТИВЕН',
    heroTagline: 'Прямой экспорт какао, кешью и пальмового масла из Гвинеи-Бисау.', heroCta: 'Смотреть продукты',
    headline: <><em>TERRA VERDE</em> — ЭТО ВАШ ПРЯМОЙ ДОСТУП К<br className="desktop-break" /> ПРИРОДНЫМ БОГАТСТВАМ ЗАПАДНОЙ АФРИКИ</>,
    missionLine: <><em>НАША МИССИЯ</em> — РАСКРЫТЬ МИРУ ПРИРОДНЫЕ<br className="desktop-break" /> БОГАТСТВА ЗАПАДНОЙ АФРИКИ</>,
    origin: 'О компании и показателях', cashewPhoto: 'Плоды кешью на ветке', stats: [['1+ ГОД', 'опыт работы на агрегатном рынке'], ['1+', 'страны прямого базирования'], ['90%', 'успешных партнерств']],
    region: 'Регион работы', regionTitle: <>КОМПАНИЯ TERRA VERDE БАЗИРУЕТСЯ В ГВИНЕЕ-БИСАУ,<br className="desktop-break" /> ДИНАМИЧНО РАЗВИВАЮЩЕЙСЯ СТРАНЕ И ПОЛНОПРАВНОМ<br className="desktop-break" /> ЧЛЕНЕ ЭКОНОМИЧЕСКОГО СООБЩЕСТВА<br className="desktop-break" /> ЗАПАДНОАФРИКАНСКИХ ГОСУДАРСТВ (ЭКОВАС).</>, map: 'Карта стран Западной Африки', advantagesTitle: 'Преимущества',
    advantages: [
      ['01 / ЛОГИСТИКА', 'FOB & CIF', 'Обеспечиваем отгрузку сырья на условиях FOB из портов Западной Африки. Возможна организация доставки CIF до вашего порта с полным документальным сопровождением и таможенной очисткой.'],
      ['02 / ПРОИСХОЖДЕНИЕ', 'FAIR TRADE', 'Прямая связь с фермерскими хозяйствами. Мы исключаем многоступенчатые цепочки посредников, гарантируя справедливую оплату труда на местах и полный контроль качества на этапе сбора урожая.'],
      ['03 / СТАНДАРТЫ', 'SUSTAINABILITY', 'Природный инкубатор премиального сырья. Внедряем практики устойчивого развития, сохраняя экосистему региона. Вся продукция проходит фитосанитарный аудит и сертификацию SGS.'],
    ],
    productStories: [
      ['Какао-бобы', 'Стручки и бобы какао', 'Высококачественные какао-бобы, выращенные на плодородной почве Западной Африки. Известные своим глубоким ароматом и насыщенным вкусом, наши какао являются надежным выбором для производителей шоколада и пищевой промышленности по всему миру.'],
      ['Кешью', 'Орехи кешью', 'Кешью — один из ключевых продуктов региона. Подбираем объём партии и условия поставки под задачи производителей и торговых партнёров.'],
      ['Пальмовое масло', 'Плоды и пальмовое масло', 'Пальмовое масло для пищевого производства и торговли. Согласуем формат партии, спецификацию и условия отгрузки с каждым партнёром.'],
    ],
    contactTitle: <>НАЧНИТЕ СОТРУДНИЧЕСТВО<br /><em>С TERRA VERDE</em></>, contactText: 'Мы оперативно готовим расчет коммерческого предложения и спецификацию по запрашиваемой партии. Вы получите официальный ответ с индикативами цен в течение 24 часов.',
    form: ['ВАШЕ ИМЯ *', 'НАЗВАНИЕ КОМПАНИИ *', 'РАБОЧИЙ EMAIL *', 'ИНТЕРЕСУЮЩИЙ ПРОДУКТ *'], namePlaceholder: 'Александр Иванов', companyPlaceholder: 'Фабрика / Торговый дом', messageLabel: 'СООБЩЕНИЕ / ПРИМЕРНЫЙ ОБЪЁМ', messagePlaceholder: 'Укажите ориентировочный объём в тоннах или контейнерах, базис (FOB/CIF) и порт назначения...', consent: 'Согласен на обработку персональных данных', submit: 'ОТПРАВИТЬ ЗАПРОС',
    products: ['Какао-бобы (Grade 1 / 2)', 'Кешью', 'Пальмовое масло'], footerDescription: 'Прямой экспорт сельскохозяйственного сырья из Гвинеи-Бисау и региона ЭКОВАС.', navLabel: 'Навигация в подвале', nav: ['НАВИГАЦИЯ', 'Главная', 'Регион', 'Продукция', 'Оставить запрос'], contacts: 'КОНТАКТЫ', copyright: '© 2026 Terra Verde GB. Все права защищены.', rules: 'Экспортный регламент ECOWAS', backTop: 'НАВЕРХ ↑',
  },
  en: {
    language: 'Select language', hero: 'Terra Verde', mission: 'Company mission', export: 'EXPORTS FROM GUINEA-BISSAU', season: '2026 HARVEST SEASON: ACTIVE',
    heroTagline: 'Direct export of cocoa, cashew and palm oil from Guinea-Bissau.', heroCta: 'View products',
    headline: <><em>TERRA VERDE</em> — YOUR DIRECT ACCESS TO<br className="desktop-break" /> THE NATURAL WEALTH OF WEST AFRICA</>,
    missionLine: <><em>OUR MISSION</em> — TO REVEAL THE NATURAL<br className="desktop-break" /> WEALTH OF WEST AFRICA TO THE WORLD</>,
    origin: 'About the company and key figures', cashewPhoto: 'Cashew apples on a tree', stats: [['1+ YEAR', 'of experience in the commodity market'], ['1+', 'country of direct sourcing'], ['90%', 'successful partnerships']],
    region: 'Operating region', regionTitle: <>TERRA VERDE IS BASED IN GUINEA-BISSAU,<br className="desktop-break" /> A DYNAMICALLY DEVELOPING COUNTRY AND A FULL<br className="desktop-break" /> MEMBER OF THE ECONOMIC COMMUNITY OF<br className="desktop-break" /> WEST AFRICAN STATES (ECOWAS).</>, map: 'Map of West African countries', advantagesTitle: 'Our advantages',
    advantages: [
      ['01 / LOGISTICS', 'FOB & CIF', 'We arrange FOB shipments of raw materials from West African ports. CIF delivery to your port is also available, with full documentation and customs clearance.'],
      ['02 / ORIGIN', 'FAIR TRADE', 'We work directly with farms, cutting out multiple layers of intermediaries. This supports fair local compensation and full quality control during harvest.'],
      ['03 / STANDARDS', 'SUSTAINABILITY', 'A natural source of premium raw materials. We use sustainable practices to help preserve the region’s ecosystem. All products undergo phytosanitary audits and SGS certification.'],
    ],
    productStories: [
      ['COCOA BEANS', 'Cocoa pods and beans', 'High-quality cocoa beans grown in the fertile soils of West Africa. Known for their deep aroma and rich flavor, our cocoa is a reliable choice for chocolate makers and food producers around the world.'],
      ['CASHEW NUTS', 'Cashew nuts', 'Cashew is one of the region’s key products. We align order volumes and delivery terms with the needs of producers and trading partners.'],
      ['PALM OIL', 'Palm fruit and oil', 'Palm oil for food production and trade. We agree on the shipment format, specifications, and delivery terms with each partner.'],
    ],
    contactTitle: <>START A PARTNERSHIP<br /><em>WITH TERRA VERDE</em></>, contactText: 'We promptly prepare a commercial quotation and specifications for your requested order. You will receive an official response with indicative pricing within 24 hours.',
    form: ['YOUR NAME *', 'COMPANY NAME *', 'BUSINESS EMAIL *', 'PRODUCT OF INTEREST *'], namePlaceholder: 'Alex Smith', companyPlaceholder: 'Factory / Trading company', messageLabel: 'MESSAGE / ESTIMATED VOLUME', messagePlaceholder: 'Share the approximate volume in tonnes or containers, Incoterms (FOB/CIF), and destination port...', consent: 'I agree to the processing of my personal data', submit: 'SEND AN ENQUIRY',
    products: ['Cocoa beans (Grade 1 / 2)', 'Cashew nuts', 'Palm oil'], footerDescription: 'Direct export of agricultural commodities from Guinea-Bissau and the ECOWAS region.', navLabel: 'Footer navigation', nav: ['NAVIGATION', 'Home', 'Region', 'Products', 'Send an enquiry'], contacts: 'CONTACTS', copyright: '© 2026 Terra Verde GB. All rights reserved.', rules: 'ECOWAS export regulations', backTop: 'BACK TO TOP ↑',
  },
  pt: {
    language: 'Selecionar idioma', hero: 'Terra Verde', mission: 'Missão da empresa', export: 'EXPORTAÇÃO DA GUINÉ-BISSAU', season: 'CAMPANHA 2026: ATIVA',
    heroTagline: 'Exportação direta de cacau, castanha de caju e óleo de palma da Guiné-Bissau.', heroCta: 'Ver produtos',
    headline: <><em>TERRA VERDE</em> — O SEU ACESSO DIRETO À<br className="desktop-break" /> RIQUEZA NATURAL DA ÁFRICA OCIDENTAL</>,
    missionLine: <><em>A NOSSA MISSÃO</em> — REVELAR AO MUNDO A<br className="desktop-break" /> RIQUEZA NATURAL DA ÁFRICA OCIDENTAL</>,
    origin: 'Sobre a empresa e indicadores', cashewPhoto: 'Frutos de caju na árvore', stats: [['1+ ANO', 'de experiência no mercado de matérias-primas'], ['1+', 'país de abastecimento direto'], ['90%', 'de parcerias bem-sucedidas']],
    region: 'Região de atuação', regionTitle: <>A TERRA VERDE ESTÁ SEDIADA NA GUINÉ-BISSAU,<br className="desktop-break" /> UM PAÍS EM PLENO DESENVOLVIMENTO E MEMBRO<br className="desktop-break" /> DE PLENO DIREITO DA COMUNIDADE ECONÓMICA<br className="desktop-break" /> DOS ESTADOS DA ÁFRICA OCIDENTAL (CEDEAO).</>, map: 'Mapa dos países da África Ocidental', advantagesTitle: 'Vantagens',
    advantages: [
      ['01 / LOGÍSTICA', 'FOB & CIF', 'Organizamos o envio de matérias-primas em condições FOB a partir dos portos da África Ocidental. Também é possível entregar em condições CIF no seu porto, com documentação completa e desalfandegamento.'],
      ['02 / ORIGEM', 'COMÉRCIO JUSTO', 'Trabalhamos diretamente com as explorações agrícolas, sem longas cadeias de intermediários. Assim, promovemos uma remuneração justa local e um controlo de qualidade completo durante a colheita.'],
      ['03 / NORMAS', 'SUSTENTABILIDADE', 'Uma origem natural de matérias-primas de qualidade. Aplicamos práticas sustentáveis para preservar o ecossistema da região. Todos os produtos passam por auditoria fitossanitária e certificação SGS.'],
    ],
    productStories: [
      ['CACAU EM GRÃO', 'Vagens e grãos de cacau', 'Grãos de cacau de alta qualidade, cultivados nos solos férteis da África Ocidental. Conhecido pelo aroma profundo e sabor intenso, o nosso cacau é uma escolha fiável para fabricantes de chocolate e produtores alimentares em todo o mundo.'],
      ['CASTANHA DE CAJU', 'Castanhas de caju', 'A castanha de caju é um dos principais produtos da região. Ajustamos o volume da encomenda e as condições de entrega às necessidades de cada parceiro.'],
      ['ÓLEO DE PALMA', 'Frutos e óleo de palma', 'Óleo de palma para a produção alimentar e o comércio. Acordamos com cada parceiro o formato do lote, as especificações e as condições de envio.'],
    ],
    contactTitle: <>INICIE UMA PARCERIA<br /><em>COM A TERRA VERDE</em></>, contactText: 'Preparamos rapidamente uma proposta comercial e as especificações para a quantidade solicitada. Receberá uma resposta oficial com preços indicativos no prazo de 24 horas.',
    form: ['O SEU NOME *', 'NOME DA EMPRESA *', 'EMAIL PROFISSIONAL *', 'PRODUTO DE INTERESSE *'], namePlaceholder: 'Alexandre Silva', companyPlaceholder: 'Fábrica / Empresa comercial', messageLabel: 'MENSAGEM / VOLUME ESTIMADO', messagePlaceholder: 'Indique o volume aproximado em toneladas ou contentores, o Incoterm (FOB/CIF) e o porto de destino...', consent: 'Concordo com o tratamento dos meus dados pessoais', submit: 'ENVIAR PEDIDO',
    products: ['Cacau em grão (Grade 1 / 2)', 'Castanha de caju', 'Óleo de palma'], footerDescription: 'Exportação direta de matérias-primas agrícolas da Guiné-Bissau e da região da CEDEAO.', navLabel: 'Navegação do rodapé', nav: ['NAVEGAÇÃO', 'Início', 'Região', 'Produtos', 'Enviar pedido'], contacts: 'CONTACTOS', copyright: '© 2026 Terra Verde GB. Todos os direitos reservados.', rules: 'Regulamento de exportação da CEDEAO', backTop: 'VOLTAR AO TOPO ↑',
  },
}

function App() {
  const [language, setLanguage] = useState('ru')
  const [languageOpen, setLanguageOpen] = useState(false)
  const languageMenu = useRef(null)
  const t = copy[language]
  const currentLanguage = languages.find((item) => item.code === language)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (languageMenu.current && !languageMenu.current.contains(event.target)) setLanguageOpen(false)
    }
    const closeOnEscape = (event) => { if (event.key === 'Escape') setLanguageOpen(false) }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.5 })
    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.lagSmoothing(0)

    const context = gsap.context(() => {
      const originSection = document.querySelector('.origin')
      const originFrame = originSection?.querySelector('.origin__frame')
      const originPhoto = originSection?.querySelector('.origin__photo')
      if (originSection && originFrame && originPhoto && !window.matchMedia('(max-width: 900px)').matches) {
        const originStory = gsap.timeline({
          scrollTrigger: { trigger: originSection, start: 'top 80%', end: 'bottom bottom', scrub: 0.7 },
        })
        originStory.fromTo(originFrame,
          { width: '70%', height: '64%', borderRadius: '2.2cqw', y: '8svh' },
          { width: '100%', height: '100%', borderRadius: '0cqw', y: '0svh', duration: 1, ease: 'none' },
          0,
        )
        originStory.fromTo(originPhoto, { scale: 1.18 }, { scale: 1, duration: 1, ease: 'none' }, 0)
      }
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element,
          { y: 34, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
          { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.95, ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 86%', once: true } },
        )
      })
      const stage = document.querySelector('.product__stage')
      const slides = gsap.utils.toArray('.product__slide')
      if (stage && slides.length > 1) {
        gsap.set(slides.slice(1), { autoAlpha: 0 })
        const story = gsap.timeline({
          scrollTrigger: { trigger: stage, start: 'top 25%', end: '+=220%', scrub: 0.75 },
        })
        slides.forEach((slide, index) => {
          if (index === 0) return
          const start = index === 1 ? 0.45 : 1.05
          const copy = slide.querySelector('.product__copy')
          const previousCopy = slides[index - 1].querySelector('.product__copy')
          story.to(slides[index - 1], { autoAlpha: 0, duration: 0.22, ease: 'none' }, start)
          story.fromTo(slide, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.22, ease: 'none' }, start)
          story.to(previousCopy, { autoAlpha: 0, duration: 0.1, ease: 'none' }, start)
          story.fromTo(copy, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, ease: 'none' }, start + 0.12)
        })
      }
    })

    return () => {
      context.revert()
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const context = gsap.context(() => {
      gsap.utils.toArray('[data-word-reveal]').forEach((element) => {
        const words = element.querySelectorAll('.motion-word')
        gsap.fromTo(words,
          { color: '#a6a7a4' },
          { color: '#151619', duration: 0.55, stagger: 0.035, ease: 'none',
            scrollTrigger: { trigger: element, start: 'top 88%', end: 'bottom 32%', scrub: 0.7 } },
        )
      })
    }, document.querySelector('.landing'))

    ScrollTrigger.refresh()
    return () => context.revert()
  }, [language])

  return (
    <main className="landing" id="top">
      <section className="hero" aria-label={t.hero}>
        <div className="hero__visual">
          <div className="hero__photo" />
          <div className="hero__shade" />
        </div>
        <div className="hero__brand" role="img" aria-label={t.hero}>
          <img className="hero__tree" src="/images/tree-mark.svg" alt="" />
          <div className="hero__wordmark" aria-hidden="true">
            <img src="/images/wordmark-terra.svg" alt="" />
            <img src="/images/wordmark-verde.svg" alt="" />
          </div>
        </div>
        <div className="hero__language" ref={languageMenu}>
          <button className="hero__language-trigger" type="button" aria-label={t.language} aria-expanded={languageOpen} aria-haspopup="listbox" onClick={() => setLanguageOpen((open) => !open)}>
            <span className="hero__language-flag" aria-hidden="true">{currentLanguage.flag}</span> {currentLanguage.label} <span className={`hero__chevron${languageOpen ? ' is-open' : ''}`} aria-hidden="true" />
          </button>
          {languageOpen && <div className="hero__language-menu" role="listbox" aria-label={t.language}>
            {languages.map((item) => <button className="hero__language-option" type="button" role="option" aria-selected={language === item.code} key={item.code} onClick={() => { setLanguage(item.code); setLanguageOpen(false) }}>
              <span aria-hidden="true">{item.flag}</span><span>{item.name}</span><span className="hero__language-code">{item.label}</span>
            </button>)}
          </div>}
        </div>
      </section>

      <section className="mission" aria-label={t.mission}>
        <div className="mission__labels">
          <span>■ &nbsp;{t.export}</span>
          <span>■ &nbsp;{t.season}</span>
        </div>
        <h1 data-word-reveal>{withAnimatedWords(t.headline)}</h1>
        <p data-word-reveal>{withAnimatedWords(t.missionLine)}</p>
      </section>

      <section className="origin" aria-label={t.origin}>
        <div className="origin__frame">
          <img className="origin__photo" src="/images/cashew.png" alt={t.cashewPhoto} />
          <div className="origin__stats">
            {t.stats.map(([value, label]) => <div className="origin__stat" key={value}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </div>
      </section>

      <section className="region" aria-label={t.region} id="region">
        <h2 data-word-reveal>{withAnimatedWords(t.regionTitle)}</h2>
        <InteractiveRegionMap alt={t.map} language={language} />
      </section>

      <section className="advantages" aria-label={t.advantagesTitle}>
        <div className="advantages__track">
          {t.advantages.map(([number, title, text]) => (
            <article className="advantage" key={number}>
              <div className="advantage__content">
                <span className="advantage__number">{number}</span>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="product" aria-label={t.nav[3]} id="product">
        <div className="product__stage">
          <div className="product__frame">
            {t.productStories.map(([title, alt, description], index) => (
              <article className={`product__slide${index === 0 ? ' is-active' : ''}`} key={title} aria-hidden={index !== 0}>
                <img className="product__photo" src={`/images/${['cocoa.png', 'cashews.png', 'palm-oil.png'][index]}`} alt={alt} loading={index === 0 ? 'eager' : 'lazy'} />
                <div className="product__shade" />
                <div className="product__copy">
                  <h2>{title}</h2>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact__intro" data-reveal>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
        </div>
        <form className="contact__form" onSubmit={(event) => event.preventDefault()}>
          <div className="contact__row">
            <label>{t.form[0]}<input required placeholder={t.namePlaceholder} /></label>
            <label>{t.form[1]}<input required placeholder={t.companyPlaceholder} /></label>
          </div>
          <div className="contact__row">
            <label>{t.form[2]}<input required type="email" placeholder="alex@company.com" /></label>
            <label>{t.form[3]}<select defaultValue="cocoa"><option value="cocoa">{t.products[0]}</option><option value="cashew">{t.products[1]}</option><option value="palm">{t.products[2]}</option></select></label>
          </div>
          <label className="contact__message">{t.messageLabel}<textarea placeholder={t.messagePlaceholder} /></label>
          <label className="contact__consent"><input required type="checkbox" /> <span>{t.consent}</span></label>
          <button type="submit">{t.submit} <span aria-hidden="true">↗</span></button>
        </form>
      </section>

      <footer className="footer">
        <div className="footer__main">
          <div className="footer__brand">
            <img src="/images/Frame%202087326460.svg" alt="Terra Verde" />
            <p>{t.footerDescription}</p>
            <span>ЭКОВАС · WAEMU · BISSAU PORT EXPORT</span>
          </div>
          <nav className="footer__nav" aria-label={t.navLabel}>
            <strong>{t.nav[0]}</strong>
            <a href="#top">{t.nav[1]}</a>
            <a href="#region">{t.nav[2]}</a>
            <a href="#product">{t.nav[3]}</a>
            <a href="#contact">{t.nav[4]}</a>
          </nav>
          <div className="footer__contacts">
            <strong>{t.contacts}</strong>
            <p>Avenida Amílcar Cabral,<br />Bissau, Guinea-Bissau</p>
            <a href="mailto:info@terra-verdegb.com">info@terra-verdegb.com</a>
            <a href="tel:+245956408290">+245 95 640 82 90</a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>{t.copyright}</span>
          <span>{t.rules}</span>
          <a href="#top">{t.backTop}</a>
        </div>
      </footer>
    </main>
  )
}

export default App
