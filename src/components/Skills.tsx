import React from 'react';
import { Activity, Cloud, Code2, Database, Globe, Languages, Server, ShieldCheck, Wrench } from 'lucide-react';
import PixelBorder from './PixelBorder';

const Skills = () => {
    const skillGroups = [
        {
            title: 'LANGUAGES',
            icon: <Code2 className="text-retro-green" />,
            skills: ['Java (8/17/21)', 'SQL', 'TypeScript', 'JavaScript', 'Python', 'PL/SQL']
        },
        {
            title: 'BACKEND',
            icon: <Server className="text-retro-yellow" />,
            skills: ['Spring Boot', 'Spring Cloud', 'Spring WebFlux', 'Spring Security', 'Spring MVC', 'Spring Batch', 'Spring Integration', 'Micronaut', 'Node.js', 'JPA/Hibernate', 'REST', 'SOAP', 'gRPC', 'SFTP', 'OpenAPI']
        },
        {
            title: 'FRONTEND',
            icon: <Globe className="text-foreground" />,
            skills: ['Angular', 'React', 'React Native', 'Next.js', 'Vite']
        },
        {
            title: 'DATA_STREAMING',
            icon: <Database className="text-retro-green" />,
            skills: ['Apache Kafka', 'RabbitMQ', 'Redis', 'PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB']
        },
        {
            title: 'INFRASTRUCTURE',
            icon: <Wrench className="text-retro-yellow" />,
            skills: ['Docker', 'Kubernetes', 'Argo CD', 'Jenkins', 'GitLab CI', 'SonarQube', 'AWS', 'Maven', 'Gradle', 'Git', 'Linux']
        },
        {
            title: 'PAYMENTS_SECURITY',
            icon: <ShieldCheck className="text-foreground" />,
            skills: ['UPI', 'QR', 'IBFT', 'IWFT', 'NFC', 'ISO 8583', 'Settlement', 'Reconciliation', 'PCI-DSS', 'TLS', 'Tokenisation', 'HSM', 'SSO', 'OAuth 2.0', 'JWT', 'OWASP Top 10']
        },
        {
            title: 'OBSERVABILITY',
            icon: <Activity className="text-retro-green" />,
            skills: ['Prometheus', 'Grafana', 'ELK', 'Dynatrace']
        },
        {
            title: 'CLOUD_AND_AI',
            icon: <Cloud className="text-retro-yellow" />,
            skills: ['AWS (personal and other projects): EC2, Lambda, API Gateway, DynamoDB, RDS', 'AI-assisted engineering: Claude, Google Antigravity']
        },
        {
            title: 'SPOKEN',
            icon: <Languages className="text-foreground" />,
            skills: ['English (full professional)', 'PTE Academic 90/90 in all four skills (10 Apr 2026, valid to 10 Apr 2028)', 'Nepali (native)', 'Newari (native)', 'Hindi (fluent)', 'German (beginner)']
        }
    ];

    return (
        <section id="skills" className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-xl sm:text-3xl mb-12 text-center text-retro-yellow">&lt;SKILL_TREE /&gt;</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillGroups.map((group, index) => (
                        <div key={index} data-reveal className="flex" style={{ transitionDelay: `${(index % 3) * 120}ms` }}>
                        <PixelBorder
                            className="wow-card bg-retro-black/70 hover:bg-retro-black w-full"
                            variant={index % 3 === 0 ? 'green' : index % 3 === 1 ? 'yellow' : 'white'}
                        >
                            <div className="p-4 h-full">
                                <div className="flex items-center gap-4 mb-6">
                                    {group.icon}
                                    <h3 className="text-lg md:text-xl font-bold tracking-tight">{group.title}</h3>
                                </div>
                                <ul className="space-y-3">
                                    {group.skills.map((skill, sIndex) => (
                                        <li key={sIndex} className="flex items-start gap-2 text-xs md:text-sm leading-tight break-words">
                                            <span className="text-retro-green mt-1 flex-shrink-0">▶</span> <span className="min-w-0">{skill}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </PixelBorder>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
