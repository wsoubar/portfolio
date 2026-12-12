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
      { label: 'Consultar o guia de avaliação', url: 'https://github.com/wsoubar/ragnar/blob/main/docs/avaliacao.md' },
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
      { label: 'Consultar a validação integrada', url: 'https://github.com/wsoubar/fintech/blob/main/docs/validacao-frontend.md' },
      { label: 'Consultar as decisões e testes do outbox', url: 'https://github.com/wsoubar/fintech/blob/main/docs/fase-5-agendamentos-eventos.md' },
    ],
  },
}
