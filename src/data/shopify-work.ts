import dims from "./shopify-dimensions.json";

const brands = [
  { slug: "caliche", name: "Caliche", category: "Skincare" },
  { slug: "ostler", name: "Ostler", category: "Clothing" },
  { slug: "low-ember", name: "Low Ember", category: "Coffee" },
  { slug: "ration-seven", name: "Ration Seven", category: "Supplements" },
  { slug: "lintel", name: "Lintel", category: "Home" },
  { slug: "orlop", name: "Orlop", category: "Jewelry" },
] as const;

type Dims = Record<string, { desktop: [number, number]; mobile: [number, number] }>;
const sizes = dims as Dims;

export const shots = brands.map((brand) => {
  const size = sizes[brand.slug];
  return {
    ...brand,
    desktop: {
      avif: `/work/${brand.slug}-desktop.avif`,
      webp: `/work/${brand.slug}-desktop.webp`,
      width: size.desktop[0],
      height: size.desktop[1],
    },
    mobile: {
      avif: `/work/${brand.slug}-mobile.avif`,
      webp: `/work/${brand.slug}-mobile.webp`,
      width: size.mobile[0],
      height: size.mobile[1],
    },
  };
});
