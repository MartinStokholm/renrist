<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import heroImage from '../assets/product/full_set_with_paper.jpg'
import systemImage from '../assets/product/full_set_paper_applied.jpg'
import trayImage from '../assets/product/trays.jpg'
import paperImage from '../assets/product/paper.jpg'
import inspirationRoast from '../assets/inspiration/pork_roast.jpg'
import inspirationChicken from '../assets/inspiration/chicken_thighs.jpg'
import inspirationPotatoes from '../assets/inspiration/fries_carrots_and_red_onion.jpg'
import stepOne from '../assets/product/usage/carousel_1.jpg'
import stepTwo from '../assets/product/usage/carousel_2.jpg'
import stepThree from '../assets/product/usage/carousel_3.jpg'
import demonstrationVideo from '../assets/product/usage/product_demonstration.m4v?url'

const locale = ref<'da' | 'en'>('da')

const copy = computed(() => {
  if (locale.value === 'en') {
    return {
      nav: { how: 'How it works', system: 'The system', sizes: 'Find your size' },
      language: 'Dansk',
      eyebrow: 'A better way to roast',
      title: 'Crispy roast.<br>Less cleanup.',
      intro:
        'Meet RenRist: a simple oven-roasting system that lets hot air do its thing, while excess fat runs off.',
      primaryCta: 'Find your oven size',
      secondaryCta: 'See how it works',
      heroNote: 'Made for everyday ovens. Ready for Sunday roasts.',
      proof: ['No roasting pan', 'Easy to clean', 'Crispier results'],
      howEyebrow: 'A little easier, every time',
      howTitle: 'Set it up. Roast. Enjoy.',
      howIntro: 'Three simple pieces make a smarter setup for the oven you already have.',
      steps: [
        { title: 'Set the grid in place', text: 'Choose the RenRist size that fits your oven.' },
        { title: 'Add a fresh sheet', text: 'Lay a perforated sheet on the two removable trays.' },
        {
          title: 'Let the oven work',
          text: 'Hot air circulates and excess fat runs away from the food.',
        },
      ],
      systemEyebrow: 'Meet your new oven favourite',
      systemTitle: 'Everything has its place.',
      systemIntro:
        'The complete system brings together a custom oven grid, two detachable trays and perforated baking sheets.',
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
      imageAlt: ['Juicy roast pork', 'Roasted chicken thighs', 'Crispy vegetables and potatoes'],
      footerLine: 'Roast, crisp, enjoy.',
      footerNote: 'A smarter way to roast at home.',
      shop: 'Explore the system',
    }
  }

  return {
    nav: { how: 'Sådan virker det', system: 'Systemet', sizes: 'Find din størrelse' },
    language: 'English',
    eyebrow: 'En bedre måde at stege på',
    title: 'Sprød steg.<br>Mindre rengøring.',
    intro:
      'Mød RenRist: et enkelt stegesystem til ovnen, hvor varmen gør arbejdet, og overskydende fedt løber fra.',
    primaryCta: 'Find din ovnstørrelse',
    secondaryCta: 'Se hvordan det virker',
    heroNote: 'Skabt til hverdagens ovne. Klar til søndagsstegen.',
    proof: ['Ingen bradepande', 'Nem rengøring', 'Ekstra sprødt resultat'],
    howEyebrow: 'Lidt nemmere – hver gang',
    howTitle: 'Læg i. Steg. Nyd.',
    howIntro: 'Tre enkle dele giver en smartere løsning til den ovn, du allerede har.',
    steps: [
      { title: 'Læg risten på plads', text: 'Vælg den RenRist-størrelse, der passer til din ovn.' },
      {
        title: 'Læg et nyt ark på',
        text: 'Placér et perforeret bageark på de to aftagelige bakker.',
      },
      {
        title: 'Lad ovnen gøre arbejdet',
        text: 'Varmen cirkulerer, og overskydende fedt løber væk fra maden.',
      },
    ],
    systemEyebrow: 'Din nye ovnfavorit',
    systemTitle: 'Alt har sin plads.',
    systemIntro:
      'Det komplette system samler en specialrist, to aftagelige bakker og perforerede bageark.',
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
    imageAlt: ['Saftig flæskesteg', 'Ovnstegte kyllingelår', 'Sprøde grøntsager og kartofler'],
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

const stepsImages = [stepOne, stepTwo, stepThree]
const inspirationImages = [inspirationRoast, inspirationChicken, inspirationPotatoes]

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
        <span class="wordmark-mark" aria-hidden="true">R</span>
        <span>renrist</span>
      </a>
      <nav class="main-nav" :aria-label="locale === 'da' ? 'Hovedmenu' : 'Main navigation'">
        <a href="#how-it-works">{{ copy.nav.how }}</a>
        <a href="#the-system">{{ copy.nav.system }}</a>
        <a href="#sizes">{{ copy.nav.sizes }}</a>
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
          <p class="hero-note">
            <span class="note-sparkle" aria-hidden="true">✳</span>{{ copy.heroNote }}
          </p>
        </div>

        <div class="hero-visual">
          <video
            class="hero-video"
            :poster="heroImage"
            controls
            playsinline
            preload="none"
            :aria-label="
              locale === 'da' ? 'Video om RenRist stegesystem' : 'RenRist roasting system video'
            "
          >
            <source :src="demonstrationVideo" type="video/mp4" />
          </video>
          <div class="hero-sticker" aria-hidden="true">
            <span>Ren</span>
            <span>Rist</span>
          </div>
          <p class="visual-caption">{{ copy.heroNote }}</p>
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
        <div class="steps-grid">
          <article v-for="(step, index) in copy.steps" :key="step.title" class="step-card">
            <div class="step-image-wrap">
              <img :src="stepsImages[index]" :alt="step.title" loading="lazy" />
              <span class="step-number">0{{ index + 1 }}</span>
            </div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </article>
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
        <div class="inspiration-grid section-wrap">
          <figure v-for="(image, index) in inspirationImages" :key="image">
            <img :src="image" :alt="copy.imageAlt[index]" loading="lazy" />
            <figcaption>
              <span>0{{ index + 1 }}</span
              >{{ copy.imageAlt[index] }}
            </figcaption>
          </figure>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-top section-wrap">
        <a class="wordmark footer-wordmark" href="#">
          <span class="wordmark-mark" aria-hidden="true">R</span><span>renrist</span>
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
