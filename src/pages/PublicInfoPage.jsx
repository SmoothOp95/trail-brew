import { Link } from 'react-router-dom';

const supportEmail = 'scouts-levels35@icloud.com';

function PublicShell({ children, title, eyebrow }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-brew-bg px-5 py-10 text-brew-text sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-[-300px] h-[900px] w-[900px] -translate-x-1/2 bg-[radial-gradient(circle,rgba(255,122,26,0.07),transparent_65%)]"
      />
      <div className="mx-auto max-w-3xl">
        <header className="relative mb-14 flex items-center justify-between gap-4 border-b border-brew-border pb-5">
          <Link className="flex items-center gap-2 text-xl font-black tracking-tight" to="/ios">
            <span aria-hidden="true">🏔️</span>
            <span className="bg-gradient-to-br from-brew-accent to-brew-accent-soft bg-clip-text text-transparent">Trail Brew</span>
          </Link>
          <nav aria-label="Public information" className="flex gap-4 font-mono text-[11px] uppercase tracking-wider text-brew-text-dim">
            <Link className="transition hover:text-brew-accent" to="/ios/support">Support</Link>
            <Link className="transition hover:text-brew-accent" to="/ios/privacy">Privacy</Link>
          </nav>
        </header>
        <p className="relative mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-brew-accent">{eyebrow}</p>
        <h1 className="relative mb-8 font-serif text-4xl font-normal leading-[1.02] tracking-tight sm:text-6xl">{title}</h1>
        <div className="relative space-y-7 text-base leading-7 text-brew-text-dim">{children}</div>
      </div>
    </main>
  );
}

export function SupportPage() {
  return (
    <PublicShell eyebrow="We’re here to help" title="Trail Brew support">
      <p>Need help with Trail Brew, have feedback, or want to report a problem? Email us and include the device and iOS version you’re using, plus a short description of what happened.</p>
      <p>
        <a className="font-medium text-brew-accent underline underline-offset-4 transition hover:text-brew-accent-soft" href={`mailto:${supportEmail}`}>{supportEmail}</a>
      </p>
      <section className="space-y-3">
        <h2 className="mb-2 text-xl font-bold tracking-tight text-brew-text">Apple Health</h2>
        <p>Apple Health access is optional. You can keep logging rides manually if you prefer not to connect Health, and you can change Health permissions at any time in the Health app.</p>
      </section>
      <section className="space-y-3">
        <h2 className="mb-2 text-xl font-bold tracking-tight text-brew-text">Your ride data</h2>
        <p>Trail Brew is designed to keep your ride history on your device. Please contact us before deleting the app if you need help recovering or understanding local ride data.</p>
      </section>
    </PublicShell>
  );
}

export function PrivacyPage() {
  return (
    <PublicShell eyebrow="Effective 23 December 2026" title="Privacy policy">
      <p>Trail Brew helps riders log rides, track bike service, and discover trails. This policy explains how the Trail Brew iOS app and website handle information.</p>
      <section className="space-y-3">
        <h2 className="mb-2 text-xl font-bold tracking-tight text-brew-text">Information in the iOS app</h2>
        <p>The iOS app stores the bike, ride, service, and trail information you create locally on your device. If you choose to connect Apple Health, Trail Brew reads your cycling workouts, including distance, duration and active calories. Apple Health access is optional and can be changed in the Health app.</p>
        <p>If you allow location access, the app uses your location on your phone to show nearby trails and, if you turn on trail reminders, to notice when you reach one. We do not receive your location.</p>
        <p>If you allow camera access, you can photograph your fork or shock to measure sag. Those photos, and any bike, part or invoice photos you add, stay on your phone.</p>
        <p>Trail Brew does not use your Apple Health data for advertising or sell it to third parties.</p>
      </section>
      <section className="space-y-3">
        <h2 className="mb-2 text-xl font-bold tracking-tight text-brew-text">Accounts and Garage backup</h2>
        <p>You do not need an account to use the iOS app. If you create one, we store your email address and the rider name you choose, and we email you sign-in codes. Accounts run on Amazon Web Services in Cape Town, South Africa.</p>
        <p>Where Garage backup is available and you are signed in, we also store a copy of your bikes, service records, suspension setups (including rider weight), rides, trails, and ride calendars there, so you can restore them on another phone. Rides imported from Apple Health are included only if you agree. Photos are not backed up.</p>
        <p>We keep this until you delete it. To delete your account and backup, open Settings in the app, choose your account, then Delete account. This removes your backup from our live database straight away. Amazon Web Services keeps recovery copies of the database for up to 35 days in case we need to repair it, and after that your deleted backup cannot be recovered. Information on your phone stays there.</p>
      </section>
      <section className="space-y-3">
        <h2 className="mb-2 text-xl font-bold tracking-tight text-brew-text">Usage analytics in the iOS app</h2>
        <p>If you agree, the iOS app uses Google Analytics for Firebase, a Google service, to show us which features riders use so we can decide what to improve. The app asks you first, and it sends nothing to Firebase unless you choose Share usage. Every feature works the same if you say no.</p>
        <p>When you share usage, we collect the screens you open and actions such as adding a bike, logging a service or ride, saving a setup, or viewing a trail from our public list. Google also receives a random ID for that copy of the app, basic device and app details such as model, iOS version and language, and an approximate area, such as your city, estimated from your internet address.</p>
        <p>We do not send your name, email address, GPS location, Apple Health data, ride distances or times, notes, or the names and models of your bikes. We do not link this information to your Trail Brew account or use it for advertising.</p>
        <p><strong className="font-semibold text-brew-text">To opt out,</strong> open Settings in the app and turn off Share usage. Collection stops and the random ID on your phone is reset. Google deletes the detailed records we already hold within 14 months. We may keep combined totals that do not identify anyone. Because these records do not carry your name or email, we usually cannot find one person’s records to delete them sooner.</p>
        <p>Google may process this information outside South Africa. Read <a className="font-medium text-brew-accent underline underline-offset-4 transition hover:text-brew-accent-soft" href="https://policies.google.com/technologies/partner-sites" rel="noreferrer" target="_blank">how Google uses information from apps that use its services</a>.</p>
      </section>
      <section className="space-y-3">
        <h2 className="mb-2 text-xl font-bold tracking-tight text-brew-text">Information on this website</h2>
        <p>The website may use Firebase Authentication and Cloud Firestore for website features such as sign-in, trail preferences, and an optional TestFlight waiting list. When you provide an email address for the waiting list, it is used to contact you about Trail Brew access. Website data is handled through Firebase services.</p>
      </section>
      <section className="space-y-3">
        <h2 className="mb-2 text-xl font-bold tracking-tight text-brew-text">Sharing and retention</h2>
        <p>We do not sell personal information. We share information only with service providers needed to operate the app and website, such as Google Firebase and Amazon Web Services, or when required by law. You can ask us about, correct, or request deletion of information you supplied through the app or website.</p>
      </section>
      <section className="space-y-3">
        <h2 className="mb-2 text-xl font-bold tracking-tight text-brew-text">Contact</h2>
        <p>For privacy questions or requests, email <a className="font-medium text-brew-accent underline underline-offset-4 transition hover:text-brew-accent-soft" href={`mailto:${supportEmail}`}>{supportEmail}</a>.</p>
      </section>
      <section className="space-y-3">
        <h2 className="mb-2 text-xl font-bold tracking-tight text-brew-text">Changes to this policy</h2>
        <p>We may update this policy as Trail Brew changes. The effective date at the top of this page will be updated when we do.</p>
      </section>
    </PublicShell>
  );
}
