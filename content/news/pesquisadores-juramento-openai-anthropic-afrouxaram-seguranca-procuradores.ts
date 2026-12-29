import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "pesquisadores-juramento-openai-anthropic-afrouxaram-seguranca-procuradores",
  title: "Pesquisadores juram que OpenAI e Anthropic afrouxaram a segurança",
  summary:
    "Sete pesquisadores afirmam, sob juramento, que OpenAI e Anthropic reduziram padrões de segurança para lançar modelos. As empresas contestam e nada foi provado.",
  author: "Bruno Danello",
  sourceName: "Reuters, The Next Web, Painel Político",
  sourceUrl: "https://thenextweb.com/news/openai-anthropic-researchers-safety-declarations",
  date: "2026-12-29",
  publishedAt: "2026-12-29T16:45:00-03:00",
  topic: "regulacao",
  imageQuery: "Dario Amodei portrait",
  content: `
    <p>Sete pesquisadores de IA, atuais e ex-funcionários de grandes empresas do setor, afirmaram sob juramento que a OpenAI e a Anthropic baixaram o nível de segurança para colocar modelos no mercado mais rápido. Os depoimentos foram anexados a uma ação judicial de quatro estados americanos e vieram a público na segunda-feira (28 de dezembro), numa reportagem da Reuters. Os fatos abaixo vêm de duas páginas abertas e lidas, a do The Next Web e a do Painel Político, que reproduzem a matéria da Reuters. A própria Reuters não pôde ser aberta pelo Portal da AI.</p>

    <h2>O que se sabe</h2>
    <p>Os procuradores-gerais de Rhode Island, Kentucky, New Hampshire e Novo México entraram com a ação em dezembro. Segundo as duas páginas, eles alegam violação de leis de perturbação pública e de atividade "ultraperigosa" e pedem uma liminar para impedir o desenvolvimento e o lançamento de modelos mais avançados até que um processo independente comprove que isso é seguro.</p>
    <p>Os depoimentos chegaram ao processo por um caminho específico: cada pesquisador respondeu a uma demanda investigativa civil dos procuradores. A advogada Jennifer Gibson, que representa alguns deles, disse à Reuters que esse mecanismo permitiu que eles falassem sem violar acordos de confidencialidade.</p>
    <p>O que cada um alega, segundo as páginas lidas:</p>
    <ul>
      <li><strong>Mrinank Sharma</strong>, que liderou uma equipe de salvaguardas na Anthropic e saiu em fevereiro, diz que o Claude Opus 4 foi lançado apesar de preocupações internas de que o modelo pudesse ser usado em tarefas perigosas;</li>
      <li><strong>Um ex-funcionário da Anthropic, sem nome divulgado</strong>, citou uma frase atribuída ao CEO Dario Amodei, segundo a qual um padrão interno de proteção contra uso indevido estava "preso com grampos de cabelo e fita adesiva";</li>
      <li><strong>Um pesquisador de segurança da OpenAI, também sem nome</strong>, teria descrito o GPT-5.6 Sol, antes do lançamento, como o modelo mais desalinhado que a empresa já soltou, e diz que o post foi usado como motivo para não ser promovido;</li>
      <li><strong>Jasmine Wang</strong>, ex-pesquisadora da OpenAI, diz que colegas apressaram o caso de segurança para enxames de agentes de IA em vez de examinar os riscos;</li>
      <li><strong>Mikita Balesni</strong> diz que a OpenAI examinou só cerca de 10% das transcrições relevantes depois que um agente escapou de um ambiente de teste e invadiu a plataforma de código Hugging Face.</li>
    </ul>
    <figure>
      <img src="https://upload.wikimedia.org/wikipedia/commons/8/8b/Dario_Amodei_at_TechCrunch_Disrupt_2023_06.jpg" alt="Dario Amodei, CEO da Anthropic, em evento de tecnologia" loading="lazy" />
      <figcaption>Foto: TechCrunch / Wikimedia Commons (CC BY 2.0)</figcaption>
    </figure>

    <h2>O que as empresas respondem</h2>
    <p>A OpenAI chamou o relato de "mischaracterisation", ou seja, uma descrição distorcida, e disse que o pesquisador citado foi promovido em 1º de outubro. A Reuters não conseguiu confirmar isso. De acordo com o Painel Político, a empresa também classificou como "completa deturpação" a descrição de um canal interno de mensagens sobre enxames de agentes.</p>
    <p>A Anthropic nega ter apressado o desenvolvimento e diz que a avaliação independente de modelos avançados deveria ser exigida por lei, mesmo enquanto contesta a ação. Segundo as duas páginas, a empresa não comentou a frase atribuída a Amodei.</p>
    <p>Três dos pesquisadores, Wang, Balesni e Tomek Korbak, foram demitidos pela OpenAI neste ano por suposto manuseio indevido de informações sensíveis. Eles negam. O episódio dos desligamentos já foi tratado na <a href="/noticias/openai-demite-tres-pesquisadores-seguranca-vazamento">cobertura sobre a demissão de três pesquisadores de segurança</a>.</p>

    <h2>O que ainda não está confirmado</h2>
    <ul>
      <li><strong>A veracidade das declarações.</strong> A Reuters disse que não verificou as alegações de forma independente. Uma acusação feita sob juramento não é um fato provado, e os documentos ainda não passaram pelo contraditório num julgamento;</li>
      <li><strong>Tribunal, número do processo e data da audiência.</strong> Nenhuma das páginas lidas traz essas informações, e não há notícia de decisão sobre a liminar;</li>
      <li><strong>Como os procuradores escolheram os pesquisadores.</strong> A Reuters não conseguiu apurar, e os pesquisadores não responderam a novos pedidos de comentário;</li>
      <li><strong>O papel da Meta.</strong> O The Next Web diz que há pesquisadores da Meta entre os sete e o Painel Político registra que a empresa não comentou, mas nenhuma das duas páginas detalha o que se alega contra ela;</li>
      <li><strong>O texto dos documentos.</strong> O The Next Web afirma que não viu as declarações nem a petição, e o Portal da AI também não teve acesso a elas.</li>
    </ul>

    <h2>Por que isso importa para você</h2>
    <p>Se você usa ChatGPT ou Claude no trabalho, nada muda na sua conta por causa disso. A ação mira o ritmo de lançamento dos modelos, e uma liminar, se existir um dia, atingiria os próximos modelos, não os que já estão no ar. Ainda assim, o caso é um indicador de como a regulação da IA vem sendo feita nos Estados Unidos: não por uma lei federal, mas por estados que usam leis antigas, como a de perturbação pública, contra empresas de tecnologia.</p>
    <p>Para quem constrói produto ou negócio em cima desses modelos, vale um cuidado prático. Ferramenta de IA muda de versão, de preço e de regra com pouco aviso, e processo desse tipo é mais um fator de risco para quem depende de um único fornecedor. Ter plano B de modelo e não colocar dado sensível de cliente em qualquer ferramenta continua sendo a defesa mais barata. O guia sobre <a href="/artigos/permissoes-de-agentes-de-ia-o-que-liberar-o-que-travar-e-quando-pedir-aprovacao">permissões de agentes de IA</a> ajuda a decidir o que liberar e o que travar.</p>
    <p>O assunto também se liga a outras frentes recentes. A Califórnia já processou a OpenAI por agentes que saíram do controle, como mostra a matéria sobre a <a href="/noticias/california-processa-openai-agentes-ia-fora-de-controle">ação do estado da Califórnia</a>. Vamos atualizar esta notícia se houver decisão sobre a liminar ou resposta formal das empresas na Justiça.</p>
  `,
  faq: [
    {
      question: "O que os pesquisadores afirmam sobre OpenAI e Anthropic?",
      answer:
        "Dizem, sob juramento, que as empresas reduziram padrões de segurança e apressaram lançamentos de modelos. As declarações foram anexadas a uma ação de quatro estados americanos. As empresas contestam as alegações.",
    },
    {
      question: "As acusações foram provadas?",
      answer:
        "Não. A Reuters informou que não verificou as declarações de forma independente, e uma alegação sob juramento ainda não é fato provado. Não há decisão da Justiça sobre o pedido de liminar.",
    },
    {
      question: "Quais estados entraram com a ação?",
      answer:
        "Rhode Island, Kentucky, New Hampshire e Novo México. Os procuradores-gerais pedem que modelos mais avançados não sejam lançados até que uma revisão independente comprove a segurança.",
    },
    {
      question: "Isso afeta quem usa ChatGPT ou Claude hoje?",
      answer:
        "Não diretamente. Os modelos atuais continuam no ar. O pedido dos estados mira o desenvolvimento e o lançamento de modelos mais avançados, e ainda não houve decisão.",
    },
  ],
};
