<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { productPrices } from './data/product-prices'
import brandLogo from '../assets/brand_logo.JPG?url'
import heroImage from '../assets/product/full_set_with_paper.jpg'
import trayImage from '../assets/product/trays.jpg'
import paperImage from '../assets/product/paper.jpg'
import inspirationBacon from '../assets/inspiration/bacon_closeup.jpg'
import inspirationBeef from '../assets/inspiration/beef_patties_with_onion.jpg'
import inspirationChickenWhole from '../assets/inspiration/chicken.jpg'
import inspirationChickenTwo from '../assets/inspiration/chicken_2.jpg'
import inspirationChickenThighs from '../assets/inspiration/chicken_thighs.jpg'
import inspirationChickenCloseup from '../assets/inspiration/chicken_thighs_closeup.jpg'
import inspirationVegetables from '../assets/inspiration/fries_carrots_and_red_onion.jpg'
import inspirationMarinatedPork from '../assets/inspiration/marinated_pork.jpg'
import inspirationRoast from '../assets/inspiration/pork_roast.jpg'
import inspirationPorkSlices from '../assets/inspiration/pork_slices.jpg'
import stepOne from '../assets/product/usage/carousel_1.jpg'
import stepTwo from '../assets/product/usage/carousel_2.jpg'
import stepThree from '../assets/product/usage/carousel_3.jpg'
import stepFour from '../assets/product/usage/carousel_4.jpg'
import stepFive from '../assets/product/usage/carousel_5.jpg'
import stepSix from '../assets/product/usage/carousel_6.jpg'
import stepSeven from '../assets/product/usage/carousel_7.jpg'
import stepEight from '../assets/product/usage/carousel_8.jpg'
import stepNine from '../assets/product/usage/carousel_9.jpg'
import demonstrationVideo from '../assets/product/usage/product_demonstration.mp4?url'

const systemImage = heroImage
const locale = ref<'da' | 'en'>('da')

