import React from 'react';
import { GraduationCap } from 'lucide-react';
import PixelBorder from './PixelBorder';
import WolverhamptonLogo from './WolverhamptonLogo';

const Education = () => {
    const levels = [
        {
            title: 'International MBA (International Business Administration), with Merit',
            school: 'University of Wolverhampton, UK',
            period: 'Mar 2022 – Jun 2024',
            campus: 'Taught at Herald College Kathmandu, part-time',
            points: [
                "Master's thesis (Masters Research Project, 60 credits, 65%): a quantitative survey of online payment users, analysing how payment services relate to impulse buying and financial decision-making."
            ]
        },
        {
            title: 'BSc (Hons) Computer Science, First Class Honours',
            school: 'University of Wolverhampton, UK',
            period: '2017 – 2020',
            campus: 'Taught at Herald College Kathmandu',
            points: [
                'Final-year project (77%): object detection and augmented reality tourist guide, built with TensorFlow and Python.',
                'Big Data (87%), High Performance Computing (73%), Artificial Intelligence and Machine Learning (72%).'
            ]
        }
    ];

    const card = (level: (typeof levels)[number]) => (
        <PixelBorder variant="yellow" className="wow-card bg-retro-black/80 inline-block text-left w-full md:w-auto md:max-w-[400px]">
            <div className="p-4 md:p-6 uppercase">
                <WolverhamptonLogo className="w-16 md:w-20 h-auto mb-3" />
                <h3 className="text-sm md:text-base font-bold text-retro-yellow mb-3 leading-relaxed break-words">{level.title}</h3>
                <p className="text-[10px] md:text-xs text-retro-green mb-1 leading-relaxed">{level.school} | {level.period}</p>
                <p className="text-[10px] text-retro-green opacity-60 mb-4 leading-relaxed">{level.campus}</p>
                <ul className="text-[10px] md:text-xs leading-relaxed space-y-3 list-none">
                    {level.points.map((point) => (
                        <li key={point} className="flex gap-2">
                            <span className="text-retro-yellow flex-shrink-0">▶</span>
                            <span className="min-w-0 break-words opacity-80">{point}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </PixelBorder>
    );

    return (
        <section id="education" className="py-20 px-4">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-xl sm:text-3xl mb-12 text-center text-retro-yellow">&lt;EDUCATION /&gt;</h2>
                <div className="relative">
                    {/* Vertical Center Line (Desktop) / Left Line (Mobile) */}
                    <div className="absolute left-4 md:left-1/2 top-0 h-full border-l-4 border-retro-yellow/30 -translate-x-1/2" />

                    {levels.map((level, index) => (
                        <div key={index} data-reveal className="relative mb-16">
                            {/* Icon on the line */}
                            <div className="absolute left-4 md:left-1/2 top-0 -translate-x-1/2 z-10 bg-retro-black py-1">
                                <GraduationCap className="text-retro-yellow fill-retro-yellow" size={24} />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24">
                                {/* Left Side Item */}
                                <div className={`ml-8 md:ml-0 ${index % 2 === 0 ? 'block' : 'hidden md:block md:invisible'}`}>
                                    {index % 2 === 0 && (
                                        <div className="md:text-right">
                                            {card(level)}
                                        </div>
                                    )}
                                </div>

                                {/* Right Side Item */}
                                <div className={`ml-8 md:ml-0 ${index % 2 !== 0 ? 'block' : 'hidden md:block md:invisible'}`}>
                                    {index % 2 !== 0 && (
                                        <div className="text-left">
                                            {card(level)}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
