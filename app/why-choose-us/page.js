'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import {
  Building2,
  ShieldCheck,
  Layers,
  FileCheck2,
  HeartPulse,
  ArrowRight,
  ArrowUpRight,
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

const servicesData = [
  {
    id: 'onboarding-support',
    number: '01',
    shortLabel: 'Hospital Empanelment & Onboarding',
    title: 'Providing Onboarding Support System to Hospitals',
    icon: Building2,
    paragraphs: [
      'In today’s healthcare landscape, patients aren\'t just looking for exceptional doctors—they are actively seeking the "Cashless Facility Available" sign. Getting onboarded with the General Insurance Council (GIC) network, Central Government Health Scheme (CGHS), Employees’ State Insurance Corporation (ESIC) and Scheme (ESIS), Pradhan Mantri Jan Arogya Yojna (PMJAY) is an absolute necessity for growing your hospital\'s footprint. However, the path to empanelment often feels like an endless maze of complex paperwork, strict registry codes, and frustrating delays.',
      'At Mediastris Healthcare LLP, we believe your administrative team should be focused on supporting patient care, not endlessly chasing application statuses. Our On boarding Advisory and consultancy expertise takes the wheel, turning a complicated procedural hurdle into a smooth, successful, and swift endeavour.',
    ],
    highlights: [
      { code: 'GIC', name: 'General Insurance Council Network' },
      { code: 'CGHS', name: 'Central Government Health Scheme' },
      { code: 'ESIC / ESIS', name: 'Employees’ State Insurance Corporation & Scheme' },
      { code: 'PMJAY', name: 'Pradhan Mantri Jan Arogya Yojna' },
    ],
  },
  {
    id: 'insurance-support',
    number: '02',
    shortLabel: 'Insurance Operations Desk',
    title: 'Insurance Support System to Hospitals',
    icon: ShieldCheck,
    paragraphs: [
      'At Mediastris, our Insurance Operations Desk acts as a bridge between patients, hospital staff, and insurance partners (TPAs) to make healthcare completely stress-free. We streamline the entire claims journey from the moment of admission—fast-tracking pre-authorization approvals, minimizing claim rejections, eliminate long discharge delays, protect the hospital\'s financial health, and ensure your patients experience smooth, seamless cashless care when they need it most. Our largest department manages insurance desk operations, empanelment processes, TPA relationships, and claim lifecycle management for client institutions across India.',
    ],
    focusAreas: [
      'Pre-authorization approvals from admission',
      'TPA relationships & coordination',
      'Minimizing claim rejections & discharge delays',
      'End-to-end claim lifecycle management across India',
    ],
  },
  {
    id: 'hospital-operations',
    number: '03',
    shortLabel: 'Operations & Administration',
    title: 'Hospital Operations and Administration Support System to Hospitals',
    icon: Layers,
    paragraphs: [
      'Our Hospital Administration services optimize your day-to-day operations to create a seamless, well-structured environment for both staff and patients. Our experts provide end-to-end guidance in organizational design, tailored HR systems, patient flow management, facility management, and regulatory registration support. By redesigning administrative workflows and removing operational friction, we ensure your healthcare facility runs like clockwork—improving bed turnaround times, reducing burnout among healthcare professionals, and allowing your leadership team to focus on strategic growth and clinical excellence.',
    ],
    focusAreas: [
      'Organizational design & tailored HR systems',
      'Patient flow & bed turnaround optimization',
      'Facility management & workflow redesign',
      'Regulatory registration support',
    ],
  },
  {
    id: 'claims-advisory',
    number: '04',
    shortLabel: 'Claims & Denial Resolution',
    title: 'Healthcare Claims and Advisory Solution Support System to Hospitals',
    icon: FileCheck2,
    paragraphs: [
      'Receiving a medical bill is stressful enough. Seeing "Claim Denied" stamped across it is downright exhausting. You pay your premiums, you play by the rules, and yet, when you need support the most, you find yourself trapped in a maze of paperwork and fine print.',
      'We believe your energy belongs to your recovery—not to fighting with insurance adjusters. Our Claim Rejections Management team steps in as your dedicated shield, turning frustrating bureaucratic roadblocks into successful resolutions.',
    ],
    subheading: 'Your Advocates in the Insurance Maze',
    subtext:
      'A rejected claim is rarely the end of the road; more often, it is simply a request for better documentation or the result of a coding error. We take the heavy lifting off your shoulders, using our insider knowledge of the insurance industry to challenge unfair denials and fight for the coverage you rightfully deserve.',
    stepsHeading: 'How we turn things around:',
    steps: [
      {
        title: 'Decoding the Denial',
        text: 'We cut through the confusing jargon to pinpoint the exact reason your claim was bounced—whether it is a missing signature, a billing code mismatch, or a dispute over "medical necessity."',
      },
      {
        title: 'Building a Bulletproof Appeal',
        text: 'Our experts work directly with your medical team to gather the precise clinical notes, records, and evidence required to build an undeniable case.',
      },
      {
        title: 'Relentless Follow-Up',
        text: 'We wait on hold, navigate the automated phone menus, and handle the endless email chains so you don\'t have to.',
      },
      {
        title: 'Maximizing Your Return',
        text: 'We don\'t just aim to get the claim paid; we ensure you aren\'t stuck paying out-of-pocket for covered expenses due to technicalities.',
      },
    ],
    quote:
      '"A denied claim isn\'t a final verdict—it is just the beginning of the negotiation. Let us do the talking."',
  },
  {
    id: 'home-healthcare',
    number: '05',
    shortLabel: 'Post-Acute & Home Care',
    title: 'Home Healthcare',
    icon: HeartPulse,
    paragraphs: [
      'At Mediastris Healthcare, we believe that quality healthcare should extend beyond the boundaries of a hospital. As healthcare continues to evolve, home healthcare has emerged as an essential component of patient-centric care, offering patients the opportunity to recover in familiar surroundings while remaining connected to professional medical support.',
      'We partner with hospitals, nursing homes, and healthcare institutions to establish, strengthen, and scale their home healthcare services through comprehensive clinical, operational, administrative, and insurance management support.',
    ],
    focusAreas: [
      'Clinical & operational program setup',
      'Administrative workflow integration',
      'Home healthcare insurance management support',
      'Scaling for hospitals, nursing homes & institutions',
    ],
  },
];

