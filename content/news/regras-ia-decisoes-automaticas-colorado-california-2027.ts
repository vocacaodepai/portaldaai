import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "regras-ia-decisoes-automaticas-colorado-california-2027",
  title: "IA que decide vaga e crédito ganha regras nos EUA em 2027",
  summary:
    "Colorado e Califórnia passam a cobrar aviso e revisão quando IA pesa em vaga, crédito ou moradia a partir de 2027. Veja o que muda e o que segue travado.",
  author: "Bruno Danello",
  sourceName: "Legislativo do Colorado, CalPrivacy, Kelley Drye, Ogletree e Littler",
  sourceUrl: "https://leg.colorado.gov/bills/sb26-189",
  date: "2026-12-31",
  publishedAt: "2026-12-31T08:35:00-03:00",
  topic: "regulacao",
  imageQuery: "Colorado State Capitol Denver",
  content: `
    <p>Amanhã, 1º de janeiro de 2027, passam a valer no Colorado e na Califórnia regras sobre sistemas automáticos que ajudam a decidir quem consegue emprego, empréstimo, moradia, vaga em escola ou atendimento de saúde. Quem for avaliado passa a ter direito a saber que há tecnologia na conta e, em muitos casos, a pedir que uma pessoa olhe o resultado.</p>

    <p>As duas normas não são iguais, e uma delas começa com a fiscalização suspensa pela Justiça. A diferença pesa para quem usa IA para selecionar gente ou aprovar clientes e para quem se candidata a vagas em empresas americanas.</p>

    <h2>O que se sabe sobre o Colorado</h2>

    <p>A lei SB 26-189 foi sancionada em 14 de maio de 2026 e substituiu a primeira lei de IA do estado, de 2024. Ela trata de tecnologia de decisão automatizada: qualquer sistema que processa dados pessoais e gera previsões, recomendações, classificações ou notas usadas para decidir ou orientar uma decisão sobre alguém. O alvo são as decisões de peso em educação, emprego, moradia, serviços financeiros e crédito, seguros, saúde e serviços essenciais do governo.</p>

    <p>A partir de 1º de janeiro, segundo a página oficial do projeto:</p>

    <ul>
      <li>quem desenvolve o sistema precisa entregar ao cliente documentação sobre usos previstos, tipos de dados de treino, limitações conhecidas e como fazer a revisão humana;</li>
      <li>quem usa o sistema precisa avisar de forma clara, no ponto de contato, que a tecnologia está ali;</li>
      <li>se o resultado for negativo, a empresa tem 30 dias para explicar em linguagem simples qual foi o papel da ferramenta;</li>
      <li>a pessoa pode pedir os próprios dados, corrigir informações erradas e solicitar revisão humana e reconsideração;</li>
      <li>desenvolvedores e usuários precisam guardar registros por pelo menos três anos.</li>
    </ul>

    <p>Quem fiscaliza é o procurador-geral do estado, e a violação conta como prática comercial enganosa. Antes de 2030, a empresa que puder corrigir a falha recebe aviso e 60 dias para isso. A lei não cria direito de ação individual.</p>

    <h2>A fiscalização no Colorado está suspensa</h2>

    <p>Em 27 de abril de 2026, o tribunal federal do Colorado suspendeu a aplicação da lei no processo movido pela xAI, de Elon Musk. Segundo o escritório Kelley Drye, a ordem alcança também qualquer lei que substituísse a original naquela sessão legislativa. O procurador-geral só poderá agir 14 dias depois de o tribunal julgar um pedido de liminar que a xAI apresentaria após a conclusão do regulamento.</p>

    <p>Na prática, a lei vale no papel a partir de amanhã, mas o estado não pode cobrar o cumprimento por enquanto. Isso não impede processos por discriminação com base em outras leis que já existiam.</p>

    <h2>O que muda na Califórnia</h2>

    <p>Na Califórnia, as regras saem da lei de privacidade do estado, a CCPA, e foram aprovadas pela agência de privacidade (CalPrivacy) em julho de 2025. Segundo os escritórios Ogletree e Littler, o prazo para cumprir as obrigações sobre decisão automatizada é 1º de janeiro de 2027. Valem para empresas que atuam no estado e se enquadram na CCPA, por faturamento ou por volume de dados pessoais, o que deixa boa parte dos pequenos negócios de fora.</p>

    <p>A regra mira decisões significativas em finanças, moradia, educação, emprego e saúde. Publicidade fica fora. No trabalho, entram contratação, distribuição de tarefas, salário, promoção, rebaixamento e demissão.</p>

    <ul>
      <li><strong>Aviso antes do uso:</strong> a empresa explica para que serve o sistema, que dados usa e o que a pessoa pode fazer.</li>
      <li><strong>Recusa:</strong> em regra, dá para pedir para ficar fora. Há exceções, como quando a empresa oferece recurso a um revisor humano com autoridade para mudar a decisão, e em alguns usos para admissão, tarefas e remuneração.</li>
      <li><strong>Acesso:</strong> a pessoa pode pedir a lógica do sistema, o resultado e como ele foi usado no caso dela.</li>
    </ul>

    <p>A Califórnia também aprovou outras leis sobre IA no trabalho, como contamos na notícia sobre <a href="/noticias/california-newsom-leis-ia-trabalhadores">a proibição de demitir só com base em IA</a>.</p>

    <h2>Por que isso importa para você</h2>

    <p>Se você se candidata a uma vaga remota em uma empresa americana, pode passar a ver avisos sobre uso de IA na seleção. Guarde o aviso, anote a data e, se vier uma recusa, pergunte qual foi o papel do sistema e se há revisão por uma pessoa. O alcance para quem mora fora desses estados depende do caso, então não conte com o direito automaticamente. O texto sobre <a href="/artigos/curriculo-e-triagem-com-ia-como-recrutadores-filtram-candidatos">como a triagem com IA filtra currículos</a> ajuda a preparar a candidatura, e o guia de <a href="/artigos/entrevista-gravada-com-ia-recrutadora-como-se-sair-bem-e-seus-direitos">entrevista gravada com IA</a> mostra o que fazer quando é um robô que conduz a conversa.</p>

    <p>No Brasil, o artigo 20 da LGPD já permite pedir revisão de decisões tomadas só por sistema e receber informações sobre os critérios. Só que a lei não garante que a revisão seja feita por uma pessoa, ponto em que o Colorado vai além. O passo a passo para fazer o pedido está no guia de <a href="/artigos/decisao-automatizada-lgpd-como-pedir-revisao-de-uma-ia">decisão automatizada na LGPD</a>.</p>

    <p>Se você vende software ou serviço de IA para clientes nos EUA, pergunte antes de janeiro se a ferramenta influencia alguma dessas decisões. Se influencia, monte três coisas: o texto do aviso, um canal de contestação e o registro do que o sistema recomendou e do que a pessoa responsável decidiu. Isso serve também para um negócio brasileiro que só usa IA para filtrar currículo, porque é o tipo de cuidado que evita reclamação.</p>

    <p>Outra mudança marcada para a mesma data é a <a href="/noticias/nova-york-raise-act-entra-em-vigor-2027">lei de segurança de Nova York para modelos de fronteira</a>, voltada aos grandes laboratórios e não a quem usa as ferramentas.</p>

    <h2>O que ainda não está confirmado</h2>

    <p>No Colorado, não conseguimos confirmar em página oficial em que estágio está o regulamento da procuradoria, que vai detalhar a explicação após uma recusa. Também não encontramos decisão sobre o novo pedido de liminar, então não dá para dizer quando a fiscalização começa.</p>

    <p>Na Califórnia, o texto oficial completo não pôde ser lido nesta apuração, e o prazo e as exceções acima vêm de escritórios de advocacia. Há ao menos uma análise de 2025, do escritório Skadden, que cita abril de 2027. As publicações mais recentes que consultamos apontam 1º de janeiro. Quem tem obrigação no estado deve conferir o regulamento com um advogado.</p>
  `,
};
