import type { CustomPage } from "./content";

// Starter drafts the admin can add with one click. Review and edit before publishing;
// have a lawyer check the legal pages. {{phone}} {{email}} {{address}} {{irdai}} are filled from Settings.
export const STARTER_PAGES: CustomPage[] = [
  {
    title: "About Us", slug: "about", menu: "company", published: true,
    desc: "About SarkariBima — a private insurance broker helping families in Uttar Pradesh compare and buy the right insurance.",
    body: `## Who we are
SarkariBima is a private insurance broker serving families and businesses across Uttar Pradesh. We help you compare health, motor, travel, home and life insurance from many insurers, and we stay with you through the claim.

## What we do
- Explain plans in plain language
- Compare quotes from multiple insurers
- Help with renewals, policy changes and claims

## Important
SarkariBima is **not a government body or official government website**. IRDAI registration no: {{irdai}}.

Talk to us on {{phone}} or write to {{email}}.`,
  },
  {
    title: "Contact Us", slug: "contact", menu: "company", published: true,
    desc: "Contact SarkariBima for a free insurance quote or claim support in Uttar Pradesh.",
    body: `## Get in touch
- Phone: {{phone}}
- Email: {{email}}
- Address: {{address}}

Prefer a callback? Fill in the form at the bottom of this page and our team will call you.`,
  },
  {
    title: "Claim Help", slug: "claim-help", menu: "company", published: true,
    desc: "How to file an insurance claim and how SarkariBima helps you through it.",
    body: `## How we help with claims
A claim can feel stressful. Our team guides you from the first call to settlement.

## Steps
- Inform the insurer or us as soon as possible
- Keep your policy number and documents ready
- Our team helps you fill and submit the claim
- We follow up until it is settled

## Documents you may need
- Policy copy and ID proof
- Claim form
- Bills, FIR or discharge summary (depending on the claim)

Call {{phone}} for help with a claim.`,
  },
  {
    title: "Privacy Policy", slug: "privacy-policy", menu: "legal", published: true,
    desc: "How SarkariBima collects, uses and protects your personal information.",
    body: `## Information we collect
When you request a callback or quote we collect your name, mobile number, city and the insurance you are interested in.

## How we use it
We use your details only to contact you about insurance, give quotes and provide support. We do not sell your personal information.

## Sharing
We may share your details with insurers or partners only as needed to provide the service you asked for, or when required by law.

## Security and retention
We take reasonable steps to protect your data and keep it only as long as needed for the purposes above.

## Your choices
You can ask us to correct or delete your information by writing to {{email}}.

*This is a template. Please have it reviewed by a legal professional.*`,
  },
  {
    title: "Terms of Use", slug: "terms", menu: "legal", published: true,
    desc: "Terms of use for the SarkariBima website.",
    body: `## Using this website
The content on this site is for general information and is not a policy document or insurance advice tailored to you. Plan features, premiums and eligibility are decided by the insurers.

## Quotes and premiums
Quotes shown or shared are indicative and may change after the insurer's underwriting.

## Limitation
We are not liable for losses arising from use of the website. Your insurance contract is with the insurer.

Questions? Write to {{email}}.

*This is a template. Please have it reviewed by a legal professional.*`,
  },
  {
    title: "Disclaimer", slug: "disclaimer", menu: "legal", published: true,
    desc: "Important disclaimer — SarkariBima is a private insurance broker, not a government body.",
    body: `## Not a government website
SarkariBima is a **private insurance broker**. It is not a government body and is not affiliated with any government department. IRDAI registration no: {{irdai}}.

## Insurance
Insurance is the subject matter of solicitation. Please read the policy wording and sales brochure carefully before buying.

Registered office: {{address}}`,
  },
];
