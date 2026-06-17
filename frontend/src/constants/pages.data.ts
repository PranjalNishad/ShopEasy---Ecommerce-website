/**
 * Static content pages (footer About/Help/Policy links). Add or edit a page by
 * editing this map — a single `/[slug]` route renders title + body from here.
 * `body` is an array of paragraphs. Keys are the URL slug (e.g. "/about").
 */
import { SITE } from "@/config/site";

export interface SitePage {
  title: string;
  /** Short lead line under the heading. */
  intro: string;
  /** Body paragraphs. */
  body: string[];
}

export const SITE_PAGES: Record<string, SitePage> = {
  contact: {
    title: "Contact Us",
    intro: "We're here to help — reach out any time.",
    body: [
      "Questions about an order, a product, or your account? Email support@shopeasy.com and our team replies within one business day.",
      "For press or partnership enquiries, use the Press page. For returns, see Cancellation & Returns.",
      "ShopEasy HQ, Bengaluru, India — Mon–Sat, 9am to 7pm IST.",
    ],
  },
  about: {
    title: "About Us",
    intro: `${SITE.name} — ${SITE.tagline}.`,
    body: [
      `${SITE.name} is an online store built to make quality products affordable and easy to find. We curate electronics, fashion, and jewelry from trusted suppliers and pass the savings to you.`,
      "Our mission is a fast, honest shopping experience: clear prices, secure checkout, and friendly support.",
      "Founded in 2024, we now serve thousands of happy customers across the country.",
    ],
  },
  careers: {
    title: "Careers",
    intro: "Build the future of shopping with us.",
    body: [
      `${SITE.name} is growing. We hire across engineering, design, operations, and support.`,
      "We value ownership, curiosity, and a bias for action. Remote-friendly with flexible hours.",
      "No open roles match you right now? Send your résumé to careers@shopeasy.com and we'll keep it on file.",
    ],
  },
  stories: {
    title: "Stories",
    intro: "Customer stories and behind-the-scenes from the team.",
    body: [
      "Read how shoppers use ShopEasy to find the right gear, and how our team builds the store.",
      "New stories are published every month. Check back soon.",
    ],
  },
  press: {
    title: "Press",
    intro: "Media resources and contact.",
    body: [
      `For interviews, brand assets, or media enquiries about ${SITE.name}, email press@shopeasy.com.`,
      "We aim to respond to all press requests within two business days.",
    ],
  },
  payments: {
    title: "Payments",
    intro: "Pay your way, securely.",
    body: [
      "We accept Visa, Mastercard, American Express, and UPI. All payments are processed over an encrypted, PCI-compliant connection.",
      "Your card details are never stored on our servers.",
      "Charged twice or see an issue? Contact support and we'll resolve it quickly.",
    ],
  },
  shipping: {
    title: "Shipping",
    intro: "Fast, tracked delivery.",
    body: [
      "Orders are dispatched within 24 hours on business days. Standard delivery arrives in 3–5 business days.",
      "Free shipping applies to every order. You'll receive a tracking link by email once your order ships.",
    ],
  },
  "cancellation-returns": {
    title: "Cancellation & Returns",
    intro: "Changed your mind? No problem.",
    body: [
      "Cancel any order before it ships from your Orders page at no charge.",
      "Once delivered, you have 30 days to return most items in their original condition for a full refund.",
      "Start a return by contacting support — refunds are issued to your original payment method within 5–7 business days.",
    ],
  },
  faq: {
    title: "FAQ",
    intro: "Quick answers to common questions.",
    body: [
      "How do I track my order? Open your Orders page for a live status and tracking link.",
      "What is your return window? 30 days from delivery on most items.",
      "Do you ship internationally? Not yet — we currently ship within the country only.",
      "How do I contact support? Email support@shopeasy.com or use the Contact page.",
    ],
  },
  "return-policy": {
    title: "Return Policy",
    intro: "Our full return terms.",
    body: [
      "Most items can be returned within 30 days of delivery, provided they are unused and in original packaging.",
      "Some items (perishables, personalized goods, intimate apparel) are non-returnable for hygiene and safety reasons.",
      "Refunds are processed to the original payment method within 5–7 business days of us receiving the returned item.",
    ],
  },
  terms: {
    title: "Terms of Use",
    intro: "The rules for using our site.",
    body: [
      `By using ${SITE.name}, you agree to these terms. You must be 18 or older, or have guardian consent, to place an order.`,
      "Prices and availability can change without notice. We reserve the right to refuse or cancel any order.",
      "All content on this site is owned by ShopEasy or its licensors and may not be reused without permission.",
    ],
  },
  security: {
    title: "Security",
    intro: "How we keep your data safe.",
    body: [
      "All traffic is encrypted with 256-bit SSL. Passwords are hashed and never stored in plain text.",
      "Payments are handled by PCI-compliant processors; we never see or store your full card number.",
      "Spotted a vulnerability? Email security@shopeasy.com — we appreciate responsible disclosure.",
    ],
  },
  privacy: {
    title: "Privacy",
    intro: "Your data, your control.",
    body: [
      `${SITE.name} collects only the data needed to process orders and improve your experience.`,
      "We never sell your personal information. You can request a copy or deletion of your data at any time.",
      "For privacy questions, email privacy@shopeasy.com.",
    ],
  },
};
