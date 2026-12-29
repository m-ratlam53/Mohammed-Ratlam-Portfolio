import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon'
import Shot from '../components/Shot'
import { person, projects } from '../data'
import NotFound from './NotFound'

export default function Project() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  if (i < 0) return <NotFound />
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]

  return (
    <article key={slug}>
      <title>{`${p.name} case study | ${person.name}`}</title>
      <div className="text-white" style={{ background: p.color }}>
        <div className="wrap pt-6">
          <Link to="/#projects" className="link text-white"><Icon name="left" /> Back to projects</Link>
          <div className="mt-6 grid items-end gap-x-16 gap-y-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h1 className="text-[clamp(3rem,9vw,7rem)] leading-[0.95] tracking-[-0.025em]">{p.name}</h1>
              <p className="mt-6 max-w-[38rem] text-lg sm:text-xl">{p.summary}</p>
              <div className="mt-8">
                <a href={p.url ?? p.code} target="_blank" rel="noreferrer" className="btn border-transparent bg-white text-[#111] hover:bg-white/85">{p.url ? 'Visit site' : 'View code'} <Icon name="out" /></a>
                {p.urlNote && <p className="mt-3 text-sm text-white/85">{p.urlNote}</p>}
              </div>
            </div>
            <dl className="space-y-4">
              {[['Role', p.role], ['Timeline', p.timeline], ['Stack', p.stack]].filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="border-t border-white/25 pt-3">
                  <dt className="text-sm text-white/80">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      {/* The colour ends halfway down the cover image, never behind the text. */}
      <div className="pt-14" style={{ background: `linear-gradient(${p.color} 55%, transparent 55%)` }}>
        <div className="wrap">
          <div style={{ viewTransitionName: 'cover' }}>
            <Shot image={p.cover} phone={p.phone} from={{ x: 24, y: 0 }} eager />
          </div>
        </div>
      </div>

      <div className="wrap mt-24 space-y-20 pb-24 sm:mt-32 sm:space-y-28">
        {p.sections.map((s, n) => (
          <section key={s.title} className={`grid items-center gap-x-14 gap-y-7 ${s.image && n % 2 ? 'lg:grid-cols-[1.35fr_1fr]' : 'lg:grid-cols-[1fr_1.35fr]'}`}>
            <div className={s.image && n % 2 ? 'lg:order-2' : ''}>
              <h2 className="text-3xl sm:text-5xl">{s.title}</h2>
              {s.body.map((t) => <p key={t} className="mt-5 max-w-[36rem] text-lg">{t}</p>)}
            </div>
            {s.image && <Shot image={s.image} from={{ x: 10, y: n % 2 ? 24 : -24 }} />}
          </section>
        ))}
      </div>

      <Link to={`/projects/${next.slug}`} className="group block text-white" style={{ background: next.color }}>
        <span className="wrap block py-16 sm:py-24">
          <span className="block text-lg">Next project</span>
          <span className="mt-2 flex items-center gap-5 font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-none font-bold">
            {next.name}
            <span className="transition-transform duration-300 group-hover:translate-x-3"><Icon name="right" size={44} /></span>
          </span>
        </span>
      </Link>
    </article>
  )
}
