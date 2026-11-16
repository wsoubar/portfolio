# Revisão do conteúdo do portfólio

A apresentação inicial usa “Wagner” e o posicionamento “Desenvolvedor Full Stack | Java e React”. A biografia e as habilidades são propostas editoriais baseadas no histórico de projetos, sem afirmar senioridade, tempo de carreira, vínculo empregatício ou resultados comerciais.

## Projetos incluídos na galeria

A galeria apresenta oito projetos do histórico: Nexo/Hefesto, A Seita, MathApp, Jubarte, Block Rush, Neon District, Sereno Sudoku e wtop. Nexo/Hefesto, Jubarte e MathApp aparecem em destaque na página inicial, preservando o foco em aplicações web com Java e React.

As descrições usam registros anteriores de desenvolvimento, que podem estar desatualizados; esta alteração não revalidou as aplicações de origem. Não atribuem autoria exclusiva, métricas comerciais ou uso em produção. MathApp descreve seus módulos legais como em desenvolvimento.

As capas coloridas mostram os títulos, com uma identidade de cor para cada projeto. Datas, repositórios e demonstrações foram omitidos por falta de confirmação. Antes de um deploy, revisar os textos, sua participação e as informações que deseja divulgar. Nenhuma visibilidade de repositório foi alterada.

## Informações a confirmar

- Nome profissional completo e foto, caso queira substituir o avatar “W”.
- Email e URLs públicas de GitHub e LinkedIn. Não inferir contatos a partir de nomes de usuário.
- Formação: curso, instituição e período.
- Experiência: empresa, cargo, período e descrição publicável, sem informações confidenciais.
- Validação da biografia e da lista de habilidades. Next.js, Firebase, Supabase e Thymeleaf podem aparecer nos projetos correspondentes; COBOL/JCL e documentação funcional são diferenciais opcionais a confirmar.

## Como aplicar a revisão

- Perfil: `src/data/about.json`. Experiência e formação vazias não aparecem.
- Contatos: `src/data/socials.json`. O email da página é derivado do link `mailto:`; não existe endereço fixo alternativo.
- Projetos: `src/data/projects.json`. Revisar os projetos incluídos conforme o tipo `Project`. `image`, `year`, `liveUrl` e `repoUrl` são opcionais.
- A lista de projetos vem do JSON, para que exemplos antigos no localStorage não reapareçam. O armazenamento anterior não é apagado.

Nenhum deploy, alteração de visibilidade de repositório ou publicação está incluído nesta implementação.
