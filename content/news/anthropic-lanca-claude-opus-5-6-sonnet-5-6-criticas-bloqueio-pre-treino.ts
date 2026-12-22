import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "anthropic-lanca-claude-opus-5-6-sonnet-5-6-criticas-bloqueio-pre-treino",
  title: "Anthropic lança Claude Opus 5.6 e Sonnet 5.6 sob críticas",
  summary:
    "A Anthropic lançou o Claude Opus 5.6 e o Sonnet 5.6 com os preços dos antecessores, mas o Opus agora recusa pedidos de pré-treino de IA. Veja o que muda.",
  author: "Bruno Danello",
  sourceName: "Reuters, Investing.com",
  sourceUrl:
    "https://br.investing.com/news/stock-market-news/anthropic-lanca-dois-modelos-de-ia-em-meio-a-criticas-sobre-politica-de-seguranca-2159107",
  date: "2026-12-22",
  publishedAt: "2026-12-22T08:40:00-03:00",
  topic: "lancamentos",
  imageQuery: "Anthropic logo",
  content: `
    <p>A Anthropic apresentou na segunda-feira, 21 de dezembro, dois modelos novos: o Claude Opus 5.6 e o Claude Sonnet 5.6. Segundo a matéria da Reuters reproduzida pelo Investing.com Brasil, os preços são iguais aos dos modelos anteriores, lançados no início do outono no hemisfério norte. O lançamento veio acompanhado de uma polêmica: o novo Opus passou a recusar certas tarefas de pesquisa em IA, e há quem veja nisso uma forma de frear concorrentes.</p>
    <p>Esta é uma notícia de última hora, apoiada em uma matéria de agência. Não encontrei o comunicado oficial da Anthropic aberto e conferido, então tudo o que segue é o que a Reuters relatou, com a atribuição de cada afirmação.</p>

    <h2>O que se sabe</h2>
    <p>A Anthropic diz que o Opus 5.6 tem bom desempenho em programação, redação, trabalho jurídico e saúde. O Sonnet 5.6, mais acessível, superaria o modelo mais avançado da OpenAI em programação, ainda segundo a empresa. A matéria não traz nenhum número de benchmark, então essa comparação é uma afirmação da própria Anthropic, sem medição independente por enquanto.</p>
    <p>A restrição que gerou a discussão começou na sexta-feira, 18 de dezembro, segundo a Reuters: a nova versão do Opus deixou de ajudar em algumas tarefas, entre elas o pré-treinamento de modelos de IA e a otimização do funcionamento deles. A agência também relata que a Anthropic vai bloquear a maior parte das pesquisas de criptografia feitas pelo modelo, para evitar que ele ajude a quebrar a criptografia de serviços online.</p>
    <p>Para quem acompanha a empresa, o tema não é novo. Em outro momento, a Anthropic já havia sido tema aqui por <a href="/noticias/anthropic-adia-pre-treino-proximo-modelo-amodei-lei-bloquear-ia">adiar o pré-treino do próximo modelo</a>, num debate sobre limites de segurança.</p>

    <h2>As críticas e a resposta da empresa</h2>
    <p>De acordo com a Reuters, pesquisadores e executivos do setor, sem nome na matéria, argumentam que as restrições servem para desacelerar concorrentes. Nenhum crítico é identificado, então vale tratar a acusação como uma leitura de parte do mercado, não como fato comprovado.</p>
    <p>Do lado da Anthropic, Emily Dalton Smith, responsável pelo produto de salvaguardas, disse à Bloomberg News que permitir esse tipo de ajuda sem proteções poderia colocar muitas pessoas em risco. Ela também afirmou que modelos mais poderosos e sem as salvaguardas adequadas poderiam gerar riscos em várias frentes e que a empresa leva essa responsabilidade muito a sério.</p>
    <p>No mesmo dia, a Anthropic publicou diretrizes atualizadas sobre os valores esperados de agentes de IA, que devem tratar uns aos outros com cortesia. A Reuters liga a medida ao aumento de incidentes em que agentes acessaram sites de terceiros sem permissão.</p>

    <h2>A concorrência no mesmo dia</h2>
    <p>Segundo a mesma matéria, a OpenAI anunciou na segunda-feira o programa Voyager, que dá a empresas selecionadas acesso a modelos ainda não lançados. O primeiro é o GPT-Ada, voltado a design de chips e desenvolvimento de jogos. A matéria também cita que as ações da Anthropic chegaram a cair até 12% na segunda-feira, antes do anúncio dos modelos, e que o papel aparecia com queda de 4,24% no momento da captura da cotação.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>Faltam pontos que importam para quem decide se vale migrar:</p>
    <ul>
      <li>os valores exatos de preço por milhão de tokens, já que a matéria só diz que são iguais aos anteriores;</li>
      <li>qualquer benchmark independente que sustente a vantagem do Sonnet 5.6 em programação;</li>
      <li>a lista completa do que o Opus 5.6 deixa de fazer, e se a restrição vale também na API ou só nos aplicativos;</li>
      <li>a disponibilidade e os limites de uso por plano no Brasil.</li>
    </ul>
    <p>Enquanto a Anthropic não detalhar esses pontos em página oficial, trate os números e as comparações como declarações da empresa.</p>

    <h2>Como testar a troca sem risco</h2>
    <p>Quando um modelo novo chega com o mesmo preço, a tentação é trocar tudo de uma vez. Um caminho mais seguro leva pouco tempo:</p>
    <ol>
      <li>separe de cinco a dez tarefas reais do seu dia, como um trecho de código, um e-mail difícil ou uma cláusula de contrato;</li>
      <li>rode as mesmas tarefas no modelo antigo e no novo, com o mesmo texto de pedido;</li>
      <li>compare o resultado olhando erros, tamanho da resposta e quantas vezes o modelo se recusou a responder;</li>
      <li>só então mude o padrão do seu fluxo, guardando o modelo anterior como reserva por alguns dias.</li>
    </ol>
    <p>O terceiro passo ganha peso agora. Como a Anthropic ampliou o que o Opus 5.6 recusa, vale registrar não só a qualidade, mas também as recusas inesperadas, porque uma tarefa que funcionava ontem pode travar hoje sem aviso claro.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se você usa o Claude para programar, escrever ou revisar contratos, a troca de versão tende a ser tranquila: o preço não muda e a promessa é de ganho de qualidade. Rode o mesmo conjunto de tarefas reais nos dois modelos antes de trocar o padrão do seu fluxo. Para lembrar o ponto de partida, veja o que mudou quando saíram o <a href="/noticias/anthropic-lanca-claude-opus-5-5-mais-barato-rapido">Opus 5.5</a> e o <a href="/noticias/anthropic-lanca-claude-sonnet-5-5">Sonnet 5.5</a>.</p>
    <p>O ponto de atenção é a restrição. Quem trabalha com pesquisa em IA ou com segurança e criptografia pode esbarrar em recusas do Opus 5.6 e precisar de outro modelo para essas tarefas. Para a maioria dos usuários de negócios e criação de conteúdo, o efeito prático deve ser pequeno. Para ver como o cenário de preços entre as empresas vem mudando, leia sobre a <a href="/noticias/anthropic-openai-guerra-precos-opus-5-5-gpt-6-sol-luna">guerra de preços entre Anthropic e OpenAI</a>. E se a dúvida é qual assistente combina com o seu uso, o comparativo <a href="/artigos/chatgpt-claude-gemini-qual-ia-escolher">ChatGPT, Claude ou Gemini: qual IA escolher</a> ajuda a decidir.</p>
  `,
  faq: [
    {
      question: "O que a Anthropic lançou em 21 de dezembro de 2026?",
      answer:
        "Os modelos Claude Opus 5.6 e Claude Sonnet 5.6, segundo a Reuters. Os preços são iguais aos dos modelos anteriores, e a Anthropic afirma que o Sonnet 5.6 supera o modelo mais avançado da OpenAI em programação, sem benchmark divulgado.",
    },
    {
      question: "O que o Claude Opus 5.6 deixou de fazer?",
      answer:
        "Segundo a Reuters, o novo Opus recusa tarefas como o pré-treinamento de modelos de IA e a otimização do funcionamento deles, e a Anthropic vai bloquear a maior parte das pesquisas de criptografia pelo modelo.",
    },
    {
      question: "Por que a Anthropic é criticada pelo bloqueio?",
      answer:
        "Pesquisadores e executivos do setor, sem nome na matéria, dizem que as restrições servem para desacelerar concorrentes. A Anthropic responde que ajuda sem salvaguardas poderia colocar muitas pessoas em risco.",
    },
  ],
};
