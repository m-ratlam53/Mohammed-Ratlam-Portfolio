import ContactSection from '../components/ContactSection'
import Hero from '../components/Hero'
import Showcase from '../components/Showcase'
import Skills from '../components/Skills'
import Timeline from '../components/Timeline'

function Section({ id, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap py-20 sm:py-28">
      <h2 id={`${id}-title`} className="text-[clamp(2.5rem,6vw,4.75rem)]">{title}</h2>
      {intro && <p className="mt-4 max-w-[36rem] text-lg text-muted">{intro}</p>}
      <div className="mt-12 sm:mt-16">{children}</div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <title>Mohammed Ratlam Wala | Software Developer</title>
      <Hero />
      <section id="projects" aria-labelledby="projects-title" className="-scroll-mt-6">
        <h2 id="projects-title" className="sr-only">Projects</h2>
        <Showcase />
      </section>
      <Section id="skills" title="What I work with">
        <Skills />
      </Section>
      <Section id="experience" title="Experience and education">
        <Timeline />
      </Section>
      <section id="about" aria-labelledby="about-title" className="border-y border-line bg-surface">
        <div className="wrap py-20 sm:py-28">
          <h2 id="about-title" className="text-xl text-accent sm:text-2xl">About me</h2>
          <p className="mt-5 max-w-[62rem] font-display text-[clamp(1.75rem,4.1vw,3.5rem)] leading-[1.12] font-bold tracking-[-0.015em]">
            I’m Mohammed, a full-stack developer based in Indore. I like taking a product all the way from first commit to live domain, and I’ve done that for client businesses as well as my own projects.
          </p>
        </div>
      </section>
      <Section id="contact" title="Let’s work together.">
        <ContactSection />
      </Section>
    </>
  )
}
