export const site = {
  name: "Arya Septian Anggara",
  shortName: "Arya",
  location: "Kota Tangerang, Indonesia",
  email: "aryasep.anggara@gmail.com",
  telegram: "https://t.me/aryaseptian",
  github: "https://github.com/aryasep-a",
  instagram: "https://instagram.com/aryasptn.a",
  twitter: "https://x.com/aryaanggara0",
  domain: "https://aryaseptian.my.id",
} as const;

export const socialLinks = [
  { name: "Telegram", handle: "@aryaseptian", href: site.telegram },
  { name: "GitHub", handle: "aryasep-a", href: site.github },
  { name: "Instagram", handle: "@aryasptn.a", href: site.instagram },
  { name: "X/Twitter", handle: "@aryaanggara0", href: site.twitter },
] as const;