const valueAddsData = [
  {
    title: "Faster Pre-Authorization & Discharge TAT",
    description:
      "Streamlined checklists and payer coordination to reduce patient wait times and free up hospital beds faster.",
  },
  {
    title: "Pre-Discharge Policy Decoding",
    description:
      "Granular policy decoding and proactive guidance for hospitals on financial impact prior to patient discharge.",
  },
  {
    title: "First-Pass Speedy Approvals",
    description:
      "Structured documentation protocols assuring rapid approvals with zero or minimal valid payer queries.",
  },
  {
    title: "Claim Denial & Deduction Minimization",
    description:
      "Pre-submission clinical and policy audits to prevent short-payments and eliminate revenue leakage.",
  },
  {
    title: "Regulatory & IRDAI Compliance Readiness",
    description:
      "Full alignment with evolving IRDAI norms, NABH guidelines, and National Health Claims Exchange (NHCX) standards.",
  },
  {
    title: "Dedicated Escalation & Query Resolution Desk",
    description:
      "Specialist support for responding to complex insurer queries and contesting unjustified deductions.",
  },
  {
    title: "Working Capital & Revenue Cycle Optimization",
    description:
      "Structured aging-receivables tracking to accelerate payer settlements and strengthen hospital cash flow.",
  },
  {
    title: "Post-Settlement Revenue Protection",
    description:
      "Safeguarding hospital revenue with zero-to-minimal post-settlement audit recoveries and clawbacks.",
  },
];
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

export default function WhyChooseUsPage() {
  return (



<div className='bg-[#F3EFE6] pt-30'>

<section
        id={servicesData[2].id}
        className="w-screen scroll-mt-24 py-24 sm:py-32 px-6 lg:px-12 bg-[#F3EFE6] border-b border-[#0D1B2A]/12 text-[#0D1B2A]"
        >
        <div className="max-w-7xl mx-auto">
          <Reveal className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#B8924A]">
                  03
                </span>
                <span className="w-8 h-[1px] bg-[#B8924A]" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#526071]">
                  {servicesData[2].shortLabel}
                </span>
              </div>

              <h2
                className={`${serif} text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.14] text-[#0D1B2A]`}
                >
                {servicesData[2].title}
              </h2>

              <div className="mt-8 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6B29]">
                <Layers className="w-4 h-4 text-[#B8924A] stroke-[1.75]" />
                <span>Workflow &amp; Facility Administration</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {servicesData[2].paragraphs.map((paragraph, idx) => (
                  <p
                  key={idx}
                  className="text-[#4A5568] text-base sm:text-lg leading-relaxed"
                  >
                  {paragraph}
                </p>
              ))}

              <ul className="pt-4 border-t border-[#0D1B2A]/15 grid sm:grid-cols-2 gap-4">
                {servicesData[2].focusAreas.map((item) => (
                    <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#0D1B2A] font-medium"
                    >
                    <span className="mt-2 w-1.5 h-1.5 bg-[#B8924A] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section
      id="key-value-adds"
      className="w-screen scroll-mt-24 py-24 sm:py-32 px-6 lg:px-12 bg-[#0D1B2A] border-b border-[#F3EFE6]/12 text-[#F3EFE6]"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#B8924A]">
                04
              </span>
              <span className="w-8 h-[1px] bg-[#B8924A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A0AEC0]">
                Strategic Impact
              </span>
            </div>

            <h2
              className={`${serif} text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.14] text-[#F3EFE6]`}
            >
              Key Value Adds &amp; Proven Advantages
            </h2>

            <p className="mt-6 text-[#CBD5E1] text-base sm:text-lg leading-relaxed">
              Measurable operational and financial safeguards built to protect
              hospital margins, accelerate turnaround times, and ensure
              end-to-end regulatory compliance.
            </p>

            <div className="mt-8 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF6A]">
              <ShieldCheck className="w-4 h-4 text-[#B8924A] stroke-[1.75]" />
              <span>Revenue Integrity &amp; Clinical Governance</span>
            </div>
          </div>

          {/* Right Column: 2-Column Editorial Grid */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10 border-t border-[#F3EFE6]/15 pt-8">
              {valueAddsData.map((item, idx) => (
                <div
                  key={item.title}
                  className="group relative pl-5 border-l border-[#F3EFE6]/15 hover:border-[#B8924A] transition-colors duration-300"
                >
                  <span className="block text-[11px] font-semibold tracking-[0.2em] text-[#B8924A] mb-2">
                    0{idx + 1}
                  </span>

                  <h3
                    className={`${serif} text-lg sm:text-xl font-semibold text-[#F3EFE6] leading-snug mb-2.5`}
                  >
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#A0AEC0] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
                </div>
  )
}