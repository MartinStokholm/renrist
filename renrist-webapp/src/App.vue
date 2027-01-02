<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Bacon, PartyPopper, Ruler, SquareOff } from '@lucide/vue'
import { getBakingPaperPriceBreakdown, productPrices } from './data/product-prices'
import { getLandingCopy, type Locale, type OrderType } from './data/page-content'
import { productSizes } from './data/product-sizes'
import brandLogo from '../assets/brand_logo.JPG?url'
import footerBrandLogo from '../assets/brand_logo_transparent_background.png?url'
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
import demonstrationVideo from '../assets/product/usage/product_demonstration.mp4?url'

const systemImage = heroImage
const locale = ref<Locale>('da')
const copy = computed(() => getLandingCopy(locale.value, productPrices.includedPaperPacks))
const sizes = productSizes

const selectedModelNumber = ref('1')
const stepsImages = [stepOne, stepTwo, stepThree, stepFour, stepFive, stepSix, stepSeven, stepEight]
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
const stepTransitionDirection = ref<'forward' | 'backward'>('forward')
const stepTransitionName = computed(() => `instruction-${stepTransitionDirection.value}`)
const inspirationPage = ref(0)
const inspirationItemsPerSlide = ref(3)
const inspirationTrackIndex = ref(1)
const inspirationTrackTransitionEnabled = ref(true)
const inspirationTransitioning = ref(false)
const inspirationPageCount = computed(() =>
  Math.ceil(inspirationImages.length / inspirationItemsPerSlide.value),
)
const inspirationSlides = computed(() =>
  Array.from({ length: inspirationPageCount.value }, (_, page) =>
    Array.from({ length: inspirationItemsPerSlide.value }, (_, index) => {
      const number = (page * inspirationItemsPerSlide.value + index) % inspirationImages.length
      return { image: inspirationImages[number], number }
    }),
  ),
)
const inspirationTrackSlides = computed(() => {
  const slides = inspirationSlides.value
  const firstSlide = slides[0]
  const lastSlide = slides[slides.length - 1]

  return firstSlide && lastSlide ? [lastSlide, ...slides, firstSlide] : slides
})

const resetInspirationTrack = (index: number) => {
  inspirationTrackTransitionEnabled.value = false
  inspirationTrackIndex.value = index
  inspirationTransitioning.value = true

  void nextTick(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        inspirationTrackTransitionEnabled.value = true
        inspirationTransitioning.value = false
      })
    })
  })
}

const nextStepPage = () => {
  stepTransitionDirection.value = 'forward'
  stepPage.value = (stepPage.value + 1) % stepPageCount.value
}

const previousStepPage = () => {
  stepTransitionDirection.value = 'backward'
  stepPage.value = (stepPage.value - 1 + stepPageCount.value) % stepPageCount.value
}

const nextInspirationPage = () => {
  if (inspirationTransitioning.value) {
    return
  }

  inspirationTransitioning.value = true
  if (inspirationPage.value === inspirationPageCount.value - 1) {
    inspirationPage.value = 0
    inspirationTrackIndex.value = inspirationPageCount.value + 1
    return
  }

  inspirationPage.value += 1
  inspirationTrackIndex.value += 1
}

const previousInspirationPage = () => {
  if (inspirationTransitioning.value) {
    return
  }

  inspirationTransitioning.value = true
  if (inspirationPage.value === 0) {
    inspirationPage.value = inspirationPageCount.value - 1
    inspirationTrackIndex.value = 0
    return
  }

  inspirationPage.value -= 1
  inspirationTrackIndex.value -= 1
}

const refillPackCount = ref(1)
const systemExtraPackCount = ref(0)
const hasVisitedBefore = ref(false)
const orderEmail = 'esl@renrist.dk'
const visitCountStorageKey = 'renrist-visit-count'
const refillPricing = computed(() => getBakingPaperPriceBreakdown(refillPackCount.value))
const refillBundleCount = computed(() => refillPricing.value.bundleCount)
const refillSinglePackCount = computed(() => refillPricing.value.singlePackCount)
const refillOrderTotal = computed(() => refillPricing.value.total)
const refillBundleSavingsPercent = Math.round(
  ((productPrices.bakingPaperBundlePackCount * productPrices.bakingPaperPack -
    productPrices.bakingPaperBundlePrice) /
    (productPrices.bakingPaperBundlePackCount * productPrices.bakingPaperPack)) *
    100,
)
const refillBundleOffer = computed(() =>
  copy.value.refillOffer(
    productPrices.bakingPaperBundlePackCount,
    productPrices.bakingPaperBundlePrice,
    refillBundleSavingsPercent,
  ),
)
const systemExtraPricing = computed(() => getBakingPaperPriceBreakdown(systemExtraPackCount.value))
const systemExtraPackTotal = computed(() => systemExtraPricing.value.total)
const systemOrderTotal = computed(() => productPrices.fullSet + systemExtraPackTotal.value)
const questionEmailHref = computed(() => {
  const { questionSubject, questionBody } = copy.value.email

  return `mailto:${orderEmail}?subject=${encodeURIComponent(questionSubject)}&body=${encodeURIComponent(questionBody)}`
})

