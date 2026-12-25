// The list of image slots the admin can fill. Keys are stored in content.media.
import { PRODUCTS } from "./products";

export type Slot = { key: string; label: string };
export type SlotGroup = { id: string; title: string; hint: string; slots: Slot[] };

export const HOME_TILES: [string, string][] = [
  ["health", "Health insurance"], ["car", "Car insurance"], ["bike", "Bike insurance"],
  ["life", "Term / Life insurance"], ["travel", "Travel insurance"], ["home", "Home insurance"],
];
export const HOME_WHY = ["Unbiased advice", "Fair pricing", "Real claim help", "Local to UP", "IRDAI registered", "Simple & transparent"];
export const HOME_STEPS = ["Tell us your need", "Compare plans", "Choose with advice", "Get covered"];

export function slotGroups(): SlotGroup[] {
  const g: SlotGroup[] = [];
  g.push({
    id: "home-video", title: "Homepage — video cover", hint: "Cover image for the video section (1280×720). Add the video link in the box above.",
    slots: [{ key: "home.video", label: "Video cover image" }],
  });
  g.push({
    id: "home-insurers", title: "Homepage — insurer logos", hint: "Use the official logos from each insurer. The logo strip appears on the site once you add at least one.",
    slots: [0, 1, 2, 3, 4, 5].map((i) => ({ key: `insurer.${i}`, label: `Insurer logo ${i + 1}` })),
  });
  g.push({
    id: "home-tiles", title: "Homepage — product tiles", hint: "Small square images (512×512).",
    slots: HOME_TILES.map(([k, l]) => ({ key: `home.tile.${k}`, label: l })),
  });
  g.push({
    id: "home-why", title: "Homepage — 'Why SarkariBima' tiles", hint: "Small square images (512×512).",
    slots: HOME_WHY.map((l, i) => ({ key: `home.why.${i}`, label: l })),
  });
  g.push({
    id: "home-steps", title: "Homepage — 'How it works' tiles", hint: "Small square images (512×512) on a dark navy background.",
    slots: HOME_STEPS.map((l, i) => ({ key: `home.step.${i}`, label: l })),
  });
  Object.values(PRODUCTS).forEach((p) => {
    const s: Slot[] = [{ key: `${p.page}.promo`, label: "Offer banner image" }];
    p.coverage.forEach((c, i) => s.push({ key: `${p.page}.cov.${i}`, label: `Coverage tile: ${c.title}` }));
    p.steps.forEach((c, i) => s.push({ key: `${p.page}.step.${i}`, label: `Step tile: ${c.title}` }));
    p.useCases.forEach((c, i) => s.push({ key: `${p.page}.use.${i}`, label: `Who it's for tile: ${c.title}` }));
    p.why.forEach((c, i) => s.push({ key: `${p.page}.why.${i}`, label: `Why-us tile: ${c.title}` }));
    p.guides.forEach((c, i) => s.push({ key: `${p.page}.guide.${i}`, label: `Guide cover: ${c.title}` }));
    g.push({ id: `p-${p.page}`, title: `${p.label} page`, hint: "Tiles are 512×512; banner and covers 1200×750.", slots: s });
  });
  return g;
}
