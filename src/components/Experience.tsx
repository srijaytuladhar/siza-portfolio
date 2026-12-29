"use client";

import React, { useState } from 'react';
import PixelBorder from './PixelBorder';
import FonepayLogo from './FonepayLogo';

const groups = [
    {
        title: 'Platform & architecture',
        points: [
            'Design and run Java, Spring Boot, Kafka and Redis microservices on Docker and Kubernetes: more than 1 million transactions daily at sub-50 ms latency.',
            'Build Java, Spring Boot and Angular services and REST APIs serving 10,000+ concurrent users.',
            'Built core platform components, the Merchant Module, the Acquirer Portal and APIs for the mobile app.',
            'Used Spring WebFlux in production while migrating a legacy synchronous payment architecture to an asynchronous one.',
            'Work with Kafka partitioning, consumer groups, message replay and schema management.',
            'Used MongoDB in Fonepay Analytics for fast reads, writes and caching to show analytics.',
            'Delivered 15+ major payment features.'
        ]
    },
    {
        title: 'Payments & settlement',
        points: [
            'Led the integration of cross-border payments and the Unified Payments Interface (UPI) in Nepal.',
            'Integrate payment flows (UPI, UnionPay, Alipay, WeChat Pay, cross-border, QR, IBFT, IWFT, NFC) with 52+ partner banks.',
            'Built settlement and reconciliation jobs for the payment network.',
            'Keep issuing and acquiring sides consistent over ISO 8583 using outbox and saga patterns and idempotent writes.',
            'Worked on reporting for issuers, acquirers, banks and merchants.',
            'Worked on a dispute management project covering issuing and acquiring disputes.'
        ]
    },
    {
        title: 'Bank APIs, QR & NFC',
        points: [
            'Created OpenAPI specifications for banks in Nepal that consume the Fonepay API.',
            'Did API integrations and created webhooks for those banks, and helped deploy UAT and maintain the sandbox environment to ease client integration.',
            'Worked with the EMVCo QR specification for QR parsing.',
            'Worked on NFC APIs for pull payments, used by POS machines.',
            'Built an NFC SDK that third-party merchants use for POS integration.'
        ]
    },
    {
        title: 'Reliability & performance',
        points: [
            'Cut downtime by 30% with Prometheus and Grafana alerting and incident automation.',
            'Cut latency by 40% by tuning queries and APIs.',
            'Raised system stability by 25%, with 99.9% platform availability.'
        ]
    },
    {
        title: 'Security & compliance',
        points: [
            'Applied SSL/TLS, tokenisation and HSM-based cryptography to meet PCI-DSS compliance.',
            'Took part in PCI-DSS compliance audits.'
        ]
    },
    {
        title: 'Leadership & fraud detection',
        points: [
            'Lead a team of 5 engineers, 3 QA, 1 business analyst and 1 project coordinator since 2024.',
            'As team lead, look after core modules (international payments, QR switch and charge modules) that handle high traffic, covering idempotency and uptime.',
            'Currently leading fraud detection work, and learning LLM tools and integrations.',
            'Researched the use of large language models for fraud detection.',
            'Mentored junior engineers and trainees.',
            'Practise test-driven development, sprint planning and design reviews.'
        ]
    }
];

const stats = [
    { value: '<50ms', label: 'Latency' },
    { value: '52+', label: 'Partner banks' },
    { value: '30%', label: 'Less downtime' },
    { value: '15+', label: 'Major features' }
];

const stack = ['Java', 'Spring Boot', 'Kafka', 'Redis', 'Angular', 'Docker', 'Kubernetes', 'ISO 8583'];

// The pixel font is hard to read in long text, so the points use the sans font.
const readable = 'font-[family-name:var(--font-geist-sans)]';

const Experience = () => {
    const [active, setActive] = useState(0);

    return (
        <section id="experience" className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-xl sm:text-3xl mb-12 text-center text-retro-green break-all">&lt;EXPERIENCE /&gt;</h2>
                <div data-reveal>
                    <PixelBorder variant="green" className="bg-retro-black/90 p-0">
                        <div className="p-5 md:p-8 border-b-4 border-retro-green/30">
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                                <FonepayLogo className="w-28 md:w-36 h-auto" />
                                <span className="text-[9px] md:text-[10px] text-retro-yellow border-2 border-retro-yellow px-3 py-2">
                                    MAY 2021 – PRESENT
                                </span>
                            </div>
                            <h3 className="text-base md:text-xl text-retro-green mb-3 leading-relaxed">FULL STACK ENGINEER</h3>
                            <p className={`${readable} text-sm md:text-base text-foreground leading-relaxed`}>
                                Site Reliability Engineering Team · Fonepay Pvt. Ltd., Nepal&apos;s national payment network · Lalitpur, Nepal
                            </p>
                            <ul className="flex flex-wrap gap-2 mt-4">
                                {stack.map((item) => (
                                    <li key={item} className={`${readable} text-xs text-foreground border border-retro-green/40 bg-retro-green/10 px-2 py-1`}>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <dl className="grid grid-cols-2 md:grid-cols-4 gap-1 bg-retro-green/30 border-b-4 border-retro-green/30">
                            {stats.map((stat) => (
                                <div key={stat.label} className="bg-retro-black flex flex-col-reverse items-center text-center gap-2 px-2 py-4">
                                    <dt className={`${readable} text-xs text-foreground/70`}>{stat.label}</dt>
                                    <dd className="text-base md:text-xl text-retro-green">{stat.value}</dd>
                                </div>
                            ))}
                        </dl>

                        <div className="md:grid md:grid-cols-[18rem_1fr]">
                            <div className="grid grid-cols-2 md:flex md:flex-col gap-2 p-3 md:p-5 border-b-4 md:border-b-0 md:border-r-4 border-retro-green/30">
                                {groups.map((group, index) => (
                                    <button
                                        key={group.title}
                                        type="button"
                                        aria-pressed={active === index}
                                        onClick={() => setActive(index)}
                                        className={`flex items-center gap-2 text-left text-[9px] md:text-[10px] leading-relaxed px-3 py-3 border-2 cursor-pointer transition-colors ${
                                            active === index
                                                ? 'border-retro-green bg-retro-green text-retro-black'
                                                : 'border-retro-green/20 text-foreground hover:border-retro-green hover:text-retro-green'
                                        }`}
                                    >
                                        <span aria-hidden className={`hidden md:inline ${active === index ? '' : 'invisible'}`}>▶</span>
                                        {group.title.toUpperCase()}
                                    </button>
                                ))}
                            </div>

                            {/* Panels share one grid cell, so the card keeps the height of the longest. */}
                            <div className="grid p-5 md:p-8">
                                {groups.map((group, index) => (
                                    <div key={group.title} className={`col-start-1 row-start-1 ${active === index ? '' : 'invisible'}`}>
                                        <h4 className="text-[11px] md:text-sm text-retro-yellow mb-5 leading-relaxed">{group.title.toUpperCase()}</h4>
                                        <ul className={`${readable} text-sm md:text-[15px] text-foreground leading-relaxed space-y-3`}>
                                            {group.points.map((point) => (
                                                <li key={point} className="flex gap-3">
                                                    <span aria-hidden className="w-2 h-2 mt-2 bg-retro-green flex-shrink-0" />
                                                    <span className="min-w-0">{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </PixelBorder>
                </div>
            </div>
        </section>
    );
};

export default Experience;
