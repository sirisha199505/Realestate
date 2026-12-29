import { propertyInfo } from '../data/propertyData';

// Shared building blocks for page heroes. Motion, light and colours live in index.css.

// Fades its children up; `step` sets the place in the staggered sequence.
export function Reveal({ step, className = '', children }) {
  return <div className={`hero-reveal ${className}`} style={{ '--step': step }}>{children}</div>;
}

// Slides one heading word up from behind a mask.
function RevealWord({ step, className = '', children }) {
  return (
    <span className="hero-word">
      <span className={className} style={{ '--step': step }}>{children}</span>
    </span>
  );
}

// Project name in the brand's two colours, followed by the orange rule (steps 1–3).
export function HeroTitle() {
  const [firstWord, ...otherWords] = propertyInfo.projectName.split(' ');
  return (
    <>
      <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none">
        <RevealWord step={1}>{firstWord}</RevealWord>{' '}
        <RevealWord step={2} className="text-orange-600">{otherWords.join(' ')}</RevealWord>
      </h1>
      <div className="hero-rule w-24 h-0.5 bg-orange-500 my-6" style={{ '--step': 3 }} />
    </>
  );
}

// Full-bleed moving photo with the content on the left.
export function HeroFrame({ image, className = '', children }) {
  return (
    <section className={`hero-section relative overflow-hidden flex flex-col lg:justify-center ${className}`}>
      <div className="relative z-10 w-full max-w-screen-xl mx-auto px-6 sm:px-10 pt-12 pb-6 lg:py-16">
        <div className="max-w-xl">{children}</div>
      </div>
      <div className="hero-media absolute inset-0 overflow-hidden">
        <img src={image.src} alt={image.alt} width="1672" height="941" fetchPriority="high" className="hero-photo" />
      </div>
    </section>
  );
}