const sendOrderEmail = (orderType: OrderType) => {
  const emailCopy = copy.value.email
  const quantity = refillPackCount.value
  const modelNumber = Number(selectedModelNumber.value)
  const subject =
    orderType === 'refill' ? emailCopy.refillSubject : emailCopy.systemSubject(modelNumber)
  const orderLines =
    orderType === 'refill'
      ? emailCopy.refillOrderLine(quantity, refillOrderTotal.value, productPrices.currency)
      : [
          emailCopy.systemOrderLine(modelNumber, productPrices.fullSet, productPrices.currency),
          emailCopy.includedPacksLine(productPrices.includedPaperPacks),
          ...(systemExtraPackCount.value > 0
            ? [
                emailCopy.extraPacksLine(
                  systemExtraPackCount.value,
                  systemExtraPackTotal.value,
                  productPrices.currency,
                ),
              ]
            : []),
        ].join('\n')
  const body =
    orderType === 'refill'
      ? emailCopy.orderBody(orderLines)
      : emailCopy.orderBody(
          [orderLines, emailCopy.totalLine(systemOrderTotal.value, productPrices.currency)].join(
            '\n',
          ),
        )

  window.location.href = `mailto:${orderEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

let stepCarouselTimer: number | undefined
let inspirationCarouselTimer: number | undefined
let inspirationBreakpointQuery: MediaQueryList | undefined
let inspirationSwipeStartX: number | undefined

const restartStepCarouselTimer = () => {
  if (stepCarouselTimer !== undefined) {
    window.clearInterval(stepCarouselTimer)
  }
  stepCarouselTimer = window.setInterval(nextStepPage, 8000)
}

const restartInspirationCarouselTimer = () => {
  if (inspirationCarouselTimer !== undefined) {
    window.clearInterval(inspirationCarouselTimer)
  }
  inspirationCarouselTimer = window.setInterval(nextInspirationPage, 8000)
}

const handleInspirationBreakpointChange = (event: MediaQueryListEvent) => {
  const itemsPerSlide = event.matches ? 4 : 3
  if (itemsPerSlide === inspirationItemsPerSlide.value) {
    return
  }

  inspirationItemsPerSlide.value = itemsPerSlide
  inspirationPage.value = 0
  resetInspirationTrack(1)
  restartInspirationCarouselTimer()
}

const selectStepPage = (page: number) => {
  stepTransitionDirection.value = page >= stepPage.value ? 'forward' : 'backward'
  stepPage.value = page
  restartStepCarouselTimer()
}

const manuallyChangeStepPage = (direction: -1 | 1) => {
  direction === 1 ? nextStepPage() : previousStepPage()
  restartStepCarouselTimer()
}

const selectInspirationPage = (page: number) => {
  if (inspirationTransitioning.value || page === inspirationPage.value) {
    return
  }

  inspirationPage.value = page
  inspirationTrackIndex.value = page + 1
  inspirationTransitioning.value = true
  restartInspirationCarouselTimer()
}

const manuallyChangeInspirationPage = (direction: -1 | 1) => {
  direction === 1 ? nextInspirationPage() : previousInspirationPage()
  restartInspirationCarouselTimer()
}

const handleInspirationTouchStart = (event: TouchEvent) => {
  if (inspirationItemsPerSlide.value !== 4) {
    return
  }
  inspirationSwipeStartX = event.changedTouches.item(0)?.clientX
}

const handleInspirationTouchEnd = (event: TouchEvent) => {
  const startX = inspirationSwipeStartX
  const endX = event.changedTouches.item(0)?.clientX
  inspirationSwipeStartX = undefined

  if (
    inspirationItemsPerSlide.value !== 4 ||
    startX === undefined ||
    endX === undefined ||
    Math.abs(endX - startX) < 40
  ) {
    return
  }

  manuallyChangeInspirationPage(endX < startX ? 1 : -1)
}

const handleInspirationTrackTransitionEnd = (event: TransitionEvent) => {
  if (event.target !== event.currentTarget) {
    return
  }

  if (inspirationTrackIndex.value === 0) {
    resetInspirationTrack(inspirationPageCount.value)
  } else if (inspirationTrackIndex.value === inspirationPageCount.value + 1) {
    resetInspirationTrack(1)
  } else {
    inspirationTransitioning.value = false
  }
}

onMounted(() => {
  try {
    const storedVisitCount = Number.parseInt(
      window.localStorage.getItem(visitCountStorageKey) ?? '0',
      10,
    )
    const visitCount =
      Number.isFinite(storedVisitCount) && storedVisitCount > 0 ? storedVisitCount : 0

    hasVisitedBefore.value = visitCount > 0
    window.localStorage.setItem(visitCountStorageKey, String(visitCount + 1))
  } catch (error) {
    console.warn('Unable to update the returning-visitor hint.', error)
  }

  inspirationBreakpointQuery = window.matchMedia('(max-width: 640px)')
  inspirationItemsPerSlide.value = inspirationBreakpointQuery.matches ? 4 : 3
  inspirationBreakpointQuery.addEventListener('change', handleInspirationBreakpointChange)

  stepCarouselTimer = window.setInterval(nextStepPage, 8000)
  inspirationCarouselTimer = window.setInterval(nextInspirationPage, 8000)
})

onUnmounted(() => {
  if (stepCarouselTimer !== undefined) {
    window.clearInterval(stepCarouselTimer)
  }
  if (inspirationCarouselTimer !== undefined) {
    window.clearInterval(inspirationCarouselTimer)
  }
  inspirationBreakpointQuery?.removeEventListener('change', handleInspirationBreakpointChange)
})

watch(
  locale,
  (language) => {
    document.documentElement.lang = language
    document.title = copy.value.documentTitle
  },
  { immediate: true },
)
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <a class="wordmark" href="#" :aria-label="copy.homeLabel">
        <img class="brand-logo" :src="brandLogo" alt="" />
      </a>
      <nav class="main-nav" :aria-label="copy.navigationLabel">
        <a href="#how-it-works">{{ copy.nav.how }}</a>
        <a href="#the-system">{{ copy.nav.system }}</a>
        <a href="#sizes">{{ copy.nav.sizes }}</a>
        <a class="main-nav-order-link" :href="hasVisitedBefore ? '#refill-order' : '#contact'">
          {{ copy.nav.contact }}
          <span v-if="hasVisitedBefore" class="returning-order-cue">
            <svg
              class="returning-order-arrow"
              viewBox="0 0 64 64"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                class="returning-order-arrow-desktop"
                d="M58 58C45 51 37 43 32 34C27 25 28 16 32 8M22 18l10-10 10 10"
              />
              <path class="returning-order-arrow-mobile" d="M32 58V8M23 17l9-9 9 9" />
            </svg>
            <span class="returning-order-teaser">{{ copy.refillTeaser }}</span>
          </span>
        </a>
      </nav>
      <button
        class="language-toggle"
        type="button"
        :aria-label="copy.languageToggleLabel"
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
              {{ copy.primaryCta }}
              <Ruler class="button-icon" aria-hidden="true" />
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
            :aria-label="copy.videoLabel"
          >
            <source :src="demonstrationVideo" type="video/mp4" />
          </video>
        </div>

        <div class="hero-proof" :aria-label="copy.benefitsLabel">
          <span v-for="(item, index) in copy.proof" :key="item" class="proof-item">
            <SquareOff v-if="index === 0" class="proof-icon" aria-hidden="true" />
            <PartyPopper v-else-if="index === 1" class="proof-icon" aria-hidden="true" />
            <Bacon v-else class="proof-icon" aria-hidden="true" />
            <span class="proof-copy">{{ item }}</span>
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
          :aria-roledescription="copy.carouselRole"
          :aria-label="copy.carouselLabel"
        >
          <div class="instruction-layout">
            <button
              class="carousel-arrow instruction-arrow instruction-arrow-previous"
              type="button"
              :aria-label="copy.previousSlide"
              @click="manuallyChangeStepPage(-1)"
            >
              <span aria-hidden="true">←</span>
            </button>
            <div class="instruction-track" aria-live="off">
              <Transition :name="stepTransitionName">
                <figure :key="stepPage" class="instruction-card">
                  <div class="instruction-image-wrap">
                    <img :src="stepsImages[stepPage]" :alt="copy.carouselLabel" loading="lazy" />
                  </div>
                  <figcaption class="instruction-caption">
                    {{ copy.stepCaptions[stepPage] }}
                  </figcaption>
                </figure>
              </Transition>
            </div>
            <button
              class="carousel-arrow instruction-arrow instruction-arrow-next"
              type="button"
              :aria-label="copy.nextSlide"
              @click="manuallyChangeStepPage(1)"
            >
              <span aria-hidden="true">→</span>
            </button>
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
                @click="selectStepPage(page - 1)"
              ></button>
            </div>
            <span class="carousel-counter">{{ stepPage + 1 }} / {{ stepPageCount }}</span>
          </div>
        </div>
      </section>

      <section id="the-system" class="system-section">
        <div class="system-inner section-wrap">
          <div class="system-image">
            <img :src="systemImage" :alt="copy.parts[0]" loading="lazy" />
            <span class="image-label">{{ copy.completeSetLabel }}</span>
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
            <figcaption>{{ copy.parts[1] }}</figcaption>
          </figure>
          <figure>
            <img :src="paperImage" :alt="copy.parts[2]" loading="lazy" />
            <figcaption>{{ copy.parts[2] }}</figcaption>
          </figure>
          <div class="parts-note">
            <span class="note-sparkle" aria-hidden="true">✳</span>
            <p>{{ copy.partsNote }}</p>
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
              <p>{{ size.brands[locale] }}</p>
            </div>
          </article>
        </div>
        <p class="size-tip">
          <svg
            class="size-tip-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M9.6 9a2.5 2.5 0 1 1 4.2 1.8c-1 .9-1.8 1.1-1.8 2.7" />
            <path d="M12 17h.01" />
          </svg>
          {{ copy.sizeCta }}
        </p>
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
          :aria-roledescription="copy.carouselRole"
          :aria-label="copy.inspirationCarouselLabel"
        >
          <div
            class="inspiration-viewport"
            @touchstart.passive="handleInspirationTouchStart"
            @touchend.passive="handleInspirationTouchEnd"
          >
            <div
              class="inspiration-track"
              :class="{ 'is-resetting': !inspirationTrackTransitionEnabled }"
              :style="{
                width: `${(inspirationPageCount + 2) * 100}%`,
                transform: `translateX(-${(inspirationTrackIndex * 100) / (inspirationPageCount + 2)}%)`,
              }"
              @transitionend="handleInspirationTrackTransitionEnd"
            >
              <div
                v-for="(slide, slideIndex) in inspirationTrackSlides"
                :key="slideIndex"
                class="inspiration-slide"
                :style="{ flex: `0 0 ${100 / (inspirationPageCount + 2)}%` }"
              >
                <figure v-for="item in slide" :key="item.number">
                  <img :src="item.image" :alt="copy.imageAlt[item.number]" loading="lazy" />
                </figure>
              </div>
            </div>
          </div>
          <div class="carousel-controls inspiration-controls">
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
                @click="selectInspirationPage(page - 1)"
              ></button>
            </div>
            <span class="carousel-counter"
              >{{ inspirationPage + 1 }} / {{ inspirationPageCount }}</span
            >
            <button
              class="carousel-arrow"
              type="button"
              :aria-label="copy.previousSlide"
              @click="manuallyChangeInspirationPage(-1)"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              class="carousel-arrow"
              type="button"
              :aria-label="copy.nextSlide"
              @click="manuallyChangeInspirationPage(1)"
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
            <form id="refill-order" class="order-card" @submit.prevent="sendOrderEmail('refill')">
              <h3>{{ copy.refillTitle }}</h3>
              <p>{{ copy.refillIntro }}</p>
              <p class="refill-offer">{{ refillBundleOffer }}</p>
              <img class="order-card-image" :src="paperImage" :alt="copy.parts[2]" loading="lazy" />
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
              <div class="order-action">
                <button class="button button-primary order-button" type="submit">
                  {{ copy.orderPaper }}
                  <svg
                    class="button-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </button>
              </div>
              <div class="order-prices">
                <p v-if="refillBundleCount > 0">
                  <span>
                    {{
                      copy.refillBundleLine(
                        refillBundleCount,
                        productPrices.bakingPaperBundlePackCount,
                      )
                    }}
                  </span>
                  <strong class="included-paper-prices">
                    <del>
                      {{
                        refillBundleCount *
                        productPrices.bakingPaperBundlePackCount *
                        productPrices.bakingPaperPack
                      }}
                      {{ productPrices.currency }}
                    </del>
                    <span>
                      {{ refillBundleCount * productPrices.bakingPaperBundlePrice }}
                      {{ productPrices.currency }}
                    </span>
                  </strong>
                </p>
                <p v-if="refillSinglePackCount > 0">
                  <span>
                    {{ refillSinglePackCount }}
                    {{ copy.paperPackUnit(refillSinglePackCount) }}
                  </span>
                  <strong
                    >{{ refillSinglePackCount * productPrices.bakingPaperPack }}
                    {{ productPrices.currency }}</strong
                  >
                </p>
                <p class="order-total">
                  <span>{{ copy.totalLabel }}</span>
                  <strong>{{ refillOrderTotal }} {{ productPrices.currency }}</strong>
                </p>
              </div>
            </form>
            <form class="order-card" @submit.prevent="sendOrderEmail('system')">
              <h3>{{ copy.systemOrderTitle }}</h3>
              <p>{{ copy.systemOrderIntro }}</p>
              <img
                class="order-card-image"
                :src="systemImage"
                :alt="copy.parts[0]"
                loading="lazy"
              />
              <label class="quantity-field">
                <span>{{ copy.modelSelectorLabel }}</span>
                <select v-model="selectedModelNumber" name="model-number" required>
                  <option v-for="size in sizes" :key="size.number" :value="size.number">
                    {{ copy.sizeLabel }} {{ size.number }} ({{ size.dimensions }})
                  </option>
                </select>
              </label>
              <label class="quantity-field system-extra-packs-field">
                <span>{{ copy.systemExtraPacksLabel }}</span>
                <input
                  v-model.number="systemExtraPackCount"
                  name="system-extra-packs"
                  type="number"
                  min="0"
                  step="1"
                  required
                />
              </label>
              <div class="order-action">
                <button class="button button-primary order-button" type="submit">
                  {{ copy.orderSystem }}
                  <svg
                    class="button-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </button>
              </div>
              <div class="order-prices">
                <p>
                  <span>
                    {{ copy.fullSetPriceDetail }}
                  </span>
                  <strong>{{ productPrices.fullSet }} {{ productPrices.currency }}</strong>
                </p>
                <p>
                  <span>
                    {{ copy.includedPaperLine(productPrices.includedPaperPacks) }}
                  </span>
                  <strong class="included-paper-prices">
                    <del>
                      {{ productPrices.includedPaperPacks * productPrices.bakingPaperPack }}
                      {{ productPrices.currency }}
                    </del>
                    <span>0 {{ productPrices.currency }}</span>
                  </strong>
                </p>
                <p v-if="systemExtraPricing.bundleCount > 0">
                  <span>
                    {{
                      copy.refillBundleLine(
                        systemExtraPricing.bundleCount,
                        productPrices.bakingPaperBundlePackCount,
                      )
                    }}
                  </span>
                  <strong class="included-paper-prices">
                    <del>
                      {{
                        systemExtraPricing.bundleCount *
                        productPrices.bakingPaperBundlePackCount *
                        productPrices.bakingPaperPack
                      }}
                      {{ productPrices.currency }}
                    </del>
                    <span> {{ systemExtraPricing.bundleTotal }} {{ productPrices.currency }} </span>
                  </strong>
                </p>
                <p v-if="systemExtraPricing.singlePackCount > 0">
                  <span>
                    {{ systemExtraPricing.singlePackCount }}
                    {{ copy.paperPackUnit(systemExtraPricing.singlePackCount) }}
                  </span>
                  <strong
                    >{{ systemExtraPricing.singlePackTotal }} {{ productPrices.currency }}</strong
                  >
                </p>
                <p class="order-total">
                  <span>{{ copy.totalLabel }}</span>
                  <strong>{{ systemOrderTotal }} {{ productPrices.currency }}</strong>
                </p>
              </div>
            </form>
          </div>
          <div class="contact-question">
            <div>
              <h3>{{ copy.questionTitle }}</h3>
              <p>{{ copy.questionIntro }}</p>
            </div>
            <a class="button button-outline" :href="questionEmailHref">
              {{ copy.askQuestion }}
              <svg
                class="button-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-top section-wrap">
        <a class="wordmark footer-wordmark" href="#" :aria-label="copy.homeLabel">
          <img class="brand-logo" :src="footerBrandLogo" alt="" />
        </a>
        <p>{{ copy.footerLine }}</p>
        <a class="button button-light" href="#the-system"
          >{{ copy.shop }} <span aria-hidden="true">↗</span></a
        >
      </div>
      <div class="footer-bottom section-wrap">
        <span>{{ copy.copyright }}</span>
        <span>{{ copy.footerNote }}</span>
      </div>
    </footer>
  </div>
</template>
