import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "grok-5-beta-preco-como-pedir-acesso-benchmarks",
  title: "Grok 5 sai em beta: preço na API e como pedir o seu acesso",
  summary:
    "Grok 5 saiu em beta em 31 de dezembro, com API a US$ 2 e US$ 6 por milhão de tokens e 50% de desconto no período. Veja como pedir acesso e o que testar.",
  author: "Bruno Danello",
  sourceName: "SpaceX Super Intelligence, 9to5Mac",
  sourceUrl: "https://spacexsi.com/news/grok-5",
  date: "2027-01-01",
  publishedAt: "2027-01-01T08:28:00-03:00",
  topic: "lancamentos",
  imageQuery: "SpaceX headquarters Hawthorne",
  content: `
    <p>A SpaceX Super Intelligence (SpaceXSI), nome atual da antiga xAI de Elon Musk, abriu em 31 de dezembro o beta do Grok 5, seu novo modelo para programação, engenharia e trabalho de escritório. O acesso é por pedido, e a empresa ainda não informou quando o modelo chega a todos os usuários.</p>

    <p>Para quem paga IA pela API, o número que pesa é o preço: US$ 2 por milhão de tokens de entrada e US$ 6 por milhão de saída, com 50% de desconto enquanto durar o beta.</p>

    <h2>O que se sabe sobre o Grok 5</h2>
    <p>No anúncio oficial, a SpaceXSI descreve o Grok 5 como um modelo de 1,8 trilhão de parâmetros, treinado com 100 trilhões de tokens em 220 mil GPUs da Nvidia durante 11 dias. Segundo a empresa, a nova estrutura de inferência entrega cinco vezes mais tokens por GPU do que a usada no Grok 4.7.</p>

    <p>O modelo aparece em três frentes: na API, no Grok Build (a ferramenta de programação da casa) e no <a href="/noticias/grok-bot-musk-custo-insustentavel-limites-uso">Grok Bot</a>, o agente que executa tarefas pelo usuário. No Bot, um coordenador distribui o trabalho entre ajudantes e pode trocar de modelo e de nível de esforço conforme a tarefa. Nos primeiros testes da própria empresa, a primeira resposta ficou cerca de 60% mais rápida e cada troca completa, de 25% a 40% mais rápida.</p>

    <h2>Quanto custa e como pedir acesso</h2>
    <p>A tabela da API é a seguinte:</p>

    <ul>
      <li><strong>Entrada:</strong> US$ 2 por milhão de tokens.</li>
      <li><strong>Saída:</strong> US$ 6 por milhão de tokens.</li>
      <li><strong>Entrada em cache:</strong> US$ 0,20 por milhão de tokens.</li>
      <li><strong>Contexto longo (1 milhão de tokens):</strong> três vezes o preço padrão depois do beta.</li>
      <li><strong>Durante o beta:</strong> 50% de desconto e limites de uso bem maiores.</li>
    </ul>

    <p>Há um detalhe para quem já usa a versão anterior. O <a href="/noticias/spacexai-lanca-grok-4-7-mesmo-preco-mais-capaz-codigo">Grok 4.7</a> foi lançado em setembro a US$ 1,60 na entrada e US$ 4,80 na saída. Pela tabela cheia, o Grok 5 sai 25% mais caro nos dois. Com o desconto do beta, cai para o equivalente a US$ 1 e US$ 3, abaixo do antecessor. Vale fazer a conta com o preço sem desconto antes de migrar um produto inteiro.</p>

    <p>Um exemplo ajuda a enxergar a diferença. Imagine uma automação de atendimento que consome por mês 10 milhões de tokens de entrada e 2 milhões de saída, sem contar cache. No Grok 5, a conta fica em US$ 32 pela tabela cheia (US$ 20 de entrada e US$ 12 de saída) e em US$ 16 durante o beta. No Grok 4.7, com os preços de setembro, daria US$ 25,60. Impostos e câmbio do cartão entram por cima desses valores.</p>

    <p>Para entrar, o caminho indicado pela empresa é a página grok.com/grok-5-beta, com login e pedido de acesso. Clientes corporativos devem procurar o gerente de conta. O 9to5Mac informa que assinantes do plano Ultra, de US$ 200 por mês no site, já entram direto. O anúncio oficial não cita essa regra, então confirme na sua conta antes de assinar por causa disso. O plano faz parte da <a href="/noticias/spacexsi-assinatura-x-grok-cursor">assinatura única que reúne X, Grok e Cursor</a>.</p>

    <h2>O que mostram os testes da própria empresa</h2>
    <p>A tabela publicada pela SpaceXSI é mais equilibrada do que a chamada de lançamento sugere. No índice de inteligência da Artificial Analysis, o Grok 5 marca 60 pontos, contra 34 do Grok 4.7. Fica um ponto acima do <a href="/noticias/google-lanca-gemini-4-neon-preco-api-programacao">Gemini 4 Neon</a> (59), um abaixo do <a href="/noticias/openai-lanca-gpt-6-3-astra-work-codex-tres-vezes-mais-uso">GPT-6.3 Astra</a> (61) e cinco abaixo do <a href="/noticias/anthropic-lanca-claude-opus-5-6-sonnet-5-6-criticas-bloqueio-pre-treino">Claude Opus 5.6</a> (65).</p>

    <ul>
      <li><strong>CodeBench 4.1 (programação):</strong> 67,5%, praticamente empatado com o GPT-6.3 Astra (67,7%) e à frente do Opus 5.6 (63,9%).</li>
      <li><strong>Terminal-Bench 4.1 (tarefas em linha de comando):</strong> 67,7%, abaixo dos 73,7% do Opus 5.6.</li>
      <li><strong>HLE-Diamond (raciocínio difícil):</strong> 60,2%, contra 75,9% do Opus 5.6 e 73,9% do Astra.</li>
      <li><strong>TeslaBench (software embarcado da Tesla):</strong> 85,3%, o melhor da tabela, num teste ligado à própria Tesla.</li>
    </ul>

    <p>A empresa também destaca o custo por tarefa. No teste AA Briefcase, de trabalho de escritório, ela informa US$ 7,93 por tarefa com o Grok 5, ante US$ 17,58 com o GPT-6.3 Astra e US$ 22,29 com o Opus 5.6. Para quem roda automação em volume, essa diferença pode pesar mais do que alguns pontos num ranking.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>A ficha técnica de segurança completa (o chamado model card) foi prometida para depois. O anúncio também não informa data de liberação geral, disponibilidade por país nem limitações conhecidas, e não há menção específica ao Brasil ou ao português.</p>

    <p>Os números de desempenho e de velocidade vêm da própria SpaceXSI, inclusive os comparativos com concorrentes. Até avaliações independentes repetirem os testes, trate a tabela como ponto de partida.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se você usa o Grok pelo aplicativo para escrever ou pesquisar e não está no beta, nada muda por enquanto. O anúncio fala sobretudo de código e trabalho técnico.</p>

    <p>Se você programa ou paga uma automação por token, há um teste barato para fazer agora. Separe de dez a vinte tarefas reais do seu negócio, como responder clientes, classificar pedidos ou corrigir um script, e rode no Grok 5 e no modelo que você usa hoje. Compare três coisas: quantas saíram certas sem retoque, quanto custou cada uma pela tabela sem desconto e quanto tempo levou.</p>

    <p>Por fim, evite prender um sistema em produção a um modelo em beta. Preço, limites e comportamento podem mudar até a versão final, e o desconto de 50% tem prazo que a empresa não anunciou.</p>
  `,
};
