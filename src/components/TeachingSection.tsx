import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { COURSES } from '../data/portfolioData';

export function TeachingSection() {
  const [coursesExpanded, setCoursesExpanded] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <section
      id="book"
      aria-labelledby="book-heading"
      className="py-12 border-t border-slate-200/80"
    >
      <h2
        id="book-heading"
        className="font-serif text-[1.65rem] sm:text-[1.75rem] font-normal tracking-tight text-slate-900 text-center mb-8"
      >
        Book &amp; Teaching
      </h2>

      {/* Editorial Monograph Feature */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-7">
        {/* Actual Published Book Cover */}
        <a
          href="https://campusebookstore.com/searchproduct/ebookdetail.aspx?ID=9740529"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Pearls and Perils of Machine Learning on Campus eBookstore"
          className="group w-36 sm:w-40 shrink-0 aspect-[3/4] rounded-md overflow-hidden bg-slate-100 border border-slate-200/90 shadow-xs transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800"
        >
          {coverFailed ? (
            <div className="w-full h-full bg-slate-900 text-white p-5 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[9.5px] tracking-widest text-slate-400">
                  MASON KADEM
                </p>
                <div className="w-6 h-px bg-teal-500 mt-2.5 mb-3" />
                <p className="font-serif text-[16px] leading-snug text-white">
                  Pearls and Perils of Machine Learning
                </p>
              </div>
              <p className="font-mono text-[9px] text-slate-400 pt-3 border-t border-slate-800">
                Textbook
              </p>
            </div>
          ) : (
            <img
              src="./pearls-and-perils-cover.jpg"
              alt="Book cover of Pearls and Perils of Machine Learning by Mason Kadem"
              referrerPolicy="no-referrer"
              onError={() => setCoverFailed(true)}
              className="w-full h-full object-cover"
            />
          )}
        </a>

        {/* Book Details */}
        <div className="min-w-0 text-center sm:text-left">
          <h3 className="font-serif text-xl font-medium text-slate-900 leading-snug">
            <a
              href="https://campusebookstore.com/searchproduct/ebookdetail.aspx?ID=9740529"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-800 transition-colors"
            >
              Pearls and Perils of Machine Learning
            </a>
          </h3>

          <p className="mt-2.5 text-[16.5px] leading-[1.76] text-slate-800">
            An applied machine learning textbook focused on both foundational
            methods and real-world failure modes. Adopted across five academic
            courses I developed, including a current graduate course at McMaster
            University, and recognized on Mohawk College National Authors Day.
          </p>

          <div className="mt-3.5 flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs font-mono">
            <a
              href="https://campusebookstore.com/searchproduct/ebookdetail.aspx?ID=9740529"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800 transition-colors"
            >
              [Campus eBookstore]
            </a>
            <a
              href="https://www.mohawknewsdesk.ca/mohawk-college-celebrates-authors-in-its-midst-on-national-authors-day/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-800 hover:text-teal-950 underline underline-offset-4 decoration-teal-800/35 hover:decoration-teal-800 transition-colors"
            >
              [Authors Day Feature]
            </a>
          </div>
        </div>
      </div>

      {/* Expandable 21-course list */}
      <div className="mt-7 pt-5 border-t border-slate-200/70">
        <button
          type="button"
          onClick={() => setCoursesExpanded((prev) => !prev)}
          aria-expanded={coursesExpanded}
          className="inline-flex items-center gap-1.5 text-sm text-teal-800 hover:text-teal-950 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 rounded-sm"
        >
          {coursesExpanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
          <span>
            {coursesExpanded
              ? 'Hide course list'
              : 'View all 21 courses taught & developed across 6 institutions'}
          </span>
        </button>

        {coursesExpanded && (
          <ul className="mt-4 pt-4 border-t border-slate-200/70 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
            {COURSES.map((course, idx) => (
              <li
                key={`${course.code}-${idx}`}
                className="leading-snug text-slate-800"
              >
                <span className="font-mono text-xs text-slate-900">
                  {course.code}
                </span>
                <span aria-hidden="true" className="mx-1.5 text-slate-300">
                  ·
                </span>
                <span>{course.title}</span>{' '}
                <span className="text-xs text-slate-500">
                  ({course.institution}
                  {course.role ? `, ${course.role}` : ''})
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
