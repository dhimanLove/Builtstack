import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import LazyImage from '@/components/LazyImage';
import { Skeleton } from '@/components/ui/skeleton';
import Seo from '@/components/Seo';
import { PAGE_SEO } from '@/lib/seo';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SERIF = { fontFamily: '"Newsreader", Georgia, serif', fontWeight: 300 };
const SANS = { fontFamily: '"Figtree", system-ui, sans-serif' };
const FONTS =
  'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500&family=Newsreader:opsz,wght@6..72,300;6..72,400&display=swap';

// type decides which filter a project appears under: 'client' or 'product'.
// A project without a url renders as an empty slot. Replace 4-6 with real ones.
const PROJECTS = [
  { title: 'Caveman', type: 'product', image: '/projects/caveman.png', category: 'SaaS', url: 'https://caveman.runs-on.dev/' },
  { title: 'Chartered Solution', type: 'client', image: '/projects/ca.png', category: 'CA', url: 'https://www.charteredsolution.com/' },
 
  {
    title: 'Admin Panel',
    type: 'client',
    image: '/projects/pannel.png',
    category: 'Dashboard design',
    url: 'https://adminn-silk.vercel.app',
  },
  {
    title: 'Neeraj Dental',
    type: 'client',
    image: '/projects/neerajdental.png',
    category: 'Healthcare software',
    url: 'https://neeraj-dental-clnc.vercel.app',
  },
  {
    title: 'Grog',
    type: 'product',
    image: '/projects/grogg.png',
    category: 'Product',
    url: 'https://grog-brown.vercel.app/',
  },
   { title: 'Blessma Consultants', type: 'client', image: '/projects/blesma.png', category: 'Compliance Consulting', url: 'https://blesma-consultants.vercel.app/' },
  { title: 'Indore  CA', type: 'client', image: '/projects/caindore.png', category: 'Indore CA', url: 'https://ca-i-ndore.vercel.app/' },

    ];

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Clients', value: 'client' },
  { label: 'Our Products', value: 'product' },
];

const meta = PAGE_SEO.work;

function ProjectImage({ project }: { project: (typeof PROJECTS)[number] }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-10 transition-opacity duration-500 ${
          loaded ? 'pointer-events-none opacity-0' : ''
        }`}
      >
        <Skeleton className="h-full w-full rounded-none" />
      </div>
      <LazyImage
        src={project.image}
        alt={`${project.title} screenshot`}
        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.025] motion-reduce:transform-none"
        wrapperClassName="absolute inset-0"
        objectFit="cover"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </>
  );
}

export default function WorkPage() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState('all');
  const visible = PROJECTS.filter((p) => filter === 'all' || p.type === filter);

  const reveal = (delay = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <>
      <Seo title={meta.title} description={meta.description} path={meta.path} />
      <link rel="stylesheet" href={FONTS} />

      <main
        className="min-h-screen"
        style={{ ...SANS, background: 'var(--section-bg, hsl(var(--bg)))' }}
      >
        <div className="mx-auto w-full max-w-[1800px] px-6 pb-32 pt-32 md:px-12 md:pt-40 xl:px-20">
          <motion.h1
            {...reveal()}
            style={SERIF}
            className="text-4xl leading-tight tracking-tight text-[var(--heading-color)] md:text-6xl"
          >
            Check our recent work
          </motion.h1>

          <div role="group" aria-label="Filter projects" className="mt-12 flex flex-wrap justify-end gap-3">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={`min-h-11 min-w-24 rounded-lg border px-5 text-sm transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)] ${filter === f.value
                    ? 'border-[var(--lime)] bg-[var(--lime)] text-[var(--on-lime)]'
                    : 'border-[var(--card-border)] text-[var(--body-color)] hover:border-[var(--lime)]'
                  }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <section aria-label="Projects" className="mt-10 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-14 xl:gap-y-20">
            {visible.map((project, i) => {
              const Card = project.url ? 'a' : 'div';
              return (
                <motion.article key={`${filter}-${project.title}`} {...reveal((i % 3) * 0.1)}>
                  <Card
                    {...(project.url && { href: project.url, target: '_blank', rel: 'noopener noreferrer' })}
                    className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)]">
                      {project.image ? (
                        <ProjectImage project={project} />
                      ) : (
                        <span className="absolute inset-0 flex items-center justify-center text-sm text-[var(--text-faint)]">
                          {project.title}
                        </span>
                      )}
                    </div>
                    <h2 style={SERIF} className="mt-4 text-2xl text-[var(--heading-color)] transition-colors duration-500 group-hover:text-[var(--lime)]">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-sm text-[var(--text-faint)]">{project.category}</p>
                  </Card>
                </motion.article>
              );
            })}
          </section>
        </div>
      </main>
    </>
  );
}