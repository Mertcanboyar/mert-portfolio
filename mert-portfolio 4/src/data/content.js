// ---------------------------------------------------------------------------
// EDIT ME: this file holds all the content shown on the site.
// Replace the placeholder entries below with your real projects, posts,
// episodes, videos, games, and sites. Each array item becomes one card.
//
// Images: import them from src/assets (like the podcast covers below)
// rather than referencing a "/images/..." string path. Imported images are
// bundled and hashed correctly by Vite for both dev and production, and
// this is what makes them work in the offline single-file preview too.
// ---------------------------------------------------------------------------

import mertBoyarHeadshot from "../assets/podcasts/mert-boyar-headshot.webp";
import shiftingPrivacyLeftCover from "../assets/podcasts/shifting-privacy-left-s1e4.webp";
import eceCiftciCover from "../assets/podcasts/ece-ciftci-kendi-hikayesinin-kahramanlari.webp";
import privacyVillageCover from "../assets/projects/privacy-village.webp";
import heroHeadshot from "../assets/profile/hero-headshot.webp";
import aboutPortrait from "../assets/profile/about-portrait.webp";
import speakingComplianceDetective from "../assets/profile/speaking-compliance-detective.webp";
import speakingVerilogyStage from "../assets/profile/speaking-verilogy-stage.webp";

