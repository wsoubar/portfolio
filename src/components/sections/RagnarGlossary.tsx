import { useLocale } from '../../i18n/locale'
import { glossary } from '../../i18n/glossary'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const notes = { Haystack: 'nota-haystack', BM25: 'nota-bm25' }

export function RagnarDecision({ text }: { text: string }) {
  return text.split(/\b(Haystack|BM25)\b/).map((part, index) => (
    part === 'Haystack' || part === 'BM25'
      ? <Link key={index} to={`#${notes[part]}`} className="font-semibold text-primary-700 underline underline-offset-4 dark:text-primary-300">
          {part}*
        </Link>
      : part
  ))
}

export function RagnarGlossary() {
  const { locale, copy } = useLocale()
  const text = glossary[locale]
  const { hash } = useLocation()

  useEffect(() => {
    const id = hash.slice(1)
    if (id === notes.Haystack || id === notes.BM25) {
      document.getElementById(id)?.focus()
    }
  }, [hash])

  return (
    <section aria-labelledby="ragnar-glossary-heading" className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-700 dark:bg-gray-800">
      <h2 id="ragnar-glossary-heading" className="mb-4 text-xl font-bold tracking-tight">{copy.glossary}</h2>

      <div className="space-y-6 text-gray-700 dark:text-gray-300">
        <div className="space-y-3">
          <h3 id={notes.Haystack} tabIndex={-1} className="scroll-mt-4 font-semibold text-gray-900 dark:text-gray-100">Haystack</h3>
          <p>
            {text.haystack}
          </p>
          <p>{text.technologyRoles}</p>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Haystack</strong> {text.haystackRole}</li>
            <li><strong>Ollama</strong> {text.ollamaRole}</li>
            <li><strong>Chroma</strong> {text.chromaRole}</li>
            <li><strong>BM25</strong> {text.bm25Role}</li>
          </ul>
          <p>{text.haystackChoice}</p>
        </div>

        <div className="space-y-3 border-t border-gray-200 pt-5 dark:border-gray-700">
          <h3 id={notes.BM25} tabIndex={-1} className="scroll-mt-4 font-semibold text-gray-900 dark:text-gray-100">BM25</h3>
          <p>
            {text.bm25}
          </p>
          <p>{text.examples}</p>
          <blockquote className="space-y-1 border-l-2 border-primary-300 pl-4 dark:border-primary-600">
            <p><strong>{text.passageA}</strong> {text.passageAStart} <strong>ERR-784</strong> {text.passageAEnd}</p>
            <p><strong>{text.passageB}</strong> {text.passageBText}</p>
          </blockquote>
          <p>
            {text.questionIntro}{' '}<strong>{text.question}</strong>{text.exampleResults}
          </p>
          <p>
            {text.hybridIntro}<strong>{text.hybrid}</strong>{' '}{text.hybridResult}
          </p>
        </div>
      </div>
    </section>
  )
}
