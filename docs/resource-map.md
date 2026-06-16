# Resource Map — Resource Mapper output

Source of truth for slicing. Derived from ibunda.id (landing + `/cari-psikolog`) and the brief.

## Confirmed by live inspection (Resource Mapper subagent)
- Palette: primary teal `#1A7B8E`, CTA accent amber `#F59E0B`, hero/footer deep navy `#0D4A5C`, badge soft amber `#FEF3C7`, light gray bands `#F3F4F6`.
- Header nav: Konseling, Tes Psikologi, Tentang Kami, List Psikolog, For Corporate; buttons "Booking Sesi" (amber) + "Masuk" (teal). Logo "Ibunda".
- Psychologist card (real anatomy): circular photo; type badge (e.g. "Psikolog Klinis Umum", amber-on-soft); name + credentials (e.g. "Annisa Poedji Pratiwi, M.Psi., Psikolog"); stats row -> person "1.553+ Sesi", thumbs-up "99% Terbantu (168 Ulasan)", briefcase "4 - 10 Tahun"; "Jadwal Terdekat" nearest slot with online/offline; CTA "Booking Sesi" (amber).
- Detail page: sticky profile sidebar (photo, badge, name, stats, "Cari Jadwal"); SIPP/STR license; biography; Pendidikan (institution/year/degree); Topik Keahlian (teal pills); "Jadwal Dan Layanan Tersedia" with Online/Offline toggle + slots; Ulasan (review cards w/ initials, service badge, date, text) + "Tampilkan Lebih Banyak".
- Footer: deep navy, columns Lokasi / Layanan / Kenali Kami / Lainnya, social icons, "Copyright Ibunda.id".
- Mobile: hamburger nav, cards full-width stack, filters become drawer/accordion, footer columns stack.
- Primary CTA color is AMBER; teal is the brand/secondary. We mirror this: amber = booking CTAs, teal = brand/secondary.

## Brand & design tokens
Ibunda.id uses a calm mental-health palette: deep teal/forest-green primary, warm peach/cream backgrounds, and a coral/orange accent for CTAs. Rounded cards, soft shadows, generous spacing, friendly sans-serif.

| Token | Light | Notes |
| --- | --- | --- |
| primary | teal/forest green (~`#1F6F5C` / oklch ~50% 0.09 165) | buttons, headings accents, links |
| primary-foreground | near-white | text on primary |
| accent | warm coral (~`#FF7A59`) | secondary CTAs, highlights |
| background | warm off-white (~`#FBF7F1`) | page background |
| foreground | dark slate (~`#1F2A2E`) | body text |
| muted | soft sand (~`#F1EBE2`) | section bands, cards |
| card | white | psychologist cards, panels |
| ring | primary | focus rings |
- Radius: lg/xl (rounded-2xl on cards). Soft shadows. Font: friendly sans (Plus Jakarta Sans / Poppins-like).
- Dark mode: deep teal-charcoal background, light foreground, primary lightened.

## Landing page (`/`) — top to bottom
1. Header/nav: logo "Ibunda.id"; nav links (Beranda, Tes Psikologi, Konseling, Chat Admin / similar); primary CTA (Konseling / Masuk). Mobile -> hamburger drawer.
2. Hero: headline "Konseling dengan psikolog profesional dan terpercaya" + subcopy + CTA buttons + hero illustration/image.
3. Stats band (4 metrics):
   - 2.5 juta+ — "Cerita telah dipercayakan kepada Ibunda.id sejak 2015"
   - 100+ — "Praktisi professional berlisensi dan beragam keahlian yang tersedia"
   - 98% — "#PejuangKesehatanMental merasa puas setelah konseling bersama Ibunda.id"
   - 60% — "#PejuangKesehatanMental rutin konseling kembali setiap bulannya"
4. "Layanan Konseling Ibunda.id" intro: "Temukan dukungan dan pemahaman di setiap langkah perjalanan kesehatan mentalmu..."
5. Service cards (app features): Konseling Premium, Konseling Free, Match Expert, Kelas Online, Mood Tracker, Test Psikologis — each with title + description + icon.
6. "Mobile Apps Telah Hadir" section (app promo).
7. "Layanan lainnya dari Ibunda.id": WorkMe by Ibunda.id (corporate mental health), InsightMe by Ibunda.id (education platform) — two feature cards.
8. Testimonials: "Kata mereka yang telah berproses bersama Ibunda.id" — carousel/grid of user stories (#PejuangKesehatanMental).
9. Final CTA band -> book counseling.
10. Footer: "PT IBUNDA SEHAT MENTAL", address "Jalan Kemang Dalam X D No.14 5, Mampang Prapatan, Jakarta Selatan 12540", link columns, social, contact konseling@ibunda.id.

## Psychologist list (`/cari-psikolog`) -> our `/psikolog`
- Page header: "Layanan Konseling Ibunda.id" + sub "Buat janji konseling individual, berpasangan, maupun bersama keluarga secara online ataupun offline...".
- Filter bar:
  - Tabs: "Jadwal Psikolog" / "Semua Psikolog".
  - Day filter: Semua Hari, Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu.
  - Time filter: Semua Waktu, Pagi (06:00-12:00), Siang (12:01-18:00), Malam (18:01-23:59).
  - "Filter" button; (we add a search box as a UX improvement).
- Psychologist card anatomy: photo/avatar, name, title/license (e.g. "M.Psi., Psikolog"), specialties/topics as badges, rating (stars + count), price per session, next-available schedule badge, CTA "Lihat Profil" / "Buat Janji".
- Grid: 1 col mobile, 2 col tablet, 3 col desktop.

## Psychologist detail -> our `/psikolog/$slug`
- Profile header: large photo, name, title/license, rating, years of experience, location (online/offline city), price.
- Bio / "Tentang" section.
- Expertise/topics ("Keahlian"): badges (e.g. Kecemasan, Depresi, Trauma, Hubungan, Karier, Keluarga).
- Approach / methods, languages, education.
- Schedule picker: day selector + time slots (Pagi/Siang/Malam grouping), session type (online/offline).
- Pricing card.
- Reviews list.
- Sticky "Buat Janji" CTA -> checkout.

## Checkout (`/checkout`)
- Appointment summary: session type, date, time, duration.
- Psychologist information: photo, name, title.
- Selected schedule: chosen day + time slot.
- Payment summary: session price, service/admin fee, discount/voucher, total.
- Payment method UI: list of methods (Transfer Bank/VA BCA, BNI, Mandiri; e-wallet GoPay, OVO, DANA; QRIS; credit card) as selectable radio cards.
- Voucher/promo input.
- Confirmation button: "Konfirmasi & Bayar".
- Mobile: sticky bottom bar with total + confirm button.

## Dummy data schema (`app/data/psychologists.ts`)
```ts
type Psychologist = {
  id: string; slug: string; name: string; title: string; // license
  avatar: string; rating: number; reviewsCount: number;
  experienceYears: number; pricePerSession: number; // IDR
  specialties: string[]; languages: string[]; location: string;
  sessionTypes: ("online" | "offline")[];
  about: string; education: string[];
  availability: { day: string; slots: { time: string; period: "pagi"|"siang"|"malam" }[] }[];
  reviews: { author: string; rating: number; date: string; text: string }[];
};
```
