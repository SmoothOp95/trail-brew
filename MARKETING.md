# Trail Brew for iPhone

The public marketing page is available at [trailbrew.co.za/ios](https://trailbrew.co.za/ios). The web dashboard remains at `/`, with support at `/ios/support` and privacy at `/ios/privacy`.

The page links directly to [Trail Brew on the South African App Store](https://apps.apple.com/za/app/trail-brew/id6798019952). The release CTA is part of the page and needs no Firebase configuration or build-time environment variable.

## Design notes

- Kept the existing headline, dark surfaces, orange accent and serif typography. Used the real Garage and Trails screens in the hero so riders see both bike care and trail discovery at a glance.
- Matched the feature sections to the app’s Garage, Ride Setup and Trails. Paired each feature description with the screens that demonstrate it and put a direct download link in the header, hero and closing section.
- Used all nine numbered iPhone captures from `AppStoreScreenshots-2026-12-10`. The WebP exports in `public/marketing` retain the full 660 × 1434 frame. Hero images load eagerly and gallery images load as needed. On narrow screens the trail gallery scrolls horizontally.

## Verification

Run `npm test` and `npm run build`. Preview `/ios` on desktop and mobile. Check the App Store links, screenshot gallery, section navigation, FAQ, and support and privacy routes.