export const profile = {
  name: "Mert Can Boyar",
  tagline: "Privacy engineer by heart, privacy lawyer by trade — teaching privacy through games and building legal tech.",
  bio: "Also composes music and plays piano in a band on the side.",
  aboutTldr:
    "Privacy engineer by heart, privacy lawyer by trade, and full-time defender of digital rights in the age of surveillance capitalism. Spends days teaching privacy through games, building legal tech for lawyers, and proving that compliance can be fun (seriously). A proud alumnus of Girişimcilik Vakfı, Bilgi University, and Tarsus American College—currently plotting the foundation of a Digital Guardians Society, secret handshakes and all.",
  about: [
    "Privacy geek in residence and proud champion of democratizing the right to privacy while helping people wrest back control of their digital footprints. Graduated from Bilgi University Faculty of Law in 2017, where they somehow managed to become the first law student accepted into the Turkish Entrepreneurship Foundation—probably by sneaking in through a metaphorical side door labeled \"Innovation Only.\"",
    "Certified privacy lawyer (CIPP/E) with dreams of trading courtrooms for code as a privacy engineer. Once the first-ever Young Privacy Pro at the IAPP Istanbul Chapter, now a seasoned privacy veteran. Founded Verilogy, Turkey's first privacy tech startup, back in 2018 and built five privacy tech products from scratch and won prizes from best law firms in the world such as Baker and McKenzie—because why stop at one when you can aim for world domination! (in a privacy-friendly way, of course)?",
    "Currently moonlighting as the director of Istanbul Bilgi University's Privacy Innovation Lab, where privacy meets creativity and the magic happens. Also authored Hitchhiker's Guide to Privacy Engineering, a cyberpunk AI-meets-privacy-engineering lovechild that combines an immersive story with the most ambitious glossary and knowledgebase ever attempted. Think Blade Runner, but with fewer replicants and more privacy settings.",
    "Mert Can Boyar focuses on data protection, information security, and Corporate and Mergers & Acquisitions law. His work primarily involves designing and implementing international compliance projects for various technology companies in the field of data protection. He has also been involved in SOC II and ISO 27001 certification projects for tech companies and gained expertise in complex data processing architectures.",
    "He serves as the Director of the Privacy Innovation Lab, established under the Faculty of Law at Istanbul Bilgi University. He co-led Turkey's first Privacy Engineering program with Prof. Dr. Leyla Keser Berber, providing education to undergraduate and graduate law students on privacy-enhancing technologies, advanced privacy risk analysis, user-centric privacy, and responsible AI. He has managed various academic projects in collaboration with international institutions such as UEFA and Wikimedia.",
    "Mert Can is also active in the entrepreneurship ecosystem and has worked in the investment processes of many startups. He has taken part in Corporate, Mergers & Acquisitions projects for both local and international startups from due diligence to closing.",
    "In addition, in 2015, he became the first law student selected to join the Entrepreneurship Foundation of Turkey. The legal tech startups he founded have been used by both lawyers and corporate clients. These ventures have achieved international recognition and received investments from international funds. They have also been supported and acknowledged by institutions such as Forbes, Baker McKenzie, Startup Wise Guys, and İşbank Workup.",
    "He graduated from Tarsus American College in 2013 and from Istanbul Bilgi University Faculty of Law in 2017. In 2019, he earned the CIPP/E certification and was selected as the first \"Young Privacy Pro\" of the IAPP Turkey KnowledgeNet Chapter. In 2024, he was selected as a CAIDP Fellow and currently works on responsible and ethical artificial intelligence. He takes part in projects under ISO 42001, NIST AI RMF, and the EU AI Act, providing consultancy in this field.",
  ],
  location: "",
  email: "mcboyar@gmail.com",
  heroPhoto: heroHeadshot,
  aboutPhoto: aboutPortrait,
  gallery: [
    { src: speakingComplianceDetective, alt: "Speaking on privacy and creativity at a Compliance Detective event" },
    { src: speakingVerilogyStage, alt: "Presenting Verilogy on stage at Workup Demo Day" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mert-can-boyar-02bb49a4/" },
    { label: "X / Twitter", href: "https://x.com/MertCanBo" },
    { label: "Instagram", href: "https://www.instagram.com/mertcanbo/" },
    { label: "YouTube", href: "https://www.youtube.com/@PrivacyQuest" },
  ],
};

export const projects = [
  {
    title: "ComplianceSim",
    subtitle: "Technical upskilling for the 21st-century legal workforce",
    description:
      "Simulation-based training platform for law firms and corporate legal teams — hands-on labs across privacy, AI governance, and cybersecurity law, ending in verifiable certifications.",
    tags: ["Legal Tech", "AI Governance", "Privacy"],
    href: "https://compliancesim.com/",
    image: "https://cdn.compliancesim.com/landing/dashboard-command-center.png",
  },
  {
    title: "Privacy Village",
    subtitle: "\"The Disneyland of Privacy\" — a Data Privacy Day festival",
    description:
      "A fully virtual, gamified privacy festival — treasure hunts, escape rooms, and creative sessions teaching privacy and AI literacy, run each Data Privacy Day.",
    tags: ["Privacy", "Community", "Gamification"],
    href: "https://www.privacyvillage.org/",
    image: privacyVillageCover,
  },
  {
    title: "Moonage",
    subtitle: "The work system for humans and AI",
    description:
      "Hire AI teammates with a single sentence — they work in your tools with their own email, memory, and judgment, so people focus on what only people can do.",
    tags: ["AI Agents", "Product", "Future of Work"],
    href: "https://moonage.ai/",
    image: "https://blob.moonage.ai/ai/shots/integrations/light.webp",
  },
];

export const blogs = [
  // --- Privacy Village (Substack) ---
  {
    title: "Why I'm Building a Flight Simulator for Tech Lawyers",
    subtitle: "Privacy Village",
    description: "How to cross the bridge from knowing the law to understanding the technology.",
    date: "Feb 24, 2026",
    href: "https://blog.privacyquest.org/p/why-im-building-a-flight-simulator",
    image:
      "https://substackcdn.com/image/fetch/$s_!Bfni!,w_1200,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F19262f90-a5a2-4c02-b702-73ba6a98b73b_1152x781.png",
  },
  {
    title: "Gamifying the Graveyard Shift: Why I Built an AI Safety Simulator",
    subtitle: "Privacy Village",
    description: "100 AI Safety experts recruited on Day 1 — announcing the launch of AI Safety Please.",
    date: "Feb 13, 2026",
    href: "https://blog.privacyquest.org/p/gamifying-the-graveyard-shift-why",
    image:
      "https://substackcdn.com/image/fetch/$s_!h2Nw!,w_1200,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F69a7f061-346d-4061-9bd2-907df09779cc_1024x576.png",
  },
  {
    title: "The Gates Are Open! Welcome to Privacy Village DPD'26 FEST",
    subtitle: "Privacy Village",
    description: "A journey into the heart of Privacy, AI Governance, and Security — where compliance meets play.",
    date: "Jan 4, 2026",
    href: "https://blog.privacyquest.org/p/the-gates-are-open-welcome-to-privacy",
    image:
      "https://substackcdn.com/image/fetch/$s_!FNcd!,w_1200,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6e5851a9-257a-4eec-893f-f570fb9fe26f_1283x832.png",
  },
  {
    title: "Devlog #1–2: Building the Compliance Simulator Game",
    subtitle: "Privacy Village",
    description: "An immersive, Unity-powered compliance game for Privacy, AI, and Security teams.",
    date: "Nov 29, 2025",
    href: "https://blog.privacyquest.org/p/devlog-12-building-the-compliance",
    image:
      "https://substackcdn.com/image/fetch/$s_!MM-e!,w_1200,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd9ed1f28-fe92-4aaa-b7bb-eb2f0b44b235_1920x1080.png",
  },
  {
    title: "How Creativity Can Transform AI Literacy and Privacy Awareness into Something Magical",
    subtitle: "Privacy Village",
    description: "By Mert Can Boyar, Founder of Compliance Detective — the Creative Privacy Framework in action.",
    date: "Jan 12, 2025",
    href: "https://blog.privacyquest.org/p/how-creativity-can-transform-ai-literacy",
    image:
      "https://substackcdn.com/image/fetch/$s_!gT6D!,w_1200,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6630b941-35d5-4f0f-816e-bb7aa1a0cead_2048x1028.webp",
  },
  {
    title: "A Serious Privacy Game: Exciting Updates in Our Creative Compliance Journey!",
    subtitle: "Privacy Village",
    description: "The first-ever serious compliance simulator, set in a world where corporate politics collide with privacy risk.",
    date: "Sep 11, 2024",
    href: "https://blog.privacyquest.org/p/a-serious-privacy-gameexciting-updates",
    image:
      "https://substackcdn.com/image/fetch/$s_!5Y0l!,w_1200,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5308336e-9ec8-4d20-8cd0-60c9c8cd99f2_2688x1755.jpeg",
  },
  // --- Medium (Verilogy / @mcboyar) ---
  {
    title: "The (?) Final Frontier: Meta Verse and Digital Rights",
    subtitle: "Verilogy — Humanizing Privacy (Medium)",
    description: "On the privacy and digital rights implications of the metaverse race.",
    date: "Oct 31, 2021",
    href: "https://medium.com/verilogy/the-final-frontier-meta-verse-and-digital-rights-880cb373f807",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*RkQ8g_FIPRMxFoU9vOB2iA.png",
  },
  {
    title: "Verilogy Update #2",
    subtitle: "Verilogy — Humanizing Privacy (Medium)",
    description: "Updates from the Verilogy journey.",
    date: "Aug 2, 2021",
    href: "https://medium.com/verilogy/verilogy-update-2-740ac36c9ded",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*pDY3NtvvJ0AY0jqAEG4A6g.jpeg",
  },
  {
    title: "Happy Data Privacy Day: 5 Tips to Own Your Privacy",
    subtitle: "Verilogy — Humanizing Privacy (Medium)",
    description: "Practical tips for taking control of your personal data.",
    date: "Jan 28, 2021",
    href: "https://medium.com/verilogy/happy-data-privacy-day-5ca969dbf5e5",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*szAdMQTzofoamJ9NrdxeGA.png",
  },
  {
    title: "Don't Tech Giants Already Know Everything About Me? WHAT'S UP With This New Policy?",
    subtitle: "Verilogy — Humanizing Privacy (Medium)",
    description: "A deep dive into the privacy practices of WhatsApp.",
    date: "Jan 11, 2021",
    href: "https://medium.com/verilogy/dont-tech-giants-already-know-everything-about-me-what-s-up-with-this-new-policy-272b9a8eaf4d",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*RrG-sNoifEcMu9jbNGlweg.jpeg",
  },
  {
    title: "Oyunlar, Çocuklar ve Kişisel Veriler",
    subtitle: "Verilogy — Humanizing Privacy (Medium)",
    description: "Turkish-language piece on games, game companies, and children's data privacy risks.",
    date: "Mar 1, 2020",
    href: "https://medium.com/verilogy/oyunlar-%C3%A7ocuklar-ve-ki%C5%9Fisel-veriler-cfbdd1308573",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*xNMDZEk75zaCpDEiQTv-VA.jpeg",
  },
  {
    title: "Cambridge Analytica: Ne Ders Çıkartılmalı?",
    subtitle: "Medium (@mcboyar)",
    description: "Turkish-language piece on lessons from the Cambridge Analytica scandal and voter data mining.",
    date: "Jan 1, 2020",
    href: "https://medium.com/@mcboyar/cambridge-analytica-ne-ders-%C3%A7%C4%B1kart%C4%B1lmal%C4%B1-fbf715a74a69",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*rYbcwfHOlgqZJbxPZQQX7Q.jpeg",
  },
  {
    title: "Kayıt Yönetimi — Veri Güvenliği 101 Serisi #5",
    subtitle: "Verilogy — Humanizing Privacy (Medium)",
    description: "Part 5 of the Data Security 101 series, on records management.",
    date: "Oct 30, 2019",
    href: "https://medium.com/verilogy/veri-g%C3%BCvenli%C4%9Fi-101-serisi-f2e83557c3d8",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*rPaDLqRbIlQybDsEc5deIg.jpeg",
  },
  {
    title: "Açık Rızanın Geçerliliği — Veri Güvenliği 101 Serisi #4",
    subtitle: "Verilogy — Humanizing Privacy (Medium)",
    description: "Part 4 of the Data Security 101 series, on the validity of explicit consent.",
    date: "Oct 30, 2019",
    href: "https://medium.com/verilogy/veri-g%C3%BCvenli%C4%9Fi-serisi-101-244b419cf957",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*LtH5NyXil76YLiThibsReA.jpeg",
  },
  {
    title: "Açık Rıza — Veri Güvenliği 101 Serisi #3",
    subtitle: "Verilogy — Humanizing Privacy (Medium)",
    description: "Part 3 of the Data Security 101 series, on explicit consent.",
    date: "Oct 21, 2019",
    href: "https://medium.com/verilogy/veri-g%C3%BCvenli%C4%9Fi-101-serisi-f6edb6bb5264",
    image: "https://miro.medium.com/v2/resize:fit:1200/1*z5sGJuWoz02x3uSBaF4tLg.jpeg",
  },
  // --- LinkedIn Newsletter: Hitchhiker's Guide to Privacy ---
  // EDIT ME: LinkedIn blocks scraping, so no cover images could be pulled
  // for these — they'll render as text-only cards. Grab screenshots
  // yourself and add an `image` field if you want covers here.
  {
    title: "Hitchhiker's Guide To Privacy Engineering — Issue #1: The Prologue",
    subtitle: "LinkedIn Newsletter",
    description: "The prologue to the cyberpunk, AI-meets-privacy-engineering comic book and knowledgebase.",
    href: "https://www.linkedin.com/pulse/hitchhikers-guide-privacy-engineering-issue-1-prologue-boyar",
  },
  {
    title: "Hitchhiker's Guide to Privacy Engineering — Early Access Issue #2",
    subtitle: "LinkedIn Newsletter",
    description: "Early access to the second issue of the series.",
    href: "https://www.linkedin.com/pulse/hitchhikers-guide-privacy-engineering-early-access-issue-boyar",
  },
  {
    title: "Hitchhiker's Guide To Privacy Engineering Chapter 3: How the Internet Works?",
    subtitle: "LinkedIn Newsletter",
    description: "Chapter 3 of the series, covering internet fundamentals through a privacy lens.",
    href: "https://www.linkedin.com/pulse/hitchhikers-guide-privacy-engineering-chapter-3-how-internet-boyar",
  },
  {
    title: "Hitchhiker's Guide To Privacy Engineering Chapter 7: Quantum & Privacy",
    subtitle: "LinkedIn Newsletter",
    description: "Chapter 7 of the series, on quantum computing and its privacy implications.",
    href: "https://www.linkedin.com/pulse/hitchhikers-guide-privacy-engineering-chapter-7-quantum-boyar",
  },
  {
    title: "Hitchhiker's Guide To Privacy Engineering Chapter 8: Mobile",
    subtitle: "LinkedIn Newsletter",
    description: "Chapter 8 of the series, on mobile app privacy.",
    href: "https://www.linkedin.com/pulse/hitchhikers-guide-privacy-engineering-chapter-8-mobile-mert-can-boyar",
  },
  {
    title: "Hitchhiker's Guide To Privacy Engineering",
    subtitle: "LinkedIn Newsletter",
    description: "Overview of the story-driven, immersive privacy engineering glossary and knowledgebase project.",
    href: "https://www.linkedin.com/pulse/hitchhikers-guide-privacy-engineering-mert-can-boyar",
  },
];

export const podcasts = [
  {
    title: "Games to Learn AI Security and Privacy",
    subtitle: "AI Security Update",
    description:
      "How games, musicals, and comic books make AI ethics, privacy-enhancing tech, and AI regulation engaging instead of boring.",
    date: "Jun 15, 2026",
    href: "https://open.spotify.com/episode/4imuaq2lfS6cfOGrRcyDdB",
    image: "https://i.scdn.co/image/ab6765630000ba8af6bca4efa9708a28010cccd3",
  },
  {
    title: "Senior Associate at Karaduman Esin and Director of Privacy Innovation Lab",
    subtitle: "Careers in Data Privacy",
    description:
      "A full career conversation — from Istanbul, founding Verilogy, and helping clients navigate the newest technology.",
    date: "Oct 28, 2025",
    href: "https://podcasts.apple.com/ca/podcast/mert-can-boyar-senior-associate-at-karaduman-esin-and/id1550015109?i=1000733906322",
    image: mertBoyarHeadshot,
  },
  {
    title: "The Hitchhiker's Guide to Privacy Engineering & Creative Privacy",
    subtitle: "S1E4 — The Shifting Privacy Left Podcast",
    description:
      "Guest appearance discussing privacy engineering, the Privacy Innovation Lab, and the \"Hitchhiker's Guide to Privacy Engineering\" passion project.",
    date: "Nov 15, 2022",
    href: "https://podcasts.apple.com/us/podcast/s1e4-the-hitchhikers-guide-to-privacy-engineering/id1651019312?i=1000586232122",
    image: shiftingPrivacyLeftCover,
  },
  {
    title: "Ece Çiftçi ile Kendi Hikâyesinin Kahramanları #8",
    subtitle: "Aposto Altı Otuz",
    description:
      "Turkish-language guest interview on the path from musician to lawyer to founder of Verilogy to educator.",
    date: "Jan 5, 2022",
    href: "https://podcasts.apple.com/us/podcast/ece-%C3%A7ift%C3%A7i-ile-kendi-hik%C3%A2yesinin-kahramanlar%C4%B1-8-mert/id1488399831?i=1000547007945",
    image: eceCiftciCover,
  },
  {
    title: "[S1E3] KVKK Güncel Kurul Kararları & Analiz 2",
    subtitle: "Kişisel Verilerin Korunması & Gri Alanlar — co-host",
    description:
      "Co-hosted with Av. Burak Özdemir, guest Av. Bulut Girgin — Turkish data protection developments, EU Data Protection Board updates, and competition law's overlap with KVKK.",
    date: "Feb 19, 2020",
    href: "https://open.spotify.com/episode/6jfFntzFQRGLsdfola6TLG",
    image: "https://i.scdn.co/image/ab6765630000ba8aa2b83e7e562517b38fc779e8",
  },
  {
    title: "[S1E2] Bir İnsan Hakkı Olarak Kişisel Verilerin Korunması",
    subtitle: "Kişisel Verilerin Korunması & Gri Alanlar",
    description:
      "Personal data protection as a human right — privacy, fundamental rights and freedoms, guest Av. Çiğdem Çımrın.",
    date: "Jan 10, 2020",
    href: "https://open.spotify.com/episode/3UM3Edvn72M2Y32NLYjpIv",
    image: "https://i.scdn.co/image/ab6765630000ba8adb2fa62327a2c7daa363d759",
  },
  {
    title: "[S1E1] KVKK Güncel Kurul Kararları & Analiz 1",
    subtitle: "Kişisel Verilerin Korunması & Gri Alanlar — co-host",
    description:
      "Co-hosted with Av. Burak Özdemir — the scope of Turkey's Personal Data Protection Law, local and global board decisions. Season 1, episode 1.",
    date: "Nov 24, 2019",
    href: "https://open.spotify.com/episode/0B08sGYaI8JCG7S2zXVRJg",
    image: "https://i.scdn.co/image/ab6765630000ba8adb49c03a3b64a98197c07bef",
  },
];

export const videos = [
  {
    title: "Games to Learn AI Security and Privacy With Mert Can Boyar",
    subtitle: "AI Security Update",
    description: "Games, musicals, and comic books as tools for teaching AI ethics and privacy engineering.",
    href: "https://www.youtube.com/watch?v=S0lmyciCEiY",
    image: "https://i.ytimg.com/vi/S0lmyciCEiY/hqdefault.jpg",
  },
  {
    title: "S1E4: The Hitchhiker's Guide to Privacy Engineering & Creative Privacy",
    subtitle: "The Shifting Privacy Left Podcast (video)",
    description: "Video version of the Shifting Privacy Left episode with Debra Farber.",
    href: "https://www.youtube.com/watch?v=O9Ejmh-DLuo",
    image: "https://i.ytimg.com/vi/O9Ejmh-DLuo/hqdefault.jpg",
  },
  {
    title: "LegalTech Startup Spotlight w/ Mert Can Boyar",
    subtitle: "The Law of Tech",
    description: "On founding Verilogy and the gaps and opportunities in the privacy tech space.",
    href: "https://www.youtube.com/watch?v=du5-RuRnUm4",
    image: "https://i.ytimg.com/vi/du5-RuRnUm4/hqdefault.jpg",
  },
  {
    title: "Sonat Kaymaz ve Ömer Erkmen ile Yeni Nesil Kafası, Bölüm 58",
    subtitle: "EKOTÜRK TV",
    description: "Turkish-language talk show appearance.",
    href: "https://www.youtube.com/watch?v=lZu4FkG0WJ4",
    image: "https://i.ytimg.com/vi/lZu4FkG0WJ4/hqdefault.jpg",
  },
  {
    title: "[Açık Kürsü] 30. Bölüm: Veri Mahremiyeti",
    subtitle: "Açık Veri ve Teknoloji Derneği",
    description: "Turkish-language talk on data privacy — \"Open Forum\" episode 30.",
    href: "https://www.youtube.com/watch?v=LsOS0u9Sh5U",
    image: "https://i.ytimg.com/vi/LsOS0u9Sh5U/hqdefault.jpg",
  },
  {
    title: "Gri Bölge Yuvarlak Masa Toplantısı 3: Dijital Mahremiyet ve Veri Gizliliği",
    subtitle: "Round table, with Av. Yalçın Umut Talay",
    description: "Panel discussion on digital privacy and data protection.",
    date: "Jan 17, 2021",
    href: "https://www.youtube.com/watch?v=33By7nmZ3FE",
    image: "https://i.ytimg.com/vi/33By7nmZ3FE/hqdefault.jpg",
  },
  {
    title: "Verilogy — Mert Can Boyar + Sertifier — Arda Helvacılar",
    subtitle: "Istanbul Legal Hackers",
    description: "Lightning talk on Verilogy at an Istanbul Legal Hackers event.",
    href: "https://www.youtube.com/watch?v=BfjorRfW24A",
    image: "https://i.ytimg.com/vi/BfjorRfW24A/hqdefault.jpg",
  },
  {
    title: "Mert Can Boyar — KVKK",
    subtitle: "GmPly Channel",
    description: "Turkish-language talk on Turkey's Personal Data Protection Law (KVKK).",
    href: "https://www.youtube.com/watch?v=k1i9O1eGHzE",
    image: "https://i.ytimg.com/vi/k1i9O1eGHzE/hqdefault.jpg",
  },
  {
    title: "\"KVKK İlgili Kişi Araştırması ve Sonuçları\" — Bölüm 489",
    subtitle: "Dijital Hayat",
    description: "TV appearance discussing KVKK data subject research and findings.",
    href: "https://www.youtube.com/watch?v=GsFo_dBPnEI",
    image: "https://i.ytimg.com/vi/GsFo_dBPnEI/hqdefault.jpg",
  },
  {
    title: "Verilogy Workup Demo Day Sunumu",
    subtitle: "Workup İş Bankası",
    description: "Verilogy's pitch at the Workup accelerator's Demo Day.",
    href: "https://www.youtube.com/watch?v=mGzbmADiWoE",
    image: "https://i.ytimg.com/vi/mGzbmADiWoE/hqdefault.jpg",
  },
  {
    title: "Workup'lı Verilogy ile tanış!",
    subtitle: "Workup İş Bankası",
    description: "Introduction to Verilogy as part of the Workup startup program.",
    href: "https://www.youtube.com/watch?v=_oioRsZ0UYI",
    image: "https://i.ytimg.com/vi/_oioRsZ0UYI/hqdefault.jpg",
  },
];

export const news = [
  {
    title: "Gamify Your Training To De-Risk Digital And AI Projects",
    subtitle: "Forbes",
    description:
      "Features Mert as founder of Privacy Village, on using serious games to teach privacy engineering and AI literacy.",
    date: "Jan 22, 2025",
    href: "https://www.forbes.com/sites/abigaildubiniecki/2025/01/22/gamify-your-training-to-de-risk-digital-and-ai-projects/",
    image:
      "https://imageio.forbes.com/specials-images/imageserve/678ecfcc19bee93d94f6c3c4/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds",
  },
  {
    title: "Rethinking employee upskilling for the future of privacy and AI compliance",
    subtitle: "Didomi — The Privacy Soapbox",
    description:
      "Op-ed by Mert Can Boyar on gamifying privacy and AI compliance training through the Creative Privacy Framework.",
    date: "Oct 3, 2024",
    href: "https://www.didomi.io/blog/mert-can-boyar-privacy-soapbox",
    image:
      "https://cdn.prod.website-files.com/6685c681f5e9bee32ba2db9f/690dd401385e6df302700266_Mert%20Can%20Boyar.avif",
  },
  {
    title: "Didomi Data Privacy Expert Roundup 2025",
    subtitle: "Didomi",
    description: "Contributor to Didomi's panel of 8 privacy experts on the biggest trends to watch for 2025.",
    href: "https://www.didomi.io/resources/data-privacy-expert-roundup-2025",
    image:
      "https://cdn.prod.website-files.com/6685c681f5e9bee32ba2db9f/679b91cd3b70d6ff1c823c2a_Didomi-%202025%20expert%20roundup.avif",
  },
  {
    title: "Didomi Data Privacy Expert Roundup 2024",
    subtitle: "Didomi",
    description: "Contributor to Didomi's panel of 17 privacy experts on the top data privacy trends for 2024.",
    href: "https://www.didomi.io/fr/ressources/data-privacy-trends",
    image:
      "https://cdn.prod.website-files.com/6685c681f5e9bee32ba2db9f/66c68243c37c06871d93ef3d_66c51d1cb521a3b125b9bd1f_Didomi-experts.webp",
  },
  {
    title: "Verilogy, Startup Wise Guys'tan 4.8 milyon TL değerleme ile yatırım aldı",
    subtitle: "egirişim",
    description:
      "Coverage of Verilogy's investment round from Startup Wise Guys' fund, founded by Mert Can Boyar.",
    date: "May 11, 2020",
    href: "https://egirisim.com/2020/05/11/verilogy-startup-wise-guystan-4-8-milyon-tl-degerleme-ile-yatirim-aldi/",
    image: "https://egirisim.com/wp-content/uploads/2020/05/verilogy-startup.jpeg",
  },
  {
    title: "7 Cybersecurity Startups to Look Out For — Second CyberNorth Batch Announced",
    subtitle: "Startup Wise Guys",
    description: "Verilogy named among 7 international teams selected for the CyberNorth acceleration program.",
    date: "Mar 4, 2020",
    href: "https://startupwiseguys.com/news/7-cybersecurity-startups-to-look-out-for-second-cybernorth-batch-announced/",
    image: "https://startupwiseguys.com/wp-content/uploads/2020/03/RENE_LUTTERUS-5784.jpg",
  },
  {
    title: "Veri güvenliği platformu: Verilogy",
    subtitle: "Workup İş Bankası",
    description:
      "Feature on Verilogy's platform for KVKK, GDPR, and CCPA compliance, co-founded by Mert Can Boyar.",
    href: "https://www.workup.ist/workup-blog/%C5%9Firketlerin-kvkk%2C-gdpr-veya-ccpa-uyum-s%C3%BCre%C3%A7lerinde-kar%C5%9F%C4%B1la%C5%9Ft%C4%B1%C4%9F%C4%B1-operasyonel-zorluklara-%C3%A7%C3%B6z%C3%BCmler-sunan-veri-g%C3%BCvenli%C4%9Fi-platformu%3A-verilogy",
    image:
      "https://cdn.prod.website-files.com/699c2360b686b0283d483232/699c2360b686b0283d4834c3_S%CC%A7irketlerin%20KVKK.jpeg",
  },
];

export const games = [
  {
    title: "AI Safety Lab",
    subtitle: "ComplianceSim",
    description:
      "A 3D scenario lab where teams practice AI safety and compliance by investigating a fully interactive virtual office — 11 scenarios, 20 minutes, built for the whole workforce.",
    tags: ["3D", "Serious Game", "AI Safety"],
    href: "https://compliancesim.com/ai-safety-lab",
    image: "https://cdn.compliancesim.com/simulator/game-hero-banner.png",
  },
  {
    title: "3:00 Minutes of Hell",
    subtitle: "Unity Play",
    description:
      "A first-person mini horror game set in an abandoned industrial basement — a demo built to sharpen Unity skills.",
    tags: ["Unity", "Horror", "First-Person"],
    href: "https://play.unity.com/tr/games/48c4ee8b-b0a1-4b4a-bd27-79441964e4af/300-minutes-of-hell",
    image: "https://play.unity.com/api/v1/files/file/a29595f8-f5b0-41a6-91c5-8f131cea574b/content",
  },
];

export const music = [
  {
    title: "Resurrection",
    subtitle: "Album — TAC Echo",
    description: "An 8-track album, 2019 — Turkish alternative rock.",
    date: "2019",
    href: "https://open.spotify.com/album/4bWCYwiLbuL12YR1rHhzgW",
    image: "https://i.scdn.co/image/ab67616d0000b27379cd1964f6564f124b5f3a71",
  },
  {
    title: "Manque",
    subtitle: "Artist",
    description: "\"La musique me MANQUE\" — a Turkish alt-pop project.",
    href: "https://open.spotify.com/artist/7GBt2j2Ys03kJozDBjh694",
    image: "https://i.scdn.co/image/ab6761610000e5eb6acd4d7ab7121efccba9dfe1",
  },
];
