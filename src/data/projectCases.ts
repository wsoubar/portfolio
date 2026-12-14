const sourceUrls = {
  ragnarGuide: 'https://github.com/wsoubar/ragnar/blob/main/docs/avaliacao.md',
  fintechValidation: 'https://github.com/wsoubar/fintech/blob/main/docs/validacao-frontend.md',
  fintechOutbox: 'https://github.com/wsoubar/fintech/blob/main/docs/fase-5-agendamentos-eventos.md',
}

interface ProjectCase {
  problem: string
  decision: string
  steps: string[]
  evidence: string
  sources: { label: string; url: string }[]
}

export const projectCases: Partial<Record<string, ProjectCase>> = {
  ragnar: {
    problem: 'Responder a perguntas sobre uma base de documentos e permitir que a pessoa confira os trechos usados como contexto.',
    decision: 'Usar RAG com Haystack, Ollama e Chroma. A recuperação pode ser semântica ou híbrida, combinando similaridade por embeddings e busca lexical por BM25.',
    steps: [
      'Extrair o texto, dividir os documentos em trechos e indexar seus embeddings.',
      'Recuperar trechos para a pergunta e enviá-los ao modelo, com as referências disponíveis para inspeção.',
      'Comparar as estratégias com o mesmo índice e conjunto de perguntas e registrar a revisão humana por resposta.',
    ],
    evidence: 'O guia de avaliação traz um exemplo reproduzível com horários de atendimento de uma base fictícia. O painel permite inspecionar respostas e fontes por pergunta. A taxa de recuperação indica a presença das fontes esperadas. A correção da resposta é conferida na revisão humana.',
    sources: [
      { label: 'Consultar o guia de avaliação', url: sourceUrls.ragnarGuide },
    ],
  },
  fintech: {
    problem: 'Simular transferências Pix internas com valores fictícios e tratar reenvios, execução concorrente de agendamentos e indisponibilidade do mensageiro.',
    decision: 'Registrar a transferência e o evento na mesma transação PostgreSQL. Um publicador lê a tabela de outbox e tenta entregar o evento ao Kafka de forma independente.',
    steps: [
      'A API usa uma chave de idempotência para reconhecer o reenvio de uma transferência.',
      'O agendador trava a ocorrência e reutiliza o caminho contábil da transferência imediata.',
      'O publicador tenta novamente quando o Kafka está indisponível. O consumidor trata entregas repetidas pelo identificador do evento.',
    ],
    evidence: 'A jornada integrada documenta o reenvio de um Pix cuja primeira resposta foi descartada no navegador, sem duplicar a transferência. A suíte com PostgreSQL e Kafka em Testcontainers cobre concorrência entre workers, falha do broker e republicação.',
    sources: [
      { label: 'Consultar a validação integrada', url: sourceUrls.fintechValidation },
      { label: 'Consultar as decisões e testes do outbox', url: sourceUrls.fintechOutbox },
    ],
  },
}

export const englishProjectCases: Partial<Record<string, ProjectCase>> = {
  ragnar: {
    problem: 'Answer questions about a collection of documents and let users inspect the passages used as context.',
    decision: 'Use RAG with Haystack, Ollama, and Chroma. Retrieval can use semantic search or hybrid search, which combines embedding similarity with BM25 lexical search.',
    steps: [
      'Extract the text, split documents into passages, and index their embeddings.',
      'Retrieve passages relevant to the question and send them to the model. Make the references available for inspection.',
      'Compare retrieval strategies using the same index and question set, and record human review for each answer.',
    ],
    evidence: 'The evaluation guide includes a reproducible example using business hours from a fictional dataset. The dashboard shows answers and sources for each question. The retrieval metric indicates whether the expected sources were found. Human reviewers check the answers for correctness.',
    sources: [{ label: 'Read the evaluation guide', url: sourceUrls.ragnarGuide }],
  },
  fintech: {
    problem: 'Simulate internal Pix transfers with fictitious funds and handle retries, concurrent scheduled transfers, and messaging outages.',
    decision: 'Write the transfer and its event in the same PostgreSQL transaction. A publisher reads the outbox table and attempts to deliver the event to Kafka independently.',
    steps: [
      'The API uses an idempotency key to recognize a retried transfer.',
      'The scheduler locks the scheduled occurrence and reuses the same accounting logic as immediate transfers.',
      'The publisher retries when Kafka is unavailable. The consumer uses the event ID to handle duplicate deliveries.',
    ],
    evidence: 'The end-to-end walkthrough shows a Pix retry after the browser discarded the initial response, with no duplicate transfer. The test suite uses PostgreSQL and Kafka with Testcontainers to cover concurrent workers, broker outages, and event republication.',
    sources: [
      { label: 'Read the end-to-end validation', url: sourceUrls.fintechValidation },
      { label: 'Read the outbox design and tests', url: sourceUrls.fintechOutbox },
    ],
  },
}
