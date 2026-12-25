import { Stat } from "@/components/StatBand";
import { Review } from "@/components/Testimonials";
import { Step } from "@/components/ProcessBand";

export type Card = { title: string; text: string };
export type Faq = { q: string; a: string };
export type Guide = { tag: string; title: string };

export type ProductConfig = {
  slug: string;        // e.g. "car-insurance"
  page: string;        // hero key, e.g. "car"
  label: string;       // "Car insurance"
  crumbParent: string; // "Motor insurance"
  heroEyebrow: string;
  heroTitle: string;
  heroEm: string;
  heroSub: string;
  stats: Stat[];
  introHead: string;
  introText: string;
  introBullets: string[];
  coverage: Card[];
  promoTitle: string;
  promoText: string;
  processTitle: string;
  steps: Step[];
  useCases: Card[];
  reviews: Review[];
  why: Card[];
  guides: Guide[];
  faq: Faq[];
};

const WHY: Card[] = [
  { title: "Unbiased advice", text: "We compare many insurers and recommend what's right for you." },
  { title: "Fair pricing", text: "You pay the insurer's premium — our advice and support are free." },
  { title: "Real claim help", text: "A dedicated team guides you from start to settlement." },
  { title: "Local to UP", text: "On-ground support in Lucknow, Kanpur, Noida and more." },
  { title: "IRDAI registered", text: "A licensed, regulated insurance broker you can trust." },
  { title: "Simple & transparent", text: "Clear terms, no hidden charges, plain-language guidance." },
];