const copy = computed(() => {
  if (locale.value === 'en') {
    return {
      nav: {
        how: 'How it works',
        system: 'The system',
        sizes: 'Find your size',
        contact: 'Contact',
      },
      language: 'Dansk',
      eyebrow: 'A better way to roast',
      title: 'Crispy roast.<br>Less cleanup.',
      intro:
        'Meet RenRist: a simple oven-roasting system that lets hot air do its thing, while excess fat runs off.',
      primaryCta: 'Find your oven size',
      secondaryCta: 'See how it works',
      proof: ['No roasting pan', 'Easy to clean', 'Crispier results'],
      howEyebrow: 'A little easier, every time',
      howTitle: 'Set it up. Roast. Enjoy.',
      howIntro: 'Three simple pieces make a smarter setup for the oven you already have.',
      stepLabel: 'Step',
      carouselLabel: 'RenRist setup instructions',
      inspirationCarouselLabel: 'RenRist food inspiration',
      slideLabel: 'Slide',
      previousSlide: 'Previous photos',
      nextSlide: 'Next photos',
      systemEyebrow: 'Meet your new oven favourite',
      systemTitle: 'Everything has its place.',
      systemIntro:
        'The complete system brings together a custom oven grid, two detachable trays and perforated baking sheets.',
      fullSetPriceDetail: 'Oven grid and two detachable trays',
      paperPriceDetail: 'Price per pack',
      features: [
        'No roasting pan needed',
        'Detachable trays make cleanup easy',
        'Excess fat drains away from the meat',
        'Use less water and skip soapy roasting-pan cleanup',
        'A deliciously crisp result, the simple way',
      ],
      parts: ['The complete set', 'Two easy-lift trays', 'Perforated sheets'],
      sizesEyebrow: 'Made to fit your oven',
      sizesTitle: 'Find your RenRist size.',
      sizesIntro: 'Measure the width of your oven rack and match it to the dimensions below.',
      sizeLabel: 'Model',
      fits: 'Fits oven racks',
      compatible: 'Popular compatible brands',
      sizeCta: 'Not sure which fits? Measure your rack before choosing.',
      inspirationEyebrow: 'Good things are roasting',
      inspirationTitle: 'A little inspiration for dinner.',
      inspirationText: 'Roast, crisp and share something delicious.',
      contactEyebrow: 'Questions or ready to order?',
      contactTitle: 'Let’s get your RenRist ready.',
      contactIntro: 'Choose what you need and we’ll open a pre-filled email for you.',
      refillTitle: 'More baking paper',
      refillIntro: 'Order perforated baking paper for your RenRist system.',
      systemOrderTitle: 'A complete system',
      systemOrderIntro: 'Choose Model 1, 2 or 3 and how many packs of paper to include.',
      modelSelectorLabel: 'Choose a model',
      paperPacksLabel: 'Number of paper packs',
      orderPaper: 'Order baking paper',
      orderSystem: 'Order system',
      imageAlt: [
        'Crispy bacon',
        'Beef patties with onion',
        'Roast chicken',
        'Oven-roasted chicken',
        'Roasted chicken thighs',
        'Close-up of roasted chicken thighs',
        'Roasted vegetables and potatoes',
        'Marinated pork',
        'Pork roast',
        'Sliced roast pork',
      ],
      footerLine: 'Roast, crisp, enjoy.',
      footerNote: 'A smarter way to roast at home.',
      shop: 'Explore the system',
    }
  }

  return {
    nav: {
      how: 'Sådan virker det',
      system: 'Systemet',
      sizes: 'Find din størrelse',
      contact: 'Bestil',
    },
    language: 'English',
    eyebrow: 'En bedre måde at stege på',
    title: 'Sprød steg.<br>Mindre rengøring.',
    intro:
      'Mød RenRist: et enkelt stegesystem til ovnen, hvor varmen gør arbejdet, og overskydende fedt løber fra.',
    primaryCta: 'Find din ovnstørrelse',
    secondaryCta: 'Se hvordan det virker',
    proof: ['Ingen bradepande', 'Nem rengøring', 'Ekstra sprødt resultat'],
    howEyebrow: 'Lidt nemmere – hver gang',
    howTitle: 'Læg i. Steg. Nyd.',
    howIntro: 'Tre enkle dele giver en smartere løsning til den ovn, du allerede har.',
    stepLabel: 'Trin',
    carouselLabel: 'Billeder af RenRist-opsætningen',
    inspirationCarouselLabel: 'Madlavningsinspiration fra RenRist',
    slideLabel: 'Visning',
    previousSlide: 'Forrige billeder',
    nextSlide: 'Næste billeder',
    systemEyebrow: 'Din nye ovnfavorit',
    systemTitle: 'Alt har sin plads.',
    systemIntro:
      'Det komplette system samler en specialrist, to aftagelige bakker og perforerede bageark.',
    fullSetPriceDetail: 'Ovnrist og to aftagelige bakker',
    paperPriceDetail: 'Pris pr. pakke',
    features: [
      'Stegning uden bradepande',
      'Aftagelige bakker gør rengøringen nem',
      'Overskydende fedt ledes væk fra kødet',
      'Brug mindre vand og slip for sæberester fra bradepanden',
      'Et lækkert, sprødt resultat på den enkle måde',
    ],
    parts: ['Det komplette sæt', 'To aftagelige bakker', 'Perforerede bageark'],
    sizesEyebrow: 'Passer til din ovn',
    sizesTitle: 'Find din RenRist-størrelse.',
    sizesIntro: 'Mål bredden på din ovnrist, og find målene herunder.',
    sizeLabel: 'Model',
    fits: 'Passer til ovnrist',
    compatible: 'Eksempler på mærker',
    sizeCta: 'I tvivl om størrelsen? Mål ovnristen, før du vælger.',
    inspirationEyebrow: 'Der er noget godt i ovnen',
    inspirationTitle: 'Inspiration til aftensmaden.',
    inspirationText: 'Steg, gør sprød og del noget lækkert.',
    contactEyebrow: 'Spørgsmål eller klar til at bestille?',
    contactTitle: 'Få din RenRist på vej.',
    contactIntro: 'Vælg det, du mangler, så kan du bestille via e-mail.',
    refillTitle: 'Flere bageark',
    refillIntro: 'Bestil perforerede bageark til dit RenRist-system.',
    systemOrderTitle: 'Et komplet stegesystem',
    systemOrderIntro: 'Vælg Model 1, 2 eller 3, og angiv antal pakker bageark.',
    modelSelectorLabel: 'Vælg model',
    paperPacksLabel: 'Antal pakker bageark',
    orderPaper: 'Bestil bageark',
    orderSystem: 'Bestil stegesystem',
    imageAlt: [
      'Sprød bacon',
      'Oksekødsbøffer med løg',
      'Ovnstegt kylling',
      'Kylling fra ovnen',
      'Ovnstegte kyllingelår',
      'Tæt på ovnstegte kyllingelår',
      'Ovnstegte grøntsager og kartofler',
      'Marineret svinekød',
      'Flæskesteg',
      'Skiver af flæskesteg',
    ],
    footerLine: 'Steg, super, sprødt.',
    footerNote: 'En smartere måde at stege på derhjemme.',
    shop: 'Se stegesystemet',
  }
})

