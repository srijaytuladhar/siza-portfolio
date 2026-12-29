import React from 'react';
import { ExternalLink } from 'lucide-react';
import PixelBorder from './PixelBorder';

const projects = [
    {
        title: 'AI finance risk advisor',
        link: 'https://github.com/srijaytuladhar/ai-finance-risk-advisor',
        description: 'Built a conversational portfolio risk analytics app with React, TypeScript, FastAPI (Python) and AI agents (LangGraph, OpenAI API).'
    },
    {
        title: 's-iza-finance',
        link: 'https://github.com/srijaytuladhar/s-iza-finance',
        description: 'Built a mobile app in React that stores data on the device, shows finance analytics in English and Nepali calendars, and exports structured data for the AI finance risk advisor to analyse and forecast.'
    },
    {
        title: 'lab-khoj',
        link: 'https://github.com/srijaytuladhar/lab-khoj',
        description: 'A local PhD application tracker built with TypeScript, Vite and SQLite: a drag-and-drop board, application documents with PDF export, and a Claude Code workflow for research and writing.'
    }
];

const Projects = () => (
    <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
            <h2 className="text-xl sm:text-3xl mb-12 text-center text-retro-green break-all">&lt;SIDE_QUESTS /&gt;</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <a
                        key={project.link}
                        data-reveal
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex no-underline text-inherit"
                    >
                        <PixelBorder variant="green" className="wow-card w-full bg-retro-black/70 group-hover:bg-retro-black p-5 uppercase">
                            <h3 className="text-xs md:text-sm font-bold mb-4 leading-relaxed flex items-start justify-between gap-2">
                                <span className="min-w-0 break-words">{project.title}</span>
                                <ExternalLink size={14} className="flex-shrink-0" />
                            </h3>
                            <p className="text-[10px] md:text-xs text-foreground opacity-80 leading-relaxed">{project.description}</p>
                        </PixelBorder>
                    </a>
                ))}
            </div>
        </div>
    </section>
);

export default Projects;
