export const site = {
  name: "Arya Septian Anggara",
  shortName: "Arya",
  location: "Kota Tangerang, Indonesia",
  email: "aryasep.anggara@gmail.com",
  telegram: "https://t.me/aryaseptian",
  github: "https://github.com/aryasep-a",
  instagram: "https://instagram.com/aryasptn.a",
  twitter: "https://x.com/aryaanggara0",
  availability: "Open for website projects",
  domain: "https://aryaseptian.my.id",
} as const;

export const socialLinks = [
  { name: "Telegram", handle: "@aryaseptian", href: site.telegram },
  { name: "Email", handle: site.email, href: "mailto:" + site.email },
  { name: "GitHub", handle: "aryasep-a", href: site.github },
  { name: "Instagram", handle: "@aryasptn.a", href: site.instagram },
  { name: "X", handle: "@aryaanggara0", href: site.twitter },
] as const;

export const navigation = [
  { id: "work", label: "Karya" },
  { id: "about", label: "Tentang" },
  { id: "contact", label: "Kontak" },
] as const;