const sizes = [
  {
    number: '01',
    dimensions: '465 × 360 mm',
    range: '468–460 × 360–380 mm',
    brands:
      'Blomberg · Electrolux · Samsung · Silverline · Husqvarna · Zanussi · Siemens · Gram (ny model) · Bosch · AEG · Witt · Voss · Sharp · Beko · De Dietrich',
    brandsEn:
      'Blomberg · Electrolux · Samsung · Silverline · Husqvarna · Zanussi · Siemens · Gram (new model) · Bosch · AEG · Witt · Voss · Sharp · Beko · De Dietrich',
  },
  {
    number: '02',
    dimensions: '454 × 360 mm',
    range: '460–446 × 360–380 mm',
    brands: 'Siemens combiovn · Scandomestic · Bauknecht · Gorenje · Asko · Miele · Point',
    brandsEn: 'Siemens combi oven · Scandomestic · Bauknecht · Gorenje · Asko · Miele · Point',
  },
  {
    number: '03',
    dimensions: '428 × 360 mm',
    range: '435–425 × 360–380 mm',
    brands: 'Gram · Point · Øvrige modeller',
    brandsEn: 'Gram · Point · Other models',
  },
]

const selectedModelNumber = ref('01')
const stepsImages = [
  stepOne,
  stepTwo,
  stepThree,
  stepFour,
  stepFive,
  stepSix,
  stepSeven,
  stepEight,
  stepNine,
]
const inspirationImages = [
  inspirationBacon,
  inspirationBeef,
  inspirationChickenWhole,
  inspirationChickenTwo,
  inspirationChickenThighs,
  inspirationChickenCloseup,
  inspirationVegetables,
  inspirationMarinatedPork,
  inspirationRoast,
  inspirationPorkSlices,
]
const stepPage = ref(0)
const stepPageCount = computed(() => stepsImages.length)
const visibleSteps = computed(() => [
  { image: stepsImages[stepPage.value], number: stepPage.value + 1 },
])
const inspirationPage = ref(0)
const inspirationPageCount = computed(() => Math.ceil(inspirationImages.length / 3))
const inspirationSlides = computed(() =>
  Array.from({ length: inspirationPageCount.value }, (_, page) =>
    Array.from({ length: 3 }, (_, index) => {
      const number = (page * 3 + index) % inspirationImages.length
      return { image: inspirationImages[number], number }
    }),
  ),
)

const nextStepPage = () => {
  stepPage.value = (stepPage.value + 1) % stepPageCount.value
}

const previousStepPage = () => {
  stepPage.value = (stepPage.value - 1 + stepPageCount.value) % stepPageCount.value
}

const nextInspirationPage = () => {
  inspirationPage.value = (inspirationPage.value + 1) % inspirationPageCount.value
}

const previousInspirationPage = () => {
  inspirationPage.value =
    (inspirationPage.value - 1 + inspirationPageCount.value) % inspirationPageCount.value
}

const refillPackCount = ref(1)
const systemPaperPackCount = ref(1)
const orderEmail = 'esl@renrist.dk'

