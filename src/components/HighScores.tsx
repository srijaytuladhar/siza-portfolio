// Headline numbers, all taken from the experience section.
const scores = [
    { value: '5+', label: 'YEARS XP' },
    { value: '10K+', label: 'CONCURRENT TXNS' },
    { value: '99.9%', label: 'UPTIME' },
    { value: '40%', label: 'FASTER DEPLOYS' },
];

const stack = ['JAVA', 'SPRING BOOT', 'KUBERNETES', 'KAFKA', 'REDIS', 'DOCKER', 'MICROSERVICES', 'ANGULAR', 'REACT', 'POSTGRESQL'];

const HighScores = () => (
    <section aria-label="Highlights" className="pb-8">
        <div data-reveal className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            {scores.map((score) => (
                <div key={score.label} className="wow-card pixel-border-slim bg-retro-black/70 px-2 py-5 text-center">
                    <p className="neon text-xl md:text-3xl text-retro-green mb-3">{score.value}</p>
                    <p className="text-[8px] md:text-[10px] text-retro-yellow leading-relaxed">{score.label}</p>
                </div>
            ))}
        </div>
        <div className="ticker border-y-4 border-retro-green/40 bg-retro-black/70 py-4">
            <div className="ticker-track">
                {[...stack, ...stack].map((item, i) => (
                    <span key={i} aria-hidden={i >= stack.length} className="text-xs md:text-sm whitespace-nowrap px-4">
                        <span className="text-retro-green mr-4">◆</span>
                        {item}
                    </span>
                ))}
            </div>
        </div>
    </section>
);

export default HighScores;