export const PRODUCTS: Record<string, ProductConfig> = {
  "car-insurance": {
    slug: "car-insurance", page: "car", label: "Car insurance", crumbParent: "Motor insurance",
    heroEyebrow: "Car insurance • Uttar Pradesh",
    heroTitle: "Car insurance made", heroEm: "simple & fair",
    heroSub: "New car or renewal — third-party, comprehensive or zero-dep. We compare 50+ insurers and stand with you at claim time.",
    stats: [{ value: 50, suffix: "+", label: "Insurers compared" }, { value: 7, suffix: " min", label: "Avg. quote callback" }, { value: 5000, suffix: "+", label: "Cashless garages" }, { value: 24, suffix: "×7", label: "Claim support" }],
    introHead: "What is car insurance?",
    introText: "Car insurance protects you from the cost of accidents, theft, fire and damage to others. Third-party cover is mandatory by law; comprehensive also covers your own car. As a broker, we compare plans so you get wide coverage at a fair premium.",
    introBullets: ["Compare third-party, comprehensive and zero-depreciation plans", "Protect your No-Claim Bonus and claim it at renewal", "Cashless repairs at a wide garage network across UP"],
    coverage: [
      { title: "Accidental damage", text: "Repairs to your car after a collision or accident." },
      { title: "Theft & total loss", text: "Payout if your insured car is stolen or written off." },
      { title: "Fire & calamities", text: "Fire, flood, cyclone, earthquake and riots." },
      { title: "Third-party liability", text: "Injury, death or property damage to a third party." },
      { title: "Zero depreciation", text: "Full claim with no deduction on part depreciation." },
      { title: "Engine protection", text: "Engine & gearbox damage from water or oil leakage." },
      { title: "Roadside assistance", text: "24×7 towing, flat-tyre and breakdown help." },
      { title: "NCB protect", text: "Keep your No-Claim Bonus even after a claim." },
      { title: "Return to invoice", text: "Full invoice value on theft or total loss." },
    ],
    promoTitle: "Buying a brand-new car?", promoText: "Save up to ₹40,000* on your first-year insurance. Get a quick quote before you drive out of the showroom.", processTitle: "From quote to claim in 6 steps",
    steps: [
      { title: "Share your details", text: "Name, mobile and car number — or just ask for a callback." },
      { title: "Compare plans", text: "We line up quotes from 50+ insurers for your car." },
      { title: "Choose with advice", text: "Our expert explains the right cover and add-ons." },
      { title: "Pay & get policy", text: "Pay online and receive your policy instantly." },
      { title: "Register a claim", text: "If anything happens, we help you file the claim." },
      { title: "Repair & settle", text: "Cashless repair at a network garage, tracked to payout." },
    ],
    useCases: [
      { title: "New car owners", text: "Zero-dep and return-to-invoice to protect a new car's value." },
      { title: "Older cars", text: "Smart third-party or comprehensive at the right price." },
      { title: "Electric vehicles", text: "Cover tailored for EV batteries and components." },
      { title: "Commercial use", text: "Taxis and commercial cars with the right liability cover." },
      { title: "Lapsed policy", text: "Expired cover? We help with inspection and quick renewal." },
    ],
    reviews: [
      { text: "Got my car insured in one call, everything explained in simple words.", name: "Ramesh K.", city: "Lucknow" },
      { text: "Renewal done in ten minutes and they found me a better price.", name: "Sunita D.", city: "Kanpur" },
      { text: "After a small accident they guided me through the whole cashless claim.", name: "Amit S.", city: "Noida" },
    ],
    why: WHY,
    guides: [{ tag: "Guide", title: "Comprehensive vs third-party explained" }, { tag: "Guide", title: "How to claim your No-Claim Bonus" }, { tag: "Guide", title: "Documents you need to buy & claim" }],
    faq: [
      { q: "What's the difference between third-party and comprehensive?", a: "Third-party only covers damage you cause to others and is mandatory. Comprehensive adds cover for your own car — accidents, theft, fire and calamities." },
      { q: "Should I add zero-depreciation cover?", a: "It removes the depreciation deduction at claim time so you get the full claim. It's especially worth it for new or premium cars." },
      { q: "What is No-Claim Bonus (NCB)?", a: "A discount you earn for every claim-free year, which lowers your renewal premium and can be carried forward when you switch insurers." },
      { q: "My policy has expired — what now?", a: "Renew it right away. Driving uninsured is illegal and your NCB can lapse. We help with inspection and quick renewal." },
      { q: "Any extra charges for using SarkariBima?", a: "No. As a broker you pay the insurer's premium; our advice and claim support are free." },
    ],
  },

  "bike-insurance": {
    slug: "bike-insurance", page: "bike", label: "Bike insurance", crumbParent: "Motor insurance",
    heroEyebrow: "Bike insurance • Uttar Pradesh",
    heroTitle: "Two-wheeler insurance,", heroEm: "quick & easy",
    heroSub: "Insure or renew your bike or scooter in minutes — third-party, comprehensive or long-term, with cashless repairs across UP.",
    stats: [{ value: 50, suffix: "+", label: "Insurers compared" }, { value: 2, suffix: " min", label: "Quick renewal" }, { value: 5000, suffix: "+", label: "Cashless garages" }, { value: 24, suffix: "×7", label: "Claim support" }],
    introHead: "What is bike insurance?",
    introText: "Bike insurance covers your two-wheeler against accidents, theft, fire and third-party liability. Third-party cover is mandatory; comprehensive also protects your own bike. Long-term policies lock your rate for multiple years.",
    introBullets: ["Third-party, comprehensive and multi-year options", "Zero-dep and consumables add-ons available", "Protect and carry forward your No-Claim Bonus"],
    coverage: [
      { title: "Accidental damage", text: "Repairs to your bike after an accident." },
      { title: "Theft & total loss", text: "Payout if your bike is stolen or written off." },
      { title: "Fire & calamities", text: "Fire, flood and natural disasters." },
      { title: "Third-party liability", text: "Damage or injury to a third party." },
      { title: "Zero depreciation", text: "Full claim with no part-depreciation deduction." },
      { title: "Long-term cover", text: "Lock your premium for 2–3 years." },
      { title: "Roadside assistance", text: "On-road help when you break down." },
      { title: "Consumables cover", text: "Oil, nuts and bolts during repair." },
      { title: "NCB protect", text: "Keep your No-Claim Bonus after a claim." },
    ],
    promoTitle: "New bike or scooter?", promoText: "Insure it in under 2 minutes with the right add-ons. Get a quick quote now.", processTitle: "From quote to claim in 6 steps",
    steps: [
      { title: "Share your details", text: "Name, mobile and bike number — or ask for a callback." },
      { title: "Compare plans", text: "Quotes from 50+ insurers for your two-wheeler." },
      { title: "Choose with advice", text: "We explain the right cover and add-ons." },
      { title: "Pay & get policy", text: "Pay online and get your policy instantly." },
      { title: "Register a claim", text: "We help you file the claim if needed." },
      { title: "Repair & settle", text: "Cashless repair, tracked to payout." },
    ],
    useCases: [
      { title: "New two-wheelers", text: "Zero-dep and long-term cover to protect a new bike." },
      { title: "Daily commuters", text: "Affordable comprehensive cover with roadside help." },
      { title: "Electric scooters", text: "Cover tailored for EV two-wheelers." },
      { title: "Lapsed policy", text: "Expired cover? We help renew quickly." },
    ],
    reviews: [
      { text: "Renewed my scooter policy in two minutes, super easy.", name: "Neha T.", city: "Lucknow" },
      { text: "Great price on comprehensive cover and clear advice.", name: "Rahul M.", city: "Agra" },
      { text: "Claim after a fall was handled smoothly.", name: "Vikas P.", city: "Meerut" },
    ],
    why: WHY,
    guides: [{ tag: "Guide", title: "Long-term vs yearly bike insurance" }, { tag: "Guide", title: "Is zero-dep worth it for bikes?" }, { tag: "Guide", title: "Documents for bike insurance & claims" }],
    faq: [
      { q: "Is bike insurance mandatory?", a: "Yes, at least third-party cover is mandatory by law to ride on Indian roads." },
      { q: "What is long-term bike insurance?", a: "A policy that covers you for 2–3 years at once, locking your rate and saving yearly renewals." },
      { q: "Does it cover theft?", a: "Comprehensive cover includes theft and total loss; third-party does not." },
      { q: "Can I keep my NCB?", a: "Yes, with NCB protect or by carrying it forward at renewal." },
      { q: "Any charges for your help?", a: "No — you pay the insurer's premium; our help is free." },
    ],
  },

  "health-insurance": {
    slug: "health-insurance", page: "health", label: "Health insurance", crumbParent: "Health",
    heroEyebrow: "Health insurance • Uttar Pradesh",
    heroTitle: "Health cover for", heroEm: "you & your family",
    heroSub: "Cashless treatment at network hospitals, family and senior-citizen plans, and real help at claim time — compared across 50+ insurers.",
    stats: [{ value: 50, suffix: "+", label: "Insurers compared" }, { value: 12000, suffix: "+", label: "Cashless hospitals" }, { value: 7, suffix: " min", label: "Quote callback" }, { value: 24, suffix: "×7", label: "Claim support" }],
    introHead: "What is health insurance?",
    introText: "Health insurance pays your hospital bills so a medical emergency doesn't become a financial one. Plans cover hospitalization, daycare procedures and more. We help you compare and pick the right sum insured for your family.",
    introBullets: ["Individual, family-floater and senior-citizen plans", "Cashless treatment at network hospitals", "Guidance on the right sum insured and add-ons"],
    coverage: [
      { title: "Hospitalization", text: "Room, ICU, surgery and treatment costs." },
      { title: "Daycare procedures", text: "Treatments that need under 24 hours." },
      { title: "Pre & post care", text: "Costs before and after hospitalization." },
      { title: "Critical illness", text: "Lump-sum cover for major illnesses." },
      { title: "Maternity cover", text: "Delivery and newborn care (selected plans)." },
      { title: "Day-1 accident cover", text: "Accident hospitalization from day one." },
      { title: "Restore benefit", text: "Refills your cover if it runs out in a year." },
      { title: "No-claim bonus", text: "Higher cover for claim-free years." },
      { title: "OPD add-on", text: "Doctor visits and pharmacy (selected plans)." },
    ],
    promoTitle: "Secure your whole family", promoText: "A family-floater plan covers everyone under one sum insured. Get a quick quote for your family.", processTitle: "From quote to claim in 6 steps",
    steps: [
      { title: "Share your details", text: "Family members and ages — or ask for a callback." },
      { title: "Compare plans", text: "Quotes from 50+ insurers for your needs." },
      { title: "Choose with advice", text: "We explain sum insured, waiting periods and add-ons." },
      { title: "Buy the policy", text: "Complete it online with our help." },
      { title: "Register a claim", text: "Cashless or reimbursement — we assist throughout." },
      { title: "Get settled", text: "We follow up with the insurer till payout." },
    ],
    useCases: [
      { title: "Young individuals", text: "Affordable cover with a high sum insured." },
      { title: "Families", text: "One family-floater plan for everyone." },
      { title: "Senior citizens", text: "Plans built for parents and elders." },
      { title: "New parents", text: "Maternity and newborn cover options." },
    ],
    reviews: [
      { text: "Found the right family plan and the cashless claim was smooth.", name: "Pooja V.", city: "Agra" },
      { text: "They explained waiting periods clearly — no surprises.", name: "Sanjay R.", city: "Varanasi" },
      { text: "Great senior-citizen plan for my parents.", name: "Meena G.", city: "Lucknow" },
    ],
    why: WHY,
    guides: [{ tag: "Guide", title: "How much health cover do you need?" }, { tag: "Guide", title: "Family floater vs individual plans" }, { tag: "Guide", title: "Understanding waiting periods" }],
    faq: [
      { q: "What sum insured should I choose?", a: "It depends on your city, family size and hospital costs. We help you pick a sensible cover — often ₹5–10 lakh for a family." },
      { q: "What is a family floater?", a: "One policy and one sum insured shared by your whole family — usually cheaper than separate plans." },
      { q: "Are pre-existing illnesses covered?", a: "Yes, after a waiting period that varies by plan. We'll explain it before you buy." },
      { q: "What is cashless treatment?", a: "At a network hospital the insurer settles the bill directly, so you don't pay upfront." },
      { q: "Any charges for your help?", a: "No — you pay the insurer's premium; our advice and claim help are free." },
    ],
  },

  "life-insurance": {
    slug: "life-insurance", page: "life", label: "Life insurance", crumbParent: "Life",
    heroEyebrow: "Life insurance • Uttar Pradesh",
    heroTitle: "Protect your family's", heroEm: "future",
    heroSub: "Term and life plans that secure your family financially — high cover at a low premium, with honest advice on how much you need.",
    stats: [{ value: 50, suffix: "+", label: "Insurers compared" }, { value: 1, suffix: " Cr+", label: "Cover options" }, { value: 7, suffix: " min", label: "Quote callback" }, { value: 24, suffix: "×7", label: "Support" }],
    introHead: "What is life insurance?",
    introText: "Life insurance pays your family a lump sum if something happens to you, so they stay financially secure. Term insurance gives the highest cover at the lowest premium; other plans add savings or return of premium.",
    introBullets: ["Term, return-of-premium, child and pension plans", "High cover at a low premium", "Honest advice on how much cover you actually need"],
    coverage: [
      { title: "Term insurance", text: "Pure, high cover at a low premium." },
      { title: "Return of premium", text: "Get your premiums back if you outlive the term." },
      { title: "Child plan", text: "Secure your child's education and future." },
      { title: "Pension / retirement", text: "Build a regular income for retirement." },
      { title: "Critical illness rider", text: "Lump sum on diagnosis of a major illness." },
      { title: "Accidental death rider", text: "Extra payout in case of accidental death." },
      { title: "Waiver of premium", text: "Future premiums waived on disability." },
      { title: "Whole-life cover", text: "Protection that lasts up to age 99." },
      { title: "Increasing cover", text: "Cover that grows with your responsibilities." },
    ],
    promoTitle: "How much cover do you need?", promoText: "A simple rule: 10–15× your yearly income, plus loans, minus savings. Talk to us for a personalised number.", processTitle: "From quote to policy in 6 steps",
    steps: [
      { title: "Share your details", text: "Age, income and goals — or ask for a callback." },
      { title: "Compare plans", text: "Quotes from 50+ insurers for your profile." },
      { title: "Choose with advice", text: "We suggest the right cover amount and riders." },
      { title: "Complete the forms", text: "We help with the application and medicals." },
      { title: "Policy issued", text: "Your cover starts once approved." },
      { title: "Ongoing support", text: "We help your family at claim time too." },
    ],
    useCases: [
      { title: "Young earners", text: "Lock a low premium early for high cover." },
      { title: "Breadwinners", text: "Protect dependents who rely on your income." },
      { title: "Loan borrowers", text: "Cover that clears your loans if you're gone." },
      { title: "Parents", text: "Secure your child's education and milestones." },
    ],
    reviews: [
      { text: "They told me exactly how much cover I needed — no upselling.", name: "Arjun S.", city: "Noida" },
      { text: "Bought a 1 crore term plan at a great premium.", name: "Kavita N.", city: "Kanpur" },
      { text: "Clear, honest advice on riders for my family.", name: "Deepak J.", city: "Prayagraj" },
    ],
    why: WHY,
    guides: [{ tag: "Guide", title: "How much term insurance do you need?" }, { tag: "Guide", title: "Term vs return-of-premium" }, { tag: "Guide", title: "Riders worth adding to your policy" }],
    faq: [
      { q: "What is term insurance?", a: "A pure life cover that pays your family a lump sum if you pass away during the term — the most affordable way to get high cover." },
      { q: "How much cover should I take?", a: "A common rule is 10–15× your yearly income plus any loans, minus existing savings. We'll calculate a number for you." },
      { q: "What is return of premium?", a: "A plan that refunds the premiums you paid if you outlive the term — slightly higher premium than pure term." },
      { q: "Should I add riders?", a: "Critical illness and accidental death riders can be valuable. We'll suggest what fits your situation." },
      { q: "Any charges for your help?", a: "No — you pay the insurer's premium; our advice is free." },
    ],
  },

  "travel-insurance": {
    slug: "travel-insurance", page: "travel", label: "Travel insurance", crumbParent: "Travel",
    heroEyebrow: "Travel insurance • Uttar Pradesh",
    heroTitle: "Travel covered,", heroEm: "worry-free",
    heroSub: "Medical emergencies, trip delays, lost baggage and more — single-trip, multi-trip, student and Schengen cover for 150+ countries.",
    stats: [{ value: 150, suffix: "+", label: "Countries covered" }, { value: 50, suffix: "+", label: "Insurers compared" }, { value: 24, suffix: "×7", label: "Overseas assistance" }, { value: 7, suffix: " min", label: "Quote callback" }],
    introHead: "What is travel insurance?",
    introText: "Travel insurance protects you abroad against medical emergencies, trip cancellation or delay, lost baggage and passport loss. It's often required for visas such as Schengen. We help you pick the right cover for your trip.",
    introBullets: ["Single-trip, multi-trip, student and Schengen plans", "Emergency medical cover and evacuation abroad", "Trip delay, cancellation and baggage protection"],
    coverage: [
      { title: "Emergency medical", text: "Hospitalization and treatment abroad." },
      { title: "Medical evacuation", text: "Emergency transport to care or home." },
      { title: "Trip cancellation", text: "Non-refundable costs if your trip is cancelled." },
      { title: "Trip delay", text: "Costs when your trip is delayed." },
      { title: "Baggage loss", text: "Lost, delayed or damaged baggage." },
      { title: "Passport loss", text: "Help and cover for a lost passport abroad." },
      { title: "Personal liability", text: "Accidental damage you cause abroad." },
      { title: "Adventure add-on", text: "Cover for selected adventure activities." },
      { title: "Student cover", text: "Long-stay cover for students abroad." },
    ],
    promoTitle: "Going abroad soon?", promoText: "Get Schengen-compliant cover and travel worry-free. Quick quote in minutes.", processTitle: "From quote to claim in 6 steps",
    steps: [
      { title: "Share trip details", text: "Destination and dates — or ask for a callback." },
      { title: "Compare plans", text: "Quotes from 50+ insurers for your trip." },
      { title: "Choose with advice", text: "We match cover to your destination and visa." },
      { title: "Get your policy", text: "Instant policy, ready for your visa." },
      { title: "Get help abroad", text: "24×7 assistance if something goes wrong." },
      { title: "Claim & settle", text: "We help you file and track your claim." },
    ],
    useCases: [
      { title: "Family holidays", text: "Cover the whole family on one trip." },
      { title: "Business travel", text: "Multi-trip cover for frequent flyers." },
      { title: "Students abroad", text: "Long-stay cover for studies overseas." },
      { title: "Schengen visa", text: "Compliant cover for European travel." },
    ],
    reviews: [
      { text: "Got Schengen cover in minutes for my Europe trip.", name: "Ritika A.", city: "Lucknow" },
      { text: "Baggage delay claim was handled quickly.", name: "Mohit B.", city: "Noida" },
      { text: "Helpful advice on student cover for my son.", name: "Alok D.", city: "Kanpur" },
    ],
    why: WHY,
    guides: [{ tag: "Guide", title: "What Schengen travel insurance needs" }, { tag: "Guide", title: "Single-trip vs multi-trip cover" }, { tag: "Guide", title: "How to claim a baggage delay" }],
    faq: [
      { q: "Is travel insurance mandatory?", a: "For some visas (like Schengen) it's required. Even where it isn't, it protects you against costly emergencies abroad." },
      { q: "What does it cover?", a: "Emergency medical, evacuation, trip delay/cancellation, lost baggage, passport loss and more, depending on the plan." },
      { q: "Single-trip or multi-trip?", a: "Single-trip suits one journey; multi-trip is better value if you travel several times a year." },
      { q: "Can students get long-stay cover?", a: "Yes — dedicated student plans cover long stays abroad for studies." },
      { q: "Any charges for your help?", a: "No — you pay the insurer's premium; our help is free." },
    ],
  },
};

export const PRODUCT_SLUGS = Object.keys(PRODUCTS);
