'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import {
  Mail,
  Phone,
  MapPin,
  Building2,
  ShieldCheck,
  UserCheck,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const serif = cormorant.className;
const sans = jakarta.className;

/* Shared focus ring matching the refined champagne gold accent */
const focus =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8924A]';

const contactChannels = [
  {
    number: '01',
    title: 'General enquiries',
    description:
      'Questions about Mediastris Healthcare LLP, our consulting scope, or where to direct a specific request.',
    email: '[General Email Placeholder — Add in Config]',
    phone: '[General Phone Placeholder — Add in Config]',
    icon: Mail,
  },
  {
    number: '02',
    title: 'Hospital partnerships',
    description:
      'Empanelment (GIC, CGHS, ESIC/ESIS, PMJAY), hospital operations, NABH quality systems, home healthcare, and medico-legal advisory.',
    email: '[Hospitals Email Placeholder — Add in Config]',
    phone: '[Hospitals Phone Placeholder — Add in Config]',
    icon: Building2,
  },
  {
    number: '03',
    title: 'Insurance and claim assistance',
    description:
      'Insurance desk coordination, pre-authorizations, TPA workflows, and rejected claim appeal reviews.',
    email: '[Claims Desk Email Placeholder — Add in Config]',
    phone: '[Claims Desk Phone Placeholder — Add in Config]',
    icon: ShieldCheck,
  },
  {
    number: '04',
    title: 'Patient support',
    description:
      'Guidance for patients and families navigating claim denials, paperwork gaps, or cashless settlement queries.',
    email: '[Patient Support Email Placeholder — Add in Config]',
    phone: '[Patient Support Phone Placeholder — Add in Config]',
    icon: UserCheck,
  },
];

const whyContactPoints = [
  {
    step: '01',
    title: 'Hospital Insurance Expertise',
    text: 'Practical experience across insurance desks, pre-authorizations, TPA coordination, and network empanelment.',
  },
  {
    step: '02',
    title: 'Claim Management & Appeals',
    text: 'Structured review of rejected claims—pinpointing coding, documentation, or clinical gaps and pursuing resolution.',
  },
  {
    step: '03',
    title: 'Hospital Operations & Quality',
    text: 'Support spanning day-to-day hospital administration, SOPs, NABH readiness, home healthcare, and medico-legal compliance.',
  },
  {
    step: '04',
    title: 'Patient-Centric Assistance',
    text: 'Clear, grounded guidance so patients and families are not left carrying avoidable out-of-pocket costs over paperwork.',
  },
];

const serviceAreas = [
  { city: 'Mumbai', region: 'Maharashtra' },
  { city: 'Palghar', region: 'Maharashtra' },
  { city: 'Dahanu', region: 'Maharashtra' },
  { city: 'Surat', region: 'Gujarat' },
  { city: 'Bhopal', region: 'Madhya Pradesh' },
  { city: 'Indore', region: 'Madhya Pradesh' },
];

