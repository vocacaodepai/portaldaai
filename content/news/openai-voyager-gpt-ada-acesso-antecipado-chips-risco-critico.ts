import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "openai-voyager-gpt-ada-acesso-antecipado-chips-risco-critico",
  title: "OpenAI abre o Voyager e dá a parceiros o GPT-Ada, modelo ainda fechado",
  summary:
    "OpenAI cria o Voyager, programa com acesso antecipado ao GPT-Ada para AMD, Shopify e outras. Veja o que ele fez em chips, o risco crítico e quem pode usar.",
  author: "Bruno Danello",
  sourceName: "OpenAI",
  sourceUrl: "https://openai.com/index/voyager/",
  date: "2026-12-23",
  publishedAt: "2026-12-23T16:45:00-03:00",
  topic: "lancamentos",
  imageQuery: "OpenAI logo",
  content: `
    <p>A OpenAI apresentou o Voyager, um programa que dá a empresas e instituições de pesquisa selecionadas acesso a capacidades de IA que ainda não chegaram ao público. O primeiro modelo é o GPT-Ada, batizado em homenagem a Ada Lovelace. Ele não está à venda para o usuário comum: fica, por enquanto, nas mãos de um grupo pequeno de parceiros, como AMD, Shopify, Higgsfield, Epic Games e Diode Computers. A página do anúncio aparece na lista de novidades da empresa com data de 21 de dezembro.</p>
    <p>Quem usa IA para trabalhar não consegue testar o GPT-Ada hoje. Mesmo assim, o anúncio mostra o que a OpenAI considera o próximo passo e quais cuidados ela diz estar tomando, e isso costuma chegar aos planos pagos meses depois.</p>

    <h2>O que se sabe</h2>
    <p>Segundo a OpenAI, o Voyager funciona sob o princípio de implantação iterativa: os parceiros usam os modelos diretamente, ou pesquisadores da empresa rodam experimentos para eles em modelos ainda em desenvolvimento. As lições voltam para os modelos que todo mundo usa. O GPT-Ada ficará disponível no Codex, na API da OpenAI e em plataformas de parceiros, mas a página não traz preço, cota, data de abertura geral nem critérios formais de entrada. Há apenas um formulário de interesse, e o acesso será liberado por caso de uso.</p>
    <p>A empresa diz que o modelo é transformador por dentro: um engenheiro do Codex teria montado em dois dias um motor de JavaScript sob medida, com mais de 98% de aprovação nos testes selecionados, usando agentes que escreveram mais de 375 mil linhas de código e de testes. O motor já é usado internamente e está sendo preparado para produção.</p>

    <h2>Chips, o resultado que mais chama atenção</h2>
    <p>No teste de chips, o GPT-Ada recebeu uma especificação escrita e devia projetar do zero um núcleo de processador RISC-V de 64 bits que superasse um núcleo de referência dentro de um limite de área. Com raciocínio no máximo, 90% dos projetos atenderam aos três critérios do teste. Os aprovados tiveram, em média, 5 vezes o desempenho estimado do núcleo de referência. Os do GPT-6.3 Astra ficaram em 2,1 vezes e os do GPT-6.2 Astra, em 1,6.</p>
    <p>No GDPx, benchmark de projeto de chips criado pela SemiAnalysis, a OpenAI informa nota 37,1 para o GPT-Ada contra 15,6 para o Claude Fable 5.2, da Anthropic. A própria página avisa que os modelos foram avaliados em modos de raciocínio diferentes. Para o <a href="/noticias/openai-lanca-gpt-6-3-astra-work-codex-tres-vezes-mais-uso">GPT-6.3 Astra</a>, lançado há poucos dias, é um recado claro: a empresa já mostra o sucessor.</p>

    <h2>Outros testes: software, robôs, carros e previsões</h2>
    <p>Em otimização de código para GPUs, uma equipe de agentes com o GPT-Ada elevou em mais de 30% a vazão do GPT-6.3 Astra no Codex, com latência parecida. A OpenAI cita uma validação da SemiAnalysis segundo a qual esse tipo de software poderia reduzir uma conta de hardware de US$ 100 milhões para até US$ 28 milhões, dependendo da velocidade de geração desejada.</p>
    <p>Na robótica, o modelo teria ido melhor que os anteriores em 50 tarefas físicas, de abrir um cadeado com chave a separar blocos numa esteira em movimento, inclusive com objetos que não viu no treino. A empresa reconhece que a área exige padrões de segurança e confiabilidade bem mais altos. Em engenharia, um modelo candidato do programa teria achado um desenho que reduziu em 9,3% o arrasto simulado do Mazda CX-5. Em previsões, outro candidato cortou em 14,5% o erro frente ao consenso de mercados de previsão, em 824 perguntas do ForecastBench.</p>
    <p>Os parceiros também falam. A Shopify cita um engenheiro que diz ter visto o maior salto entre gerações, e a Epic Games descreve um momento de mudança "aos poucos e depois de uma vez". São depoimentos publicados pela própria OpenAI.</p>

    <h2>Risco crítico em cibersegurança</h2>
    <p>O GPT-Ada passou pelos testes internos e por avaliadores independentes e tem salvaguardas, afirma a OpenAI. Pelo Marco de Preparação da empresa, ele atinge o limite crítico em cibersegurança e o limite alto em capacidades biológicas, químicas e de autoaperfeiçoamento da IA. O GPT-6.3 Astra está na mesma categoria.</p>
    <p>A empresa admite que projeto de chips e otimização de kernels podem acelerar o próprio desenvolvimento de IA, e por isso diz que vai conceder acesso conforme o uso. Um relatório de sistema do modelo está publicado em deploymentsafety.openai.com/gpt-ada. A OpenAI também <a href="/noticias/openai-safety-cases-treinamento-ia-fronteira">já defende há meses os "safety cases"</a> como condição para rodar pesquisa pesada, e relatou que passou a exigi-los para todo trabalho de pesquisa com inferência.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>A maior parte dos números vem de avaliações internas, de testes validados pela SemiAnalysis ou de simulações retroativas. A própria página diz que os resultados são iniciais e que a empresa ainda explora o que o modelo faz. Não há confirmação independente dos 5 vezes em chips, e não existe data para o GPT-Ada ou algo equivalente chegar ao ChatGPT. O Voyager também não explica como serão escolhidos os parceiros.</p>
    <p>Um aviso para não misturar assuntos: a matéria da Anthropic sobre o <a href="/noticias/anthropic-lanca-claude-opus-5-6-sonnet-5-6-criticas-bloqueio-pre-treino">Claude Opus 5.6 e o Sonnet 5.6</a> cita o Voyager de passagem, mas o anúncio do programa e os dados acima vêm da página da OpenAI.</p>

    <h2>Por que isso importa para você</h2>
    <p>Para quem vive de IA no Brasil, o Voyager mostra a direção do mercado: os melhores modelos passam a ser testados primeiro por grandes empresas, e o público recebe uma versão depois. Isso muda pouco o seu dia hoje, mas ajuda a planejar. Se você oferece serviço de programação, design ou automação, espere ferramentas que entregam sozinhas projetos inteiros, não só trechos de código.</p>
    <p>O que fazer agora: continue testando o que já está liberado, compare com as suas tarefas reais e não troque de assinatura por causa de um modelo fechado. Para escolher entre as opções de hoje, vale o comparativo <a href="/artigos/chatgpt-claude-gemini-qual-ia-escolher">ChatGPT, Claude ou Gemini</a>, e o lançamento do <a href="/noticias/google-lanca-gemini-4-neon-preco-api-programacao">Gemini 4 Neon</a> mostra como a concorrência responde. Se você trabalha com tecnologia, acompanhe a página do programa: quando houver abertura, ela dirá quem pode entrar.</p>
  `,
  faq: [
    {
      question: "O que é o OpenAI Voyager?",
      answer:
        "Um programa em que a OpenAI dá acesso antecipado a capacidades de IA ainda não lançadas para um grupo pequeno de empresas e instituições de pesquisa. O primeiro modelo é o GPT-Ada. As lições do programa ajudam a melhorar os modelos que o público já usa.",
    },
    {
      question: "Posso usar o GPT-Ada?",
      answer:
        "Não por enquanto. O acesso é para parceiros selecionados, por caso de uso, e a página da OpenAI não informa preço nem data de abertura geral. A empresa diz que ele ficará disponível no Codex, na API e em plataformas de parceiros.",
    },
    {
      question: "Por que a OpenAI classifica o GPT-Ada como risco crítico?",
      answer:
        "Pelo Marco de Preparação da empresa, o modelo atinge o limite crítico em cibersegurança e o alto em capacidades biológicas, químicas e de autoaperfeiçoamento da IA. Por isso o acesso é restrito e liberado conforme o uso.",
    },
  ],
};
