import { Link } from 'react-router-dom';
import { useJoinStatus } from '../../hooks/useJoinStatus';
import { PRIMARY_BTN_CLASS, SECONDARY_BTN_CLASS } from '../../styles/buttonStyles';
import AppIcon from '../brand/AppIcon';
import appIcon from '../../assets/brand/app-icon.webp';
import trailLocation from '../../assets/illustrations/trail-location.webp';
import garageTools from '../../assets/illustrations/garage-tools.webp';
import hardtailPhoto from '../../assets/bikes/hardtail.webp';
import shockPhoto from '../../assets/parts/shock.webp';
import workshopPhoto from '../../assets/parts/workshop.webp';

const pillars = [
  {
    emoji: '🚵',
    label: 'Ride',
    desc: 'Join rides and explore new trails.',
  },
  {
    emoji: '🔧',
    label: 'Build',
    desc: 'Use MTB tools to track and manage your bike.',
  },
  {
    emoji: '☕',
    label: 'Brew',
    desc: 'Celebrate post-ride with great coffee and community.',
  },
];

// "In the app" badge — muted/outline so "Live" keeps its pop for Trail Finder.
const IN_APP_TAG_STYLE = 'bg-white/[0.04] text-brew-text-dim border border-brew-border';

const tools = [
  {
    id: 'trail-finder',
    href: '/trail-finder',
    external: false,
    art: { src: trailLocation, kind: 'art' },
    label: 'Trail Finder',
    tag: 'Live',
    tagStyle: 'bg-brew-accent/10 text-brew-accent border border-brew-accent/20',
    description: 'Answer 4 quick questions and get a personalised ranked list of Gauteng MTB trails that match your riding style.',
    types: ['Flow', 'Enduro', 'XC', 'Technical'],
    typeColors: ['text-trail-flow', 'text-trail-enduro', 'text-trail-xc', 'text-trail-technical'],
    cta: 'Find my trail →',
    active: true,
  },
  {
    id: 'trail-brew-app',
    href: '/ios',
    external: false,
    art: { src: appIcon, kind: 'icon' },
    label: 'Trail Brew App',
    tag: 'iPhone',
    tagStyle: IN_APP_TAG_STYLE,
    description: 'Explore South African trails, dial in your ride setup and keep every bike ready with service tracking in Trail Brew for iPhone.',
    types: ['Trails', 'Ride Setup', 'Garage'],
    typeColors: ['text-trail-flow', 'text-trail-xc', 'text-trail-enduro'],
    cta: 'Explore the app →',
    active: true,
  },
  {
    id: 'mtb-tracker',
    href: '/my-bike',
    external: false,
    art: { src: garageTools, kind: 'art' },
    label: 'Service Dashboard',
    tag: 'In the app',
    tagStyle: IN_APP_TAG_STYLE,
    description: 'Track services, repairs, and expenses across all your bikes. Never miss a service interval again.',
    types: ['Services', 'Repairs', 'History'],
    typeColors: ['text-trail-xc', 'text-trail-enduro', 'text-trail-jump'],
    cta: 'See it in the app →',
    active: true,
  },
  {
    id: 'find-my-bike',
    href: '/find-my-bike',
    external: false,
    art: { src: hardtailPhoto, kind: 'photo' },
    label: 'Find My Bike',
    tag: 'Coming soon',
    tagStyle: IN_APP_TAG_STYLE,
    description: 'Discover the right bike for your budget and riding style. South Africa\'s MTB buyer guide.',
    types: ['Budget', 'Hardtail', 'Full Sus'],
    typeColors: ['text-trail-flow', 'text-trail-trail', 'text-trail-downhill'],
    cta: 'Get notified →',
    active: true,
  },
  {
    id: 'dashboard',
    href: '/mtb-dashboard',
    external: false,
    art: { src: shockPhoto, kind: 'photo' },
    label: 'MTB Setup Dashboard',
    tag: 'Live',
    tagStyle: 'bg-brew-accent/10 text-brew-accent border border-brew-accent/20',
    description: 'Track and improve your riding quality with suspension tuning and tyre pressure insights.',
    types: ['Suspension', 'Tyre pressure', 'Insights'],
    typeColors: ['text-trail-trail', 'text-trail-flow', 'text-trail-jump'],
    cta: 'Open setup dashboard →',
    active: true,
  },
  {
    id: 'mechanic-dashboard',
    href: null,
    external: false,
    art: { src: workshopPhoto, kind: 'photo' },
    label: 'Mechanic Dashboard',
    tag: 'Coming soon',
    tagStyle: 'bg-brew-card text-brew-text-muted border border-brew-border',
    description: 'Built for bike shop mechanics. Pull up a rider\'s setup and service history in seconds, log work with service records made for the workshop, and ditch the spreadsheets. Every job syncs straight to the rider\'s service log.',
    types: ['Rider setups', 'Service logs', 'Synced'],
    typeColors: ['text-trail-enduro', 'text-trail-xc', 'text-trail-flow'],
    cta: null,
    active: false,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Global glow */}
      <div className="fixed top-[-300px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(255,122,26,0.07),transparent_65%)] pointer-events-none" />

      {/* Nav */}
      <nav className="relative z-10 hidden lg:flex items-center justify-between px-6 sm:px-10 py-5 border-b border-brew-border">
        <div className="flex items-center gap-2.5">
          <AppIcon size={30} />
          <span className="font-black text-lg tracking-tight bg-gradient-to-br from-brew-accent to-brew-accent-soft bg-clip-text text-transparent">
            Trail Brew
          </span>
        </div>
        <span className="font-mono text-[11px] text-brew-text-muted tracking-[0.2em] uppercase hidden sm:block">
          Gauteng MTB
        </span>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-5 pt-24 pb-16 animate-fade-slide">
        <p className="font-mono text-[11px] text-brew-accent uppercase tracking-[0.3em] mb-5">
          Gauteng Mountain Biking
        </p>
        <h1 className="font-serif text-5xl sm:text-7xl font-normal tracking-tight leading-[1.02] mb-6 max-w-3xl">
          Riders who earn their{' '}
          <span className="italic text-brew-accent-soft">
            coffees &amp; beers.
          </span>
        </h1>
        <p className="max-w-[500px] text-brew-text-dim text-base sm:text-lg leading-relaxed mb-10">
          A community for mountain bikers who love great trails, great company, and great coffee.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <HeroJoinCTA />
          <Link to="/trail-finder" className={SECONDARY_BTN_CLASS}>
            Find my trail
          </Link>
          <a
            href="#tools"
            className="font-mono text-[12px] text-brew-text-dim hover:text-brew-accent transition-colors tracking-widest uppercase"
          >
            Explore tools ↓
          </a>
        </div>
        <p className="text-brew-text-dim text-xs mt-5">
          Riders of every level welcome. Survey takes 2 minutes.
        </p>
      </section>

      {/* Pillars */}
      <section className="px-5 sm:px-10 pb-20 max-w-4xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-center gap-8 sm:gap-16 border-t border-b border-brew-border py-8">
          {pillars.map((p) => (
            <div key={p.label} className="flex items-center gap-3">
              <span className="text-xl">{p.emoji}</span>
              <div>
                <p className="font-bold text-[14px] leading-none mb-1">{p.label}</p>
                <p className="text-brew-text-muted text-xs leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools grid */}
      <section id="tools" className="relative px-5 sm:px-10 pb-24 max-w-5xl mx-auto w-full">
        <div className="text-center mb-12">
          <p className="font-mono text-[11px] text-brew-accent uppercase tracking-[0.3em] mb-3">
            The toolkit
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.05]">
            Tools for every rider.
          </h2>
          <p className="text-brew-text-dim text-sm mt-3 max-w-sm mx-auto">
            Everything you need before, during, and after the ride.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-brew-border px-6 sm:px-10 py-6 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2">
          <AppIcon size={22} />
          <span className="font-black text-sm tracking-tight bg-gradient-to-br from-brew-accent to-brew-accent-soft bg-clip-text text-transparent">
            Trail Brew
          </span>
        </div>
        <span className="font-mono text-[10px] text-brew-text-muted tracking-widest uppercase">
          Gauteng MTB · {new Date().getFullYear()}
        </span>
      </footer>
    </div>
  );
}

/**
 * Primary hero CTA. Defaults to "Join the crew" immediately (the common
 * case for a first-time visitor) and swaps to "Open WhatsApp group" once
 * useJoinStatus confirms this rider already completed the survey — avoids
 * a loading flicker for the majority of visitors, at the cost of a brief
 * swap for the minority who are already members.
 */
function HeroJoinCTA() {
  const { completed, whatsappUrl } = useJoinStatus();

  if (completed && whatsappUrl) {
    return (
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={PRIMARY_BTN_CLASS}>
        Open WhatsApp group
      </a>
    );
  }

  return (
    <Link to="/join" className={PRIMARY_BTN_CLASS}>
      Join the crew
    </Link>
  );
}

/** Artwork band at the top of a tool card: a studio photo fills it, an illustration or icon sits centred. */
function ToolArt({ art }) {
  if (!art) return null;
  return (
    <div className="-mx-6 -mt-6 mb-5 h-36 overflow-hidden border-b border-brew-border bg-[radial-gradient(ellipse_at_50%_35%,#2a2620,#13110e_70%)] flex items-center justify-center">
      {art.kind === 'photo' ? (
        <img src={art.src} alt="" aria-hidden="true" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
      ) : (
        <img src={art.src} alt="" aria-hidden="true" className={art.kind === 'icon' ? 'w-20 h-20 rounded-[22.5%]' : 'w-28 h-28 drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)]'} />
      )}
    </div>
  );
}

function ToolCard({ tool }) {
  const inner = (
    <div
      className={`
        bg-brew-card border border-brew-border rounded-2xl p-6 h-full flex flex-col transition-all duration-300 relative overflow-hidden group
        ${tool.active
          ? 'hover:border-brew-accent/20 hover:-translate-y-[3px] hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)] cursor-pointer'
          : 'opacity-55 cursor-default'}
      `}
    >
      {/* Top accent line */}
      {tool.active && (
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-brew-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      )}

      <ToolArt art={tool.art} />

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <h3 className="font-bold text-[16px]">{tool.label}</h3>
        <span className={`font-mono text-[10px] px-2 py-0.5 rounded-md whitespace-nowrap font-bold ${tool.tagStyle}`}>
          {tool.tag}
        </span>
      </div>

      {/* Description */}
      <p className="text-brew-text-dim text-sm leading-relaxed flex-1 mb-4">
        {tool.description}
      </p>

      {/* Type tags */}
      <div className="flex gap-1.5 flex-wrap mb-5">
        {tool.types.map((type, i) => (
          <span key={type} className="flex items-center">
            <span className={`font-mono text-[10px] font-semibold uppercase tracking-wide ${tool.typeColors[i]}`}>
              {type}
            </span>
            {i < tool.types.length - 1 && (
              <span className="text-brew-text-muted font-mono text-[10px] ml-1.5">·</span>
            )}
          </span>
        ))}
      </div>

      {/* CTA */}
      <span className={`font-mono text-[11px] tracking-wide mt-auto ${tool.active ? 'text-brew-accent' : 'text-brew-text-muted'}`}>
        {tool.cta ?? 'Coming soon →'}
      </span>
    </div>
  );

  if (tool.active && tool.href) {
    if (tool.external) {
      return (
        <a href={tool.href} target="_blank" rel="noopener noreferrer" className="block h-full">
          {inner}
        </a>
      );
    }
    return <Link to={tool.href} className="block h-full">{inner}</Link>;
  }

  return <div className="h-full">{inner}</div>;
}
