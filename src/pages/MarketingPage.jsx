import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Menu, Mountain, Plus, Smartphone, X } from 'lucide-react';
import appIcon from '../assets/brand/app-icon.webp';
import { appStoreUrl } from '../config/appStore';
import '../styles/marketing.css';

const featureGroups = [
  {
    id: 'garage',
    name: 'Garage',
    title: 'Know what’s due on every bike.',
    description: 'Track service intervals and maintenance history for each bike and component. Log rides manually or import cycling workouts from Apple Health. Rides assigned to a bike count towards its service intervals.',
    screens: [
      ['01-garage', 'Garage', 'Copper Trail bike in Garage with its service progress and suspension settings'],
      ['02-component-detail', 'Component details', 'Front fork details showing hours left until service'],
    ],
  },
  {
    id: 'ride-setup',
    name: 'Ride Setup',
    title: 'Dial in your bike for the next ride.',
    description: 'Set fork and shock pressure, sag, rebound and tyre pressure. Save setups for different trails and conditions, and use the suspension simulator to see how changes affect the same simulated course.',
    screens: [
      ['03-ride-setup', 'Terrain and settings', 'Ride Setup showing trail terrain, dry and wet conditions, and suspension settings'],
      ['04-suspension-sim', 'Suspension simulator', 'Suspension simulator comparing the current and saved fork setups'],
    ],
  },
  {
    id: 'trails',
    name: 'Trails & events',
    title: 'Find somewhere worth riding.',
    description: 'Browse mountain bike trails across South Africa or answer four quick questions in Trail Finder. Save favourites, look back at trails you’ve ridden, plan your next ride and see upcoming Trail Brew events.',
    screens: [
      ['05-trails', 'Your trails', 'Trails home showing the last logged ride and most ridden trails'],
      ['05b-browse-trails', 'Browse trails', 'Trail catalogue with province, ride style and difficulty filters'],
      ['06-trail-finder', 'Trail Finder', 'Ranked trail recommendations matched to the rider’s preferences'],
      ['07-trail-detail', 'Trail details', 'Asidlale Adventure Park with ride history, route grades and a Plan this ride button'],
      ['08-events', 'Events', 'Events page listing upcoming and past Trail Brew rides'],
    ],
  },
];

const faqs = [
  ['Where can I find trails?', 'The iPhone app covers trails across South Africa. Browse by province, riding style and difficulty, or use Trail Finder for suggestions. Check opening hours, permits and trail conditions with the venue before riding.'],
  ['Do I need Apple Health?', 'You can log rides by hand or choose to connect Apple Health to import cycling workouts. The distance and time recorded for a ride can count towards service intervals when the ride is assigned to a bike.'],
  ['Can I track more than one bike?', 'Yes. Each bike has its own component intervals, setup history and service records. When you have more than one bike, you can choose which bike to assign a ride to or leave it unassigned.'],
  ['Who can see my ride plans?', 'Personal plans start private. You can share a ride with anyone who has your invite link or post it to the community. Community rides can be open to join or require host approval.'],
  ['What iPhone do I need?', 'Trail Brew is free to download and requires iOS 26 or later. Check the App Store listing for current compatibility.'],
];

function Screenshot({ screen, priority = false }) {
  const [file, , alt] = screen;
  return (
    <img
      className="m-screenshot"
      src={`/marketing/${file}.webp`}
      alt={alt}
      width={660}
      height={1434}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

function Brand() {
  return (
    <Link to="/" className="m-brand" aria-label="Trail Brew web app home">
      <img src={appIcon} className="m-brand-mark" width="34" height="34" alt="" />
      <span className="m-brand-name">Trail Brew</span>
    </Link>
  );
}

function DownloadLink({ compact = false }) {
  return (
    <a className={compact ? 'm-button m-button-small' : 'm-button'} href={appStoreUrl}>
      {!compact && <Smartphone size={18} aria-hidden="true" />}
      {compact ? 'App Store' : 'Download on the App Store'}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function FeatureLinks() {
  return featureGroups.map(({ id, name }) => <a key={id} href={`#${id}`}>{name}</a>);
}

export default function MarketingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="marketing">
      <a href="#main" className="m-skip">Skip to content</a>
      <header className="m-header">
        <div className="m-container m-nav">
          <Brand />
          <nav className="m-desktop-nav" aria-label="Main navigation">
            <FeatureLinks />
            <a href="#faq">FAQs</a>
          </nav>
          <div className="m-nav-actions">
            <DownloadLink compact />
            <button
              type="button"
              className="m-menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        <nav id="mobile-menu" className="m-mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen} onClick={() => setMenuOpen(false)}>
          <FeatureLinks />
          <a href="#faq">FAQs</a>
          <Link to="/">Explore the web app</Link>
        </nav>
      </header>

      <main id="main">
        <section className="m-hero m-container">
          <div className="m-hero-copy">
            <p className="m-eyebrow">Mountain biking in South Africa</p>
            <h1>Less admin.<br />More <span className="m-accent">singletrack.</span></h1>
            <p className="m-intro">Find your next trail, dial in your setup and keep every bike ready to ride.</p>
            <div className="m-hero-actions">
              <DownloadLink />
              <a className="m-text-link" href="#features">Explore the app <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <p className="m-requirements">Free for iPhone · Requires iOS 26 or later</p>
          </div>
          <div className="m-hero-art">
            <div className="m-hero-screen m-hero-screen-back"><Screenshot screen={featureGroups[2].screens[0]} priority /></div>
            <div className="m-hero-screen m-hero-screen-front"><Screenshot screen={featureGroups[0].screens[0]} priority /></div>
          </div>
        </section>

        <div id="features" className="m-showcase">
          <div id="screenshots" className="m-container">
            {featureGroups.map(({ id, name, title, description, screens }) => (
              <section id={id} className="m-feature" key={id} aria-labelledby={`${id}-heading`}>
                <div className="m-feature-copy">
                  <p className="m-eyebrow">{name}</p>
                  <h2 id={`${id}-heading`}>{title}</h2>
                  <p>{description}</p>
                </div>
                <div className="m-gallery" role="region" aria-label={`${name} screenshots`} tabIndex={0}>
                  {screens.map(screen => (
                    <figure key={screen[0]}>
                      <Screenshot screen={screen} />
                      <figcaption>{screen[1]}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <section id="faq" className="m-faq m-container">
          <div>
            <h2>Frequently asked questions</h2>
            <Link to="/ios/support" className="m-text-link">Contact support <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="m-faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="get-app" className="m-get-app m-container">
          <Mountain className="m-cta-art" strokeWidth={0.7} aria-hidden="true" />
          <h2>Ready for your next ride?</h2>
          <DownloadLink />
        </section>
      </main>

      <footer className="m-footer m-container">
        <Brand />
        <nav aria-label="Footer navigation">
          <Link to="/trail-finder">Web trail finder</Link>
          <Link to="/ios/support">Support</Link>
          <Link to="/ios/privacy">Privacy</Link>
        </nav>
        <span>© {new Date().getFullYear()} Trail Brew</span>
      </footer>
    </div>
  );
}
