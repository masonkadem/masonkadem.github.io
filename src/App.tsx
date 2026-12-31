import { useState } from 'react';
import { Play } from 'lucide-react';
import { ConvexaCover } from './components/ConvexaCover';
import { CrimsonWaveBackground } from './components/CrimsonWaveBackground';
import { TeachingSection } from './components/TeachingSection';
import { VideoModal } from './components/VideoModal';
import { SCHOLAR_CITATIONS } from './data/portfolioData';

const TALK_VIDEO = {
  title: 'AI in Healthcare Rounds with Mason Kadem',
  subtitle:
    'Using AI in clinic and large-scale research · McMaster University Heersink School & DeGroote Hub',
  youtubeId: 'Gi_ymHMMfyM',
  youtubeUrl: 'https://www.youtube.com/watch?v=Gi_ymHMMfyM',
  thumbnailSrc: './yt-healthcare-rounds.jpg',
};

const QUICK_LINKS = [
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=DFb3ztIAAAAJ',
    external: true,
  },
  { label: 'CV', href: './assets/aistudio/Kadem_Academic_orig_344ad41f.pdf', external: true },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mkadem',
    external: true,
  },
  {
    label: 'Textbook',
    href: 'https://campusebookstore.com/book/EBook/9740529?ID=9740529',
    external: true,
  },
  {
    label: 'Game',
    href: 'https://convexa.researchonline.ca',
    external: true,
  },
];

function CiteGroup({ nums }: { nums: number[] }) {
  return (
    <span className="font-mono text-[13px] text-slate-500 whitespace-nowrap">
      [
      {nums.map((num, index) => {
        const paper = SCHOLAR_CITATIONS[num];
        if (!paper) return null;
        return (
          <span key={num}>
            <a
              href={paper.href}
              target="_blank"
              rel="noopener noreferrer"
              title={`${paper.title} (${paper.venue}, ${paper.year})`}
              className="text-teal-800 hover:text-teal-950 underline underline-offset-2 decoration-teal-800/35 hover:decoration-teal-800 transition-colors"
            >
              {num}
            </a>
            {index < nums.length - 1 && ', '}
          </span>
        );
      })}
      ]
    </span>
  );
}

