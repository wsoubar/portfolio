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
  const { hash } = useLocation()

  useEffect(() => {
    const id = hash.slice(1)
    if (id === notes.Haystack || id === notes.BM25) {
      document.getElementById(id)?.focus()
    }
  }, [hash])

  return (
    <section aria-labelledby="ragnar-glossary-heading" className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-700 dark:bg-gray-800">
      <h2 id="ragnar-glossary-heading" className="mb-4 text-xl font-bold tracking-tight">Glossário</h2>

      <div className="space-y-6 text-gray-700 dark:text-gray-300">
        <div className="space-y-3">
          <h3 id={notes.Haystack} tabIndex={-1} className="scroll-mt-4 font-semibold text-gray-900 dark:text-gray-100">Haystack</h3>
          <p>
            Haystack é uma biblioteca Python para criar aplicações de IA, incluindo sistemas RAG.
            Ela oferece componentes que podem ser conectados em um fluxo para ler documentos,
            gerar embeddings, recuperar trechos e enviar o contexto ao modelo.
          </p>
          <p>No Ragnar, cada tecnologia tem um papel:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Haystack</strong> organiza os componentes e o fluxo da aplicação.</li>
            <li><strong>Ollama</strong> executa os modelos de linguagem e de embeddings configurados para a instância.</li>
            <li><strong>Chroma</strong> armazena os trechos e seus embeddings no índice vetorial para permitir a busca semântica.</li>
            <li><strong>BM25</strong> classifica trechos por palavras e complementa a busca semântica no modo híbrido.</li>
          </ul>
          <p>Um sistema RAG pode ser construído sem Haystack. O Ragnar usa a biblioteca para organizar esses componentes.</p>
        </div>

        <div className="space-y-3 border-t border-gray-200 pt-5 dark:border-gray-700">
          <h3 id={notes.BM25} tabIndex={-1} className="scroll-mt-4 font-semibold text-gray-900 dark:text-gray-100">BM25</h3>
          <p>
            BM25 é um método que classifica documentos ou trechos conforme a presença e a importância
            das palavras da pergunta. Ele considera, entre outros fatores, quantas vezes uma palavra
            aparece no trecho e se ela é comum ou rara no conjunto de documentos.
          </p>
          <p>Imagine dois trechos:</p>
          <blockquote className="space-y-1 border-l-2 border-primary-300 pl-4 dark:border-primary-600">
            <p><strong>Trecho A:</strong> “O pedido com código <strong>ERR-784</strong> foi rejeitado.”</p>
            <p><strong>Trecho B:</strong> “Uma solicitação apresentou falha durante o processamento.”</p>
          </blockquote>
          <p>
            Para a pergunta <strong>“O que significa ERR-784?”</strong>, o BM25 tende a favorecer o trecho A
            porque encontra o código exato. A busca semântica pode ajudar quando a pergunta usa
            palavras diferentes com sentido próximo, como “solicitação” e “pedido”.
          </p>
          <p>
            A <strong>busca híbrida</strong> combina os resultados das duas estratégias. A semântica procura
            trechos com significado próximo, e a lexical busca correspondências entre termos.
            A combinação pode melhorar a recuperação, sem garantir que o trecho correto apareça em primeiro lugar.
          </p>
        </div>
      </div>
    </section>
  )
}