// Replace with your WhatsApp number in international format without '+' or spaces, e.g. '919876543210'
const WHATSAPP_NUMBER = '[WhatsApp Number Placeholder — Add in Config]';
const WHATSAPP_DEFAULT_MESSAGE = encodeURIComponent(
  'Hello Mediastris Healthcare LLP, I would like to connect regarding an inquiry.'
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_DEFAULT_MESSAGE}`;

/* Subtle viewport reveal wrapper — restrained, editorial motion */
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function ContactPage() {
  return (
    <div
      className={`pt-20 ${sans} w-full bg-[#FAF8F4] text-[#0D1B2A] antialiased selection:bg-[#B8924A]/20 selection:text-[#0D1B2A]`}
    >
      {/* =====================================================================
          2. CONTACT INFORMATION — Dedicated Desk Channels (Typographic Layout)
         ===================================================================== */}
      <section className="py-24 sm:py-32 px-6 lg:px-12 bg-[#F3EFE6] border-b border-[#0D1B2A]/10 text-[#0D1B2A]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end pb-14">
            <div className="lg:col-span-7">
              <div className="w-10 h-[2px] bg-[#B8924A] mb-6" />
              <h2
                className={`${serif} text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.14] text-[#0D1B2A]`}
              >
                Reach the right desk directly
              </h2>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#0D1B2A]/20">
              {contactChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <article
                    key={channel.title}
                    className="group p-8 sm:p-10 border-r border-b border-[#0D1B2A]/20 bg-[#FAF8F4] hover:bg-[#F3EFE6] transition-colors duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <span className="text-xs font-semibold tracking-[0.2em] text-[#B8924A]">
                          {channel.number}
                        </span>
                        <Icon className="w-5 h-5 text-[#B8924A] stroke-[1.5]" />
                      </div>

                      <h3
                        className={`${serif} text-2xl sm:text-[1.75rem] font-semibold text-[#0D1B2A] leading-snug`}
                      >
                        {channel.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-[#4A5568] leading-relaxed">
                        {channel.description}
                      </p>
                    </div>

                    <dl className="mt-7 pt-5 border-t border-[#0D1B2A]/15 space-y-2.5 text-sm">
                      <div className="flex items-start gap-3">
                        <Mail className="w-4 h-4 text-[#8E6B29] shrink-0 mt-0.5 stroke-[1.75]" />
                        <dt className="sr-only">Email</dt>
                        <dd className="font-medium text-[#0D1B2A] break-all">
                          {channel.email}
                        </dd>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="w-4 h-4 text-[#8E6B29] shrink-0 mt-0.5 stroke-[1.75]" />
                        <dt className="sr-only">Phone</dt>
                        <dd className="font-medium text-[#0D1B2A]">{channel.phone}</dd>
                      </div>
                    </dl>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          3. SEND US A MESSAGE — Direct WhatsApp Contact Option
         ===================================================================== */}
      <section className="py-24 sm:py-32 px-6 lg:px-12 bg-[#FAF8F4] border-b border-[#0D1B2A]/12 text-[#0D1B2A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Sticky Editorial Guidance */}
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="w-10 h-[2px] bg-[#B8924A] mb-6" />
              <h2
                className={`${serif} text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.14] text-[#0D1B2A]`}
              >
                Send us a message
              </h2>
              <p className="mt-5 text-[#4A5568] text-base leading-relaxed">
                Share a brief overview of your hospital&apos;s operational or empanelment needs, or tell us about an insurance claim or appeal you need assistance with.
              </p>
            </Reveal>

            {/* Right Column: WhatsApp Contact Option */}
            <Reveal delay={100} className="lg:col-span-7">
              <div className="bg-[#F3EFE6] border border-[#0D1B2A]/15 p-7 sm:p-10 lg:p-12 space-y-6">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-[#8E6B29] stroke-[1.75]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6B29]">
                    Direct Messaging
                  </span>
                </div>

                <h3
                  className={`${serif} text-2xl sm:text-[1.85rem] font-semibold text-[#0D1B2A] leading-snug`}
                >
                  Chat with us on WhatsApp
                </h3>

                <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                  Start a direct conversation on WhatsApp for hospital partnerships, insurance desk support, claim appeal queries, or patient assistance.
                </p>

                <p className="text-xs font-medium text-[#526071]">
                  WhatsApp Number: <span className="text-[#0D1B2A]">{WHATSAPP_NUMBER}</span>
                </p>

                <div className="pt-2">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center justify-center gap-3 bg-[#B8924A] hover:bg-[#C9A35B] text-[#0D1B2A] font-semibold py-4 px-8 text-sm tracking-wide transition-all duration-300 ${focus}`}
                  >
                    <MessageCircle className="w-4 h-4 stroke-[2]" />
                    <span>Chat on WhatsApp</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. LOCATION / SERVICE AREAS — Editorial Ledger Across Six Cities
         ===================================================================== */}
      <section className="py-24 sm:py-32 px-6 lg:px-12 bg-[#FAF8F4] border-b border-[#0D1B2A]/12 text-[#0D1B2A]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="w-10 h-[2px] bg-[#B8924A] mb-6" />
              <h2
                className={`${serif} text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.14] text-[#0D1B2A]`}
              >
                Where we work
              </h2>
              <p className="mt-5 text-[#4A5568] text-base leading-relaxed">
                Our consulting and operational network spans six cities across western and central India. Office address details can be added once confirmed for your public listing.
              </p>
              <div className="mt-6 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6B29]">
                <MapPin className="w-4 h-4 text-[#B8924A] stroke-[1.75]" />
                <span>[Office Address Placeholder — Add in Config]</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#0D1B2A]/20">
                {serviceAreas.map((area, idx) => (
                  <div
                    key={area.city}
                    className="group p-7 sm:p-8 border-r border-b border-[#0D1B2A]/20 bg-[#FAF8F4] hover:bg-[#F3EFE6] transition-colors duration-300 flex flex-col justify-between min-h-[150px]"
                  >
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#B8924A]">
                      0{idx + 1}
                    </span>
                    <div className="mt-6">
                      <dt className={`${serif} text-2xl sm:text-3xl font-semibold text-[#0D1B2A]`}>
                        {area.city}
                      </dt>
                      <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-[#526071]">
                        {area.region}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}