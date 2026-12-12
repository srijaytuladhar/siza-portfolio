"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import PixelBorder from './PixelBorder';
import RetroButton from './RetroButton';
import { Download } from 'lucide-react';

const Hero = () => {
    // null until the first swap, so nothing glitches on page load
    const [real, setReal] = useState<boolean | null>(null);
    const layer = (shown: boolean) => {
        if (real === null) return shown ? '' : 'opacity-0';
        return shown ? 'glitch-in z-10' : 'glitch-out';
    };

    useEffect(() => {
        const timer = setInterval(() => setReal((current) => !current), 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="hero" className="py-12 md:py-20 px-4 overflow-hidden">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
                <div className="flex-1 flex justify-center w-full">
                    <div className="avatar-float relative w-56 h-56 md:w-80 md:h-80">
                        <PixelBorder variant="white" className="p-0 overflow-hidden w-full h-full border-foreground shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                            <div className="absolute inset-0">
                                <span className={`absolute inset-0 ${layer(!real)}`}>
                                    <Image
                                        src="/profile-8bit-v4.png"
                                        alt="Profile 8-bit"
                                        fill
                                        className="object-cover object-center"
                                        priority
                                    />
                                </span>
                                <span className={`absolute inset-0 ${layer(real === true)}`}>
                                    <Image
                                        src="/profile-real.jpg"
                                        alt="Profile Real"
                                        fill
                                        className="object-cover object-[50%_20%] scale-105"
                                    />
                                </span>
                            </div>
                        </PixelBorder>
                    </div>
                </div>
                <div className="flex-1 min-w-0 text-center lg:text-left w-full">
                    <h1 className="glitch-title text-2xl sm:text-3xl md:text-4xl mb-6 text-retro-green break-words">
                        &gt; HELLO_WORLD!
                    </h1>
                    <div className="min-h-[3rem] mb-8">
                        <span className="typewriter text-[11px] sm:text-base xl:text-lg inline-block max-w-full">
                            SENIOR_BACKEND_ENGINEER
                        </span>
                    </div>
                    <p className="text-sm md:text-lg mb-8 leading-relaxed opacity-80 max-w-2xl mx-auto lg:mx-0">
                        SENIOR BACKEND ENGINEER WITH 5+ YEARS’ EXPERIENCE BUILDING SCALABLE, CLOUD-NATIVE DIGITAL PAYMENT SYSTEMS. STRONG IN JAVA, SPRING BOOT, MICROSERVICES, KUBERNETES, AND DISTRIBUTED ARCHITECTURES, WITH EXPERTISE IN HIGH-AVAILABILITY FINTECH PLATFORMS AND PRODUCTION-GRADE API DEVELOPMENT.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                        <RetroButton
                            as="a"
                            href="/Srijay-Tuladhar-CV-2026.pdf"
                            download="Srijay-Tuladhar-CV-2026.pdf"
                            variant="green"
                            className="w-full sm:w-auto m-0 px-8 py-3 text-xs md:text-sm"
                        >
                            <Download size={18} className="flex-shrink-0" />
                            <span>DOWNLOAD_CV</span>
                        </RetroButton>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