const sendOrderEmail = (orderType: 'refill' | 'system') => {
  const isEnglish = locale.value === 'en'
  const quantity = orderType === 'refill' ? refillPackCount.value : systemPaperPackCount.value
  const modelNumber = Number(selectedModelNumber.value)
  const subject =
    orderType === 'refill'
      ? isEnglish
        ? 'Order of more baking paper'
        : 'Bestilling af flere bageark'
      : isEnglish
        ? `Order of a RenRist Model ${modelNumber} system`
        : `Bestilling af et RenRist Model ${modelNumber}-system`
  const orderLines =
    orderType === 'refill'
      ? isEnglish
        ? `${quantity} pack(s) of perforated baking paper`
        : `${quantity} pakke(r) perforerede bageark`
      : isEnglish
        ? `1 RenRist Model ${modelNumber} system\n${quantity} pack(s) of perforated baking paper`
        : `1 RenRist Model ${modelNumber}-system\n${quantity} pakke(r) perforerede bageark`
  const greeting = isEnglish ? 'Hello RenRist,' : 'Hej RenRist,'
  const closing = isEnglish ? 'Kind regards,' : 'Venlig hilsen,'
  const body = `${greeting}\n\n${isEnglish ? 'I would like to order:' : 'Jeg vil gerne bestille:'}\n${orderLines}\n\n${closing}\n`

  window.location.href = `mailto:${orderEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

let stepCarouselTimer: number | undefined
let inspirationCarouselTimer: number | undefined

onMounted(() => {
  stepCarouselTimer = window.setInterval(nextStepPage, 6000)
  inspirationCarouselTimer = window.setInterval(nextInspirationPage, 6000)
})

onUnmounted(() => {
  if (stepCarouselTimer !== undefined) {
    window.clearInterval(stepCarouselTimer)
  }
  if (inspirationCarouselTimer !== undefined) {
    window.clearInterval(inspirationCarouselTimer)
  }
})

watch(
  locale,
  (language) => {
    document.documentElement.lang = language
    document.title =
      language === 'da' ? 'RenRist — Steg, super, sprødt' : 'RenRist — Roast, crisp, enjoy'
  },
  { immediate: true },
)
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <a class="wordmark" href="#" :aria-label="locale === 'da' ? 'RenRist hjem' : 'RenRist home'">
        <img class="brand-logo" :src="brandLogo" alt="" />
      </a>
      <nav class="main-nav" :aria-label="locale === 'da' ? 'Hovedmenu' : 'Main navigation'">
        <a href="#how-it-works">{{ copy.nav.how }}</a>
        <a href="#the-system">{{ copy.nav.system }}</a>
        <a href="#sizes">{{ copy.nav.sizes }}</a>
        <a href="#contact">{{ copy.nav.contact }}</a>
      </nav>
      <button
        class="language-toggle"
        type="button"
        :aria-label="locale === 'da' ? 'Switch language to English' : 'Skift sprog til dansk'"
        @click="locale = locale === 'da' ? 'en' : 'da'"
      >
        <span class="language-dot" aria-hidden="true"></span>
        {{ copy.language }}
      </button>
    </header>

    <main>
      <section class="hero section-wrap">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span>{{ copy.eyebrow }}</p>
          <h1 v-html="copy.title"></h1>
          <p class="hero-intro">{{ copy.intro }}</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#sizes">
              {{ copy.primaryCta }} <span aria-hidden="true">↗</span>
            </a>
            <a class="text-link" href="#how-it-works">{{ copy.secondaryCta }} <span>↓</span></a>
          </div>
        </div>

        <div class="hero-visual">
          <video
            class="hero-video"
            :poster="heroImage"
            autoplay
            muted
            loop
            controls
            playsinline
            preload="auto"
            :aria-label="
              locale === 'da' ? 'Video om RenRist stegesystem' : 'RenRist roasting system video'
            "
          >
            <source :src="demonstrationVideo" type="video/mp4" />
          </video>
        </div>

        <div
          class="hero-proof"
          :aria-label="locale === 'da' ? 'Fordele ved RenRist' : 'RenRist benefits'"
        >
          <span v-for="(item, index) in copy.proof" :key="item">
            <i aria-hidden="true">{{ ['01', '02', '03'][index] }}</i
            >{{ item }}
          </span>
        </div>
      </section>

      <section id="how-it-works" class="how-section section-wrap">
        <div class="section-heading">
          <p class="eyebrow"><span class="eyebrow-line"></span>{{ copy.howEyebrow }}</p>
          <h2>{{ copy.howTitle }}</h2>
          <p>{{ copy.howIntro }}</p>
        </div>
        <div
          class="instruction-carousel"
          role="region"
          aria-roledescription="carousel"
          :aria-label="copy.carouselLabel"
        >
          <div class="instruction-track" aria-live="off">
            <figure v-for="step in visibleSteps" :key="step.number" class="instruction-card">
              <div class="instruction-image-wrap">
                <img :src="step.image" :alt="`${copy.stepLabel} ${step.number}`" loading="lazy" />
                <span class="step-number">0{{ step.number }}</span>
              </div>
              <figcaption>{{ copy.stepLabel }} 0{{ step.number }}</figcaption>
            </figure>
          </div>
          <div class="carousel-controls">
            <div class="carousel-pages" :aria-label="`${stepPage + 1} / ${stepPageCount}`">
              <button
                v-for="page in stepPageCount"
                :key="page"
                class="carousel-dot"
                :class="{ 'is-active': stepPage === page - 1 }"
                type="button"
                :aria-label="`${copy.stepLabel} ${page}`"
                :aria-pressed="stepPage === page - 1"
                @click="stepPage = page - 1"
              ></button>
            </div>
            <span class="carousel-counter">{{ stepPage + 1 }} / {{ stepPageCount }}</span>
            <button
              class="carousel-arrow"
              type="button"
              :aria-label="copy.previousSlide"
              @click="previousStepPage"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              class="carousel-arrow"
              type="button"
              :aria-label="copy.nextSlide"
              @click="nextStepPage"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <section id="the-system" class="system-section">
        <div class="system-inner section-wrap">
          <div class="system-image">
            <img :src="systemImage" :alt="copy.parts[0]" loading="lazy" />
            <span class="image-label">{{
              locale === 'da' ? 'Hele sættet' : 'The complete set'
            }}</span>
          </div>
          <div class="system-copy">
            <p class="eyebrow"><span class="eyebrow-line"></span>{{ copy.systemEyebrow }}</p>
            <h2>{{ copy.systemTitle }}</h2>
            <p class="system-intro">{{ copy.systemIntro }}</p>
            <ul class="feature-list">
              <li v-for="feature in copy.features" :key="feature">
                <span class="checkmark" aria-hidden="true">✓</span>{{ feature }}
              </li>
            </ul>
            <a class="text-link" href="#sizes">{{ copy.primaryCta }} <span>↓</span></a>
          </div>
        </div>
        <div class="parts-row section-wrap">
          <figure>
            <img :src="trayImage" :alt="copy.parts[1]" loading="lazy" />
            <figcaption><span>01</span>{{ copy.parts[1] }}</figcaption>
          </figure>
          <figure>
            <img :src="paperImage" :alt="copy.parts[2]" loading="lazy" />
            <figcaption><span>02</span>{{ copy.parts[2] }}</figcaption>
          </figure>
          <div class="parts-note">
            <span class="note-sparkle" aria-hidden="true">✳</span>
            <p>
              {{
                locale === 'da'
                  ? 'Når bagearkene er brugt, kan du nemt fylde op med nye.'
                  : 'When your baking sheets are used, it is easy to stock up on fresh ones.'
              }}
            </p>
          </div>
        </div>
      </section>

      <section id="sizes" class="sizes-section section-wrap">
        <div class="section-heading sizes-heading">
          <p class="eyebrow"><span class="eyebrow-line"></span>{{ copy.sizesEyebrow }}</p>
          <h2>{{ copy.sizesTitle }}</h2>
          <p>{{ copy.sizesIntro }}</p>
        </div>
        <div class="size-grid">
          <article v-for="size in sizes" :key="size.number" class="size-card">
            <div class="size-card-top">
              <span>{{ copy.sizeLabel }} {{ size.number }}</span>
              <span class="size-dot" aria-hidden="true"></span>
            </div>
            <p class="size-dimensions">{{ size.dimensions }}</p>
            <p class="size-range">{{ size.range }}</p>
            <div class="size-brands">
              <h3>{{ copy.compatible }}</h3>
              <p>{{ locale === 'da' ? size.brands : size.brandsEn }}</p>
            </div>
          </article>
        </div>
        <p class="size-tip"><span aria-hidden="true">↗</span>{{ copy.sizeCta }}</p>
      </section>

      <section class="inspiration-section">
        <div class="inspiration-head section-wrap">
          <div>
            <p class="eyebrow"><span class="eyebrow-line"></span>{{ copy.inspirationEyebrow }}</p>
            <h2>{{ copy.inspirationTitle }}</h2>
          </div>
          <p>{{ copy.inspirationText }}</p>
        </div>
        <div
          class="inspiration-carousel section-wrap"
          role="region"
          aria-roledescription="carousel"
          :aria-label="copy.inspirationCarouselLabel"
        >
          <div class="inspiration-viewport">
            <div
              class="inspiration-track"
              :style="{
                width: `${inspirationPageCount * 100}%`,
                transform: `translateX(-${(inspirationPage * 100) / inspirationPageCount}%)`,
              }"
            >
              <div
                v-for="(slide, slideIndex) in inspirationSlides"
                :key="slideIndex"
                class="inspiration-slide"
                :style="{ flex: `0 0 ${100 / inspirationPageCount}%` }"
              >
                <figure v-for="item in slide" :key="item.number">
                  <img :src="item.image" :alt="copy.imageAlt[item.number]" loading="lazy" />
                  <figcaption>
                    <span>0{{ item.number + 1 }}</span>
                    {{ copy.imageAlt[item.number] }}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
          <div class="carousel-controls">
            <div
              class="carousel-pages"
              :aria-label="`${inspirationPage + 1} / ${inspirationPageCount}`"
            >
              <button
                v-for="page in inspirationPageCount"
                :key="page"
                class="carousel-dot"
                :class="{ 'is-active': inspirationPage === page - 1 }"
                type="button"
                :aria-label="`${copy.slideLabel} ${page}`"
                :aria-pressed="inspirationPage === page - 1"
                @click="inspirationPage = page - 1"
              ></button>
            </div>
            <span class="carousel-counter"
              >{{ inspirationPage + 1 }} / {{ inspirationPageCount }}</span
            >
            <button
              class="carousel-arrow"
              type="button"
              :aria-label="copy.previousSlide"
              @click="previousInspirationPage"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              class="carousel-arrow"
              type="button"
              :aria-label="copy.nextSlide"
              @click="nextInspirationPage"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <section id="contact" class="contact-section">
        <div class="section-wrap">
          <div class="contact-heading">
            <p class="eyebrow"><span class="eyebrow-line"></span>{{ copy.contactEyebrow }}</p>
            <h2>{{ copy.contactTitle }}</h2>
            <p>{{ copy.contactIntro }}</p>
          </div>
          <div class="order-options">
            <form class="order-card" @submit.prevent="sendOrderEmail('refill')">
              <span class="order-number">01</span>
              <h3>{{ copy.refillTitle }}</h3>
              <p>{{ copy.refillIntro }}</p>
              <label class="quantity-field">
                <span>{{ copy.paperPacksLabel }}</span>
                <input
                  v-model.number="refillPackCount"
                  name="refill-packs"
                  type="number"
                  min="1"
                  step="1"
                  required
                />
              </label>
              <button class="button button-primary order-button" type="submit">
                {{ copy.orderPaper }} <span aria-hidden="true">↗</span>
              </button>
              <div class="order-prices">
                <p>
                  <span>{{ copy.paperPriceDetail }}</span>
                  <strong>{{ productPrices.bakingPaperPack }} {{ productPrices.currency }}</strong>
                </p>
              </div>
            </form>
            <form class="order-card" @submit.prevent="sendOrderEmail('system')">
              <span class="order-number">02</span>
              <h3>{{ copy.systemOrderTitle }}</h3>
              <p>{{ copy.systemOrderIntro }}</p>
              <label class="quantity-field">
                <span>{{ copy.modelSelectorLabel }}</span>
                <select v-model="selectedModelNumber" name="model-number" required>
                  <option v-for="size in sizes" :key="size.number" :value="size.number">
                    {{ copy.sizeLabel }} {{ size.number.slice(1) }} ({{ size.dimensions }})
                  </option>
                </select>
              </label>
              <label class="quantity-field">
                <span>{{ copy.paperPacksLabel }}</span>
                <input
                  v-model.number="systemPaperPackCount"
                  name="system-paper-packs"
                  type="number"
                  min="1"
                  step="1"
                  required
                />
              </label>
              <button class="button button-primary order-button" type="submit">
                {{ copy.orderSystem }} <span aria-hidden="true">↗</span>
              </button>
              <div class="order-prices">
                <p>
                  <span>{{ copy.fullSetPriceDetail }}</span>
                  <strong>{{ productPrices.fullSet }} {{ productPrices.currency }}</strong>
                </p>
                <p>
                  <span>{{ copy.paperPriceDetail }}</span>
                  <strong>{{ productPrices.bakingPaperPack }} {{ productPrices.currency }}</strong>
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-top section-wrap">
        <a
          class="wordmark footer-wordmark"
          href="#"
          :aria-label="locale === 'da' ? 'RenRist hjem' : 'RenRist home'"
        >
          <img class="brand-logo" :src="brandLogo" alt="" />
        </a>
        <p>{{ copy.footerLine }}</p>
        <a class="button button-light" href="#the-system"
          >{{ copy.shop }} <span aria-hidden="true">↗</span></a
        >
      </div>
      <div class="footer-bottom section-wrap">
        <span>© RenRist</span>
        <span>{{ copy.footerNote }}</span>
      </div>
    </footer>
  </div>
</template>
