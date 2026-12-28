import type { Locale } from './page-content'

export const productSizes = [
  {
    number: '1',
    dimensions: '465 × 360 mm',
    range: '468–460 × 360–380 mm',
    brands: {
      da: 'Blomberg · Electrolux · Samsung · Silverline · Husqvarna · Zanussi · Siemens · Gram (ny model) · Bosch · AEG · Witt · Voss · Sharp · Beko · De Dietrich',
      en: 'Blomberg · Electrolux · Samsung · Silverline · Husqvarna · Zanussi · Siemens · Gram (new model) · Bosch · AEG · Witt · Voss · Sharp · Beko · De Dietrich',
    } satisfies Record<Locale, string>,
  },
  {
    number: '2',
    dimensions: '454 × 360 mm',
    range: '460–446 × 360–380 mm',
    brands: {
      da: 'Siemens combiovn · Scandomestic · Bauknecht · Gorenje · Asko · Miele · Point',
      en: 'Siemens combi oven · Scandomestic · Bauknecht · Gorenje · Asko · Miele · Point',
    } satisfies Record<Locale, string>,
  },
  {
    number: '3',
    dimensions: '428 × 360 mm',
    range: '435–425 × 360–380 mm',
    brands: {
      da: 'Gram · Point · Øvrige modeller',
      en: 'Gram · Point · Other models',
    } satisfies Record<Locale, string>,
  },
]
