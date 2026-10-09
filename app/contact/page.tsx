"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/ui/ContactForm";
import { Phone, MessageSquare, Mail, MapPin, Clock, ArrowRight, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does property verification take?",
    a: "A standard verification, covering title history, gazette cross-check, and litigation search, typically takes 5 to 10 business days depending on the property location and the availability of records from the relevant land registry. Complex or disputed properties may take longer. We will give you an honest timeline before starting, and keep you updated throughout.",
  },
  {
    q: "Do you work with diaspora buyers?",
    a: "Yes. A significant portion of our clients are Nigerian diaspora investors based in the UK, US, Canada, and Europe looking to invest in land or property back home. We handle the on-the-ground due diligence, verification, and transaction management on their behalf, with regular documentation and communication throughout. We can conduct consultations via video call.",
  },
  {
    q: "What areas do you currently operate in?",
    a: "Our primary operational areas are Lagos State, Nasarawa State, Abuja outskirts (FCT), and Kogi State. These are the corridors where we have the deepest land registry relationships, the most transaction data, and on-the-ground team presence. We may be able to assist with inquiries in other states on a case-by-case basis, so contact us to discuss.",
  },
  {
    q: "Can you farm land I already own, even if I didn't buy it from Nimi Kings?",
    a: "Yes. Our agricultural service isn't limited to land purchased through us. Bring us land you already own anywhere in Nigeria, and we can till the soil and manage farming on it as a standalone service. If you bought land from us and it's sitting idle, we can activate it the same way. Contact us with the land's location and size and we'll advise on scope.",
  },
  {
    q: "How do your construction fees work?",
    a: "Our construction fees are structured per project, based on detailed Bills of Quantities agreed and signed before any work begins. There are no open-ended cost estimates. We work to a fixed scope and a defined milestone payment structure, so you always know what you owe and when.",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-[#FAF9F5] text-[#1C1916] min-h-screen">
      {/* 1. HERO */}
      <PageHero
        label="Contact"
        title="Let's talk property."
        description="Whether you are ready to buy, build, or want us to farm land you already own, we respond to every serious inquiry within one business day."
        bgImage="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?auto=format&fit=crop&w=1800&q=90"
      />

      {/* 2. CONTACT LAYOUT SECTION */}
      <section className="py-20 sm:py-24 bg-[#FAF9F5]" aria-label="Contact form and information">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-10 items-start">

            {/* SIDEBAR COLUMN */}
            <motion.aside 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-5" 
              aria-label="Contact information"
            >
              {/* Card 1: Dark Navy Contact Info */}
              <div className="bg-[#0A6033] border border-white/10 rounded-2xl p-8 shadow-sm text-white">
                <h3 className="font-serif-display text-2xl font-normal text-white mb-6">
                  Get in touch
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-[38px] h-[38px] rounded-lg bg-[#C9A84C]/15 border border-[#C9A84C]/25 flex items-center justify-center text-[#C9A84C] shrink-0" aria-hidden="true">
                      <Phone className="w-4 h-4 stroke-[1.5]" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.10em] font-bold text-white/40 mb-1">
                        Call
                      </div>
                      <a href="tel:+2347077203814" className="text-sm font-medium text-white/80 hover:text-[#C9A84C] transition-colors">
                        0707 720 3814
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-[38px] h-[38px] rounded-lg bg-[#C9A84C]/15 border border-[#C9A84C]/25 flex items-center justify-center text-[#C9A84C] shrink-0" aria-hidden="true">
                      <MessageSquare className="w-4 h-4 stroke-[1.5]" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.10em] font-bold text-white/40 mb-1">
                        WhatsApp
                      </div>
                      <a
                        href="https://wa.me/2349049653231"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-white/80 hover:text-[#C9A84C] transition-colors"
                      >
                        0904 965 3231
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-[38px] h-[38px] rounded-lg bg-[#C9A84C]/15 border border-[#C9A84C]/25 flex items-center justify-center text-[#C9A84C] shrink-0" aria-hidden="true">
                      <Mail className="w-4 h-4 stroke-[1.5]" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.10em] font-bold text-white/40 mb-1">
                        Email
                      </div>
                      <a href="mailto:contact@nimikingsltd.com" className="text-sm font-medium text-white/80 hover:text-[#C9A84C] transition-colors">
                        contact@nimikingsltd.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-[38px] h-[38px] rounded-lg bg-[#C9A84C]/15 border border-[#C9A84C]/25 flex items-center justify-center text-[#C9A84C] shrink-0" aria-hidden="true">
                      <MapPin className="w-4 h-4 stroke-[1.5]" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.10em] font-bold text-white/40 mb-1">
                        Primary Office
                      </div>
                      <div className="text-sm font-medium text-white/80">
                        Abuja, FCT
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Quick Links */}
              <div className="bg-white border border-[#E8E4DC] rounded-2xl p-6 shadow-sm">
                <h4 className="text-xs font-bold text-[#6B7280] uppercase tracking-[0.10em] font-sans mb-4">
                  Quick Links
                </h4>
                <ul className="space-y-3" role="list">
                  <li>
                    <Link href="/real-estate" className="group text-sm font-medium text-[#C9A84C] hover:text-[#0A6033] flex items-center gap-2 transition-all">
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                      Browse Available Properties
                    </Link>
                  </li>
                  <li>
                    <Link href="/construction" className="group text-sm font-medium text-[#C9A84C] hover:text-[#0A6033] flex items-center gap-2 transition-all">
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                      Explore Construction Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/agriculture" className="group text-sm font-medium text-[#C9A84C] hover:text-[#0A6033] flex items-center gap-2 transition-all">
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                      Explore Agricultural Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="group text-sm font-medium text-[#C9A84C] hover:text-[#0A6033] flex items-center gap-2 transition-all">
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                      Learn About Our Team
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Card 3: Response Time */}
              <div className="bg-[#0A6033] rounded-2xl p-6 shadow-sm flex items-start gap-4 text-white">
                <div className="text-[#C9A84C] shrink-0 mt-0.5" aria-hidden="true">
                  <Clock className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.10em] text-white/40 mb-1">
                    We respond within
                  </div>
                  <div className="font-serif-display text-2xl font-normal text-white tracking-tight mb-2">
                    1 business day
                  </div>
                  <div className="text-xs text-white/45 leading-[1.65]">
                    All serious property inquiries receive a personal response from our team, not a bot, not an auto-responder.
                  </div>
                </div>
              </div>
            </motion.aside>

            {/* FORM COLUMN */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-white border border-[#E8E4DC] rounded-2xl p-8 sm:p-10 shadow-sm"
            >
              <div className="mb-8">
                <h2 className="font-serif-display text-3xl font-normal text-[#1C1916] mb-3">
                  Send us your inquiry
                </h2>
                <p className="text-sm text-[#5A5651] leading-[1.7]">
                  Fill in the details below. The more context you provide, the more precisely we can match you with the right service and team member.
                </p>
              </div>

              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FAQ SECTION */}
      <section className="py-20 sm:py-24 bg-white border-t border-[#E8E4DC]" aria-label="Frequently asked questions">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-[680px] mx-auto mb-16"
          >
            <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
              FAQ
            </span>
            <h2 className="section-title text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-[#1C1916] font-serif-display leading-[1.15] tracking-[-0.02em]">
              Common questions.
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <motion.details
                key={faq.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group border border-[#E8E4DC] rounded-2xl overflow-hidden bg-[#FAF9F5] transition-colors"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer text-base font-bold text-[#1C1916] list-none select-none">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-[#C9A84C] transition-transform duration-300 group-open:rotate-180 shrink-0" />
                </summary>
                <div className="px-6 pb-6 text-sm text-[#5A5651] leading-[1.82] border-t border-[#E8E4DC]/60 pt-4">
                  <p>{faq.a}</p>
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
