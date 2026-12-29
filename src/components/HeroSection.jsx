import { Link } from 'react-router-dom';
import BrochureLink from './BrochureLink';
import CallButton from './CallButton';
import { HeroFrame, HeroTitle, Reveal } from './HeroParts';
import { propertyInfo } from '../data/propertyData';

const CTA_CLASS = 'px-8 py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase w-full sm:w-auto text-center';

export default function HeroSection() {
  const { company, hero } = propertyInfo;

  return (
    <HeroFrame image={hero.image} className="min-h-[calc(100svh-128px)] sm:min-h-[calc(100svh-112px)]">
      <Reveal step={0} className="text-xs sm:text-sm font-semibold tracking-[4px] sm:tracking-[6px] uppercase mb-5">
        {company} presents
      </Reveal>

      <HeroTitle />

      <Reveal step={4} className="text-base sm:text-lg font-medium leading-relaxed max-w-md">
        {hero.summary}
      </Reveal>

      <Reveal step={5} className="flex flex-col sm:flex-row sm:items-center gap-3 mt-8 lg:mt-10">
        <CallButton className={`btn-gold ${CTA_CLASS}`} />
        <Link to="/layout-plan" className={`btn-glass ${CTA_CLASS}`}>View Layout Plan</Link>
      </Reveal>

      <Reveal step={6} className="mt-5">
        <BrochureLink iconSize={14} className="text-sm font-medium underline-offset-4 hover:underline" />
      </Reveal>
    </HeroFrame>
  );
}