export default function App() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [talkThumbFailed, setTalkThumbFailed] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-white text-slate-900">
      {/* Centered Hero & Bio over calm laminar silk wave backdrop */}
      <section
        aria-labelledby="bio-heading"
        className="relative overflow-hidden pt-11 sm:pt-14 pb-11"
      >
        <CrimsonWaveBackground />

        <div className="relative z-10 max-w-[760px] mx-auto px-6">
          {/* Compact Side-by-Side Portrait, Name, Subtitle & Links */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <div className="w-32 h-32 sm:w-36 sm:h-36 shrink-0 rounded-full overflow-hidden border border-teal-800/15 bg-slate-100 shadow-xs">
              {portraitFailed ? (
                <div className="w-full h-full flex items-center justify-center font-serif text-3xl text-slate-600">
                  MK
                </div>
              ) : (
                <img
                  src="./mason-portrait.jpg"
                  alt="Mason Kadem"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              )}
            </div>

            <div className="min-w-0 text-center sm:text-left">
              <h1
                id="bio-heading"
                className="font-serif text-[2.5rem] sm:text-[2.95rem] font-normal tracking-[-0.028em] text-slate-950 leading-[1.06] [font-optical-sizing:auto]"
              >
                Mason Kadem
              </h1>

              <p className="mt-1.5 text-[16px] text-slate-700 leading-snug">
                CIHR PhD Scholar at McMaster University
              </p>

              <div className="mt-3 space-y-1.5 text-[15px] text-slate-800">
                <p>
                  <a
                    href="mailto:mason.kadem@gmail.com"
                    className="font-mono text-[14px] text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800"
                  >
                    mason.kadem@gmail.com
                  </a>
                </p>

                <p className="leading-relaxed">
                  {QUICK_LINKS.map((link, index) => (
                    <span key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800 transition-colors"
                      >
                        {link.label}
                      </a>
                      {index < QUICK_LINKS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mx-2 text-slate-300"
                        >
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>

          {/* Bio Blurb */}
          <div className="mt-8 space-y-4 text-[16.5px] leading-[1.76] text-slate-800">
            <p>
              I am an AI researcher, entrepreneur, and educator with Computer
              Science PhD training in AI at{' '}
              <a
                href="https://www.mcmaster.ca"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800"
              >
                McMaster University
              </a>
              . I am the Co-Founder and Technical Lead at{' '}
              <a
                href="https://researchonline.ca"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800"
              >
                Ro
              </a>{' '}
              (safer health AI). I was an AI Researcher at{' '}
              <a
                href="https://vascularai.ca"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800"
              >
                Vascular AI
              </a>
              , sit on the Program Advisory Council for Digital Health, and was
              formerly a Professor of Computer Science and Digital Health.
            </p>

            <p>
              I study how neural networks make decisions and how principles from
              hemodynamics and cognition can make them more reliable. My work
              spans mechanistic interpretability and physiological signal
              fusion, contributing to AI safety across language and health AI.
            </p>

            <p>
              I have been awarded the CIHR Doctoral Award ($120,000), the{' '}
              <a
                href="https://healthinnovation.mcmaster.ca/residency-alumnus-awarded-90000-by-mitacs/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800"
              >
                MITACS Accelerate Entrepreneur Award
              </a>{' '}
              ($90,000), a Vanier nomination, the 1st Place Computing and
              Software Technical Award, a People&rsquo;s Choice Award, and a{' '}
              <a
                href="https://pubmed.ncbi.nlm.nih.gov/35015648/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800"
              >
                Featured Paper Award
              </a>
              . I have also filed a U.S. provisional patent, raised over
              $230,000 in independent research and commercialization funding,
              published across journals and conferences in AI,
              biomedical engineering, and neuroscience, and authored{' '}
              <a
                href="https://campusebookstore.com/book/EBook/9740529?ID=9740529"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800"
              >
                Pearls and Perils of Machine Learning
              </a>
              , adopted across five academic courses.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-[760px] mx-auto px-6">
        {/* Research Overview with inline Google Scholar paper citations */}
        <section
          id="research"
          aria-labelledby="research-heading"
          className="py-12 border-t border-slate-200/80"
        >
          <h2
            id="research-heading"
            className="font-serif text-[1.65rem] sm:text-[1.75rem] font-normal tracking-tight text-slate-900 text-center mb-6"
          >
            Research Overview
          </h2>

          <div className="space-y-4 text-[16.5px] leading-[1.76] text-slate-800">
            <p>
              Deep neural networks can match experts on many tasks, but are
              rarely trusted in high-stakes domains, in part because they can be
              right for the wrong reasons and in part because we do not
              understand their internal mechanisms. Understanding these
              models&rsquo; decision-making processes, or mechanistic
              interpretability, enables (1) accountability, safety, and control
              in high-stakes domains, (2) the study of digital brains and the
              emergence of cognition, and (3) discovery of new knowledge when AI
              systems outperform humans.
            </p>

            <p>
              To improve trust in deep networks, I develop methods for their
              understanding, design, and audit across language and health AI.
              Because biological systems have measurable ground-truth
              mechanisms, my technical work combines mechanistic
              interpretability <CiteGroup nums={[1, 2, 3]} /> with neural
              architectures grounded in principles from hemodynamics{' '}
              <CiteGroup nums={[2, 6, 7, 9, 10]} /> and cognition{' '}
              <CiteGroup nums={[11, 12]} />. When white-box access is missing, I
              develop causal black-box auditing methods that rely on physical
              laws.
            </p>

            <p>
              I also extend these methods to health AI, strengthening multimodal
              physiological signal fusion <CiteGroup nums={[2, 3, 4]} />,
              interpretable clinical decision support{' '}
              <CiteGroup nums={[3, 5, 6, 7]} />, and human-AI collaboration{' '}
              <CiteGroup nums={[8]} />. My research contributes to AI safety and
              AI for high-stakes decision-making.
            </p>
          </div>
        </section>

        {/* Book & Teaching */}
        <TeachingSection />

        {/* Convexa Math Game Feature */}
        <section
          id="convexa"
          aria-labelledby="convexa-heading"
          className="py-12 border-t border-slate-200/80"
        >
          <h2
            id="convexa-heading"
            className="font-serif text-[1.65rem] sm:text-[1.75rem] font-normal tracking-tight text-slate-900 text-center mb-8"
          >
            Interactive Math Game
          </h2>

          <article className="flex flex-col sm:flex-row items-center sm:items-start gap-7">
            <ConvexaCover />

            <div className="min-w-0 text-center sm:text-left">
              <h3 className="font-serif text-xl font-medium text-slate-900 leading-snug">
                <a
                  href="https://convexa.researchonline.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal-800 transition-colors"
                >
                  Convexa · Math Composition Deckbuilder
                </a>
              </h3>

              <p className="mt-2 text-[16.5px] leading-[1.76] text-slate-800">
                A math game that teaches convex optimization.
              </p>

              <div className="mt-3 text-xs font-mono">
                <a
                  href="https://convexa.researchonline.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800 transition-colors"
                >
                  [Play at convexa.researchonline.ca]
                </a>
              </div>
            </div>
          </article>
        </section>

        {/* Talks & Media */}
        <section
          id="talks"
          aria-labelledby="talks-heading"
          className="py-12 border-t border-slate-200/80"
        >
          <h2
            id="talks-heading"
            className="font-serif text-[1.65rem] sm:text-[1.75rem] font-normal tracking-tight text-slate-900 text-center mb-8"
          >
            Talks &amp; Media
          </h2>

          <div className="space-y-6">
            <article className="flex flex-col sm:flex-row items-start gap-5">
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                aria-label="Play AI in Healthcare Rounds with Mason Kadem"
                className="group relative w-full sm:w-48 aspect-video shrink-0 rounded-md overflow-hidden border border-slate-200 bg-slate-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
              >
                {talkThumbFailed ? (
                  <div className="w-full h-full flex items-center justify-center text-xs font-mono text-white">
                    Watch Talk
                  </div>
                ) : (
                  <img
                    src={TALK_VIDEO.thumbnailSrc}
                    alt="AI in Healthcare Rounds with Mason Kadem"
                    referrerPolicy="no-referrer"
                    onError={() => setTalkThumbFailed(true)}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                )}
                <span className="absolute right-2 bottom-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-950/80 text-white">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
              </button>

              <div className="min-w-0">
                <h3 className="text-[15.5px] font-medium text-slate-900 leading-snug">
                  <a
                    href={TALK_VIDEO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-teal-800 transition-colors"
                  >
                    {TALK_VIDEO.title}
                  </a>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {TALK_VIDEO.subtitle}
                </p>
                <div className="mt-1.5 flex items-center gap-4 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    className="text-teal-800 hover:text-teal-950 underline underline-offset-3 decoration-teal-800/35 hover:decoration-teal-800 cursor-pointer"
                  >
                    [Watch Video]
                  </button>
                  <a
                    href={TALK_VIDEO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-slate-900"
                  >
                    [YouTube]
                  </a>
                </div>
              </div>
            </article>

            <article>
              <h3 className="text-[15.5px] font-medium text-slate-900 leading-snug">
                NSERC CREATE sMAP Podcast · Host
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                Host of McMaster University&rsquo;s{' '}
                <em className="italic">Rethinking Mobility in Aging</em> podcast
                series on Apple Podcasts, interviewing researchers on aging,
                mobility, AI, and human-centered technology.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 mt-6">
        <div className="max-w-[760px] mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-500">
          <span>Mason Kadem · Dundas, Ontario</span>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <a
              href="mailto:mason.kadem@gmail.com"
              className="hover:text-teal-800 transition-colors"
            >
              Email
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="./assets/aistudio/Kadem_Academic_orig_344ad41f.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-800 transition-colors"
            >
              CV
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="https://scholar.google.com/citations?user=DFb3ztIAAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-800 transition-colors"
            >
              Scholar
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="https://www.linkedin.com/in/mkadem"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-800 transition-colors"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="https://convexa.researchonline.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-800 transition-colors"
            >
              Game
            </a>
          </div>
        </div>
      </footer>

      <VideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        title={TALK_VIDEO.title}
        subtitle={TALK_VIDEO.subtitle}
        youtubeId={TALK_VIDEO.youtubeId}
        youtubeUrl={TALK_VIDEO.youtubeUrl}
      />
    </div>
  );
}
