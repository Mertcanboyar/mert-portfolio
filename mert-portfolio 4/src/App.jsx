import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Section from "./components/Section";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { profile, projects, blogs, podcasts, videos, news, games, music } from "./data/content";

const featuredGallery = [
  { ...projects[0], label: "Project" },
  { ...games[0], label: "Game" },
  { ...podcasts[0], label: "Podcast" },
  { ...videos[0], label: "Video" },
  { ...music[0], label: "Music" },
  { ...projects[1], label: "Project" },
  { ...news[0], label: "News" },
  { ...games[1], label: "Game" },
].filter((item) => item.image);

function App() {
  return (
    <div className="min-h-screen bg-[#050508]">
      <Nav name={profile.name} />
      <Hero
        name={profile.name}
        tagline={profile.tagline}
        bio={profile.bio}
        socials={profile.socials}
        photo={profile.heroPhoto}
      />

      <Gallery items={featuredGallery} />

      <About
        name={profile.name}
        tldr={profile.aboutTldr}
        paragraphs={profile.about}
        photo={profile.aboutPhoto}
        gallery={profile.gallery}
      />

      <Section id="projects" eyebrow="Works in progress" title="Projects" accent="blue" items={projects} />
      <Section id="news" eyebrow="Press & mentions" title="News" accent="red" items={news} />
      <Section id="podcast" eyebrow="On air" title="Podcast" accent="pink" items={podcasts} />
      <Section id="videos" eyebrow="Moving image" title="Videos" accent="purple" items={videos} />
      <Section id="games" eyebrow="Interactive works" title="Games" accent="green" items={games} />
      <Section id="music" eyebrow="Sound & composition" title="Music" accent="orange" items={music} />
      <Section id="blog" eyebrow="Field notes" title="Blog" accent="yellow" items={blogs} />

      <Contact email={profile.email} socials={profile.socials} />
      <Footer name={profile.name} />
    </div>
  );
}

export default App;
