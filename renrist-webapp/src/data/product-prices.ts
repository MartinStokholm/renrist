export const productPrices = {
  currency: 'DKK',
  fullSet: 349,
  bakingPaperPack: 29,
  bakingPaperBundlePackCount: 4,
  bakingPaperBundlePrice: 100,
  includedPaperPacks: 2,
} as const

export const getBakingPaperPriceBreakdown = (packCount: number) => {
  const bundleCount = Math.floor(packCount / productPrices.bakingPaperBundlePackCount)
  const singlePackCount = packCount % productPrices.bakingPaperBundlePackCount
  const bundleTotal = bundleCount * productPrices.bakingPaperBundlePrice
  const singlePackTotal = singlePackCount * productPrices.bakingPaperPack

  return {
    bundleCount,
    singlePackCount,
    bundleTotal,
    singlePackTotal,
    total: bundleTotal + singlePackTotal,
  }
}
