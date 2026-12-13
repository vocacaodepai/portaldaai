import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "openai-lanca-gpt-6-3-astra-work-codex-tres-vezes-mais-uso",
  title: "GPT-6.3 Astra: 3 vezes mais uso no Plus, mas só no Work e Codex",
  summary:
    "OpenAI lança o GPT-6.3 Astra com 3 vezes mais uso no Plus, Pro e Business. Veja onde encontrar o modelo, o que muda com áudio e vídeo e o que conferir.",
  author: "Bruno Danello",
  sourceName: "OpenAI, 9to5Mac, MacRumors, Notebookcheck",
  sourceUrl: "https://community.openai.com/t/introducing-gpt-6-3-astra-with-stronger-coding-native-audio-and-video-understanding-and-persistent-mode/1429732",
  date: "2026-12-13",
  publishedAt: "2026-12-13T08:36:00-03:00",
  topic: "lancamentos",
  imageQuery: "ChatGPT app smartphone laptop",
  content: `
    <p>A OpenAI lançou na sexta-feira, 11 de dezembro, o GPT-6.3 Astra, seu novo modelo principal para tarefas difíceis. Para quem paga o ChatGPT Plus, Pro ou Business, a mudança mais prática está no limite: a empresa diz que o modelo rende três vezes mais uso que o GPT-6.2 Astra. Segundo o Notebookcheck, porém, ele não aparece no seletor do chat comum, só no Work e no Codex.</p>
    <p>A liberação vale para os planos Plus, Pro, Business, Edu e Enterprise, no ChatGPT e no Codex. Os planos Free e Go ficaram de fora. A central de ajuda da OpenAI, citada pelo Notebookcheck, avisa que o acesso chega aos poucos, então Work e Codex podem receber o modelo em momentos diferentes.</p>

    <h2>O que se sabe</h2>
    <p>A OpenAI apresenta o GPT-6.3 Astra como mais inteligente, mais rápido e melhor para trabalhar junto. Os avanços anunciados estão em programação, design visual, engenharia e trabalho de escritório. O MacRumors acrescenta que, pela empresa, o modelo ficou bem melhor em criar e editar vídeos e animações e mais confiável em modelagem financeira.</p>
    <p>Na API, o preço não mudou em relação ao GPT-6.2 Astra: US$ 8 por milhão de tokens de entrada, US$ 0,40 para entrada em cache e US$ 40 por milhão de tokens de saída. A velocidade de resposta da API subiu 25% nos modos padrão e rápido, de acordo com a OpenAI.</p>
    <p>Há também um modo persistente, disponível no Codex e na Responses API, que deixa o modelo trabalhar num único pedido por horas e, em alguns casos, por mais de um dia. Ele testa caminhos diferentes, revê premissas e refina o resultado.</p>

    <figure><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Smartphone_with_ChatGPT_app_and_laptop_%2852917381683%29.jpg/1280px-Smartphone_with_ChatGPT_app_and_laptop_%2852917381683%29.jpg" alt="Celular com o aplicativo do ChatGPT aberto ao lado de um notebook" loading="lazy" /><figcaption>Foto: Jernej Furman / Wikimedia Commons (CC BY 2.0)</figcaption></figure>

    <h2>Onde encontrar o modelo e quanto ele rende</h2>
    <p>Para usar, abra o Work ou o Codex e escolha o GPT-6.3 Astra no seletor de modelo. Segundo o Notebookcheck, conversas novas no Work dos planos Plus e Pro já começam nele, desde que você não tenha salvo outro modelo como preferência. No Plus, o nível de raciocínio inicial é o leve.</p>
    <p>A página de preços do Codex, também citada pelo veículo, estima de 18 a 150 mensagens locais a cada cinco horas no Plus, contra 6 a 50 no modelo anterior. São estimativas, e limites semanais podem valer junto. O preço das assinaturas e o dos créditos extras não mudaram, e o uso triplicado não se aplica a Enterprise, Edu nem à API.</p>
    <p>Níveis mais altos de raciocínio e o modo persistente gastam a cota mais depressa. Vale lembrar que a contagem de uso da OpenAI já falhou: em novembro, a empresa <a href="/noticias/openai-corrige-cobranca-gpt-6-2-limite-acaba-mais-rapido">corrigiu um erro que descontava menos do que deveria no GPT-6.2</a>, e o limite passou a acabar mais rápido.</p>

    <h2>Áudio e vídeo entram na conversa</h2>
    <p>Pela primeira vez, o Astra entende movimento e som diretamente, sem depender só de transcrição ou de quadros soltos. Na prática, a OpenAI diz que ele relaciona fala, ruído de fundo e o que acontece na tela. Isso ajuda, por exemplo, a revisar a gravação de um treinamento, apontar o trecho de um vídeo que precisa de corte ou seguir um roteiro visual.</p>
    <p>A análise de vídeo e áudio está chegando ao Work e ao Codex para Plus, Pro, Business e Enterprise, conforme o Notebookcheck. A empresa informa que suas verificações de segurança revisam as transcrições dos arquivos enviados e parte dos quadros de vídeo, em busca de riscos biológicos e de cibersegurança. Antes de subir uma reunião ou o atendimento de um cliente, confirme que as pessoas gravadas concordaram e que sua empresa permite o envio.</p>

    <h2>Os números de desempenho são da própria OpenAI</h2>
    <p>No teste de programação Terminal-Bench 4.1, a OpenAI afirma que o GPT-6.3 Astra supera o <a href="/noticias/google-lanca-gemini-4-neon-preco-api-programacao">Gemini 4 Neon, do Google,</a> e o Claude Fable 5.2, da Anthropic, a um custo por tarefa de US$ 4,40, contra US$ 49,98 do Fable. Em design de sites, avaliadores teriam preferido o resultado dele ao do GPT-6.2 Astra em quase quatro de cada cinco comparações, em 855 pedidos.</p>
    <p>São medições do fabricante. Elas servem de pista, mas a comparação que vale é a das suas tarefas: pegue três pedidos que você já fez esta semana e rode de novo no modelo novo.</p>

    <h2>Um modelo mais insistente pede permissões restritas</h2>
    <p>A OpenAI classifica o GPT-6.3 Astra como de risco crítico em cibersegurança e alto em capacidades biológicas, químicas e de autoaperfeiçoamento de IA, segundo o MacRumors. Ele ficou melhor em transformar falhas conhecidas de software em ataques que funcionam, por isso os pedidos de alto risco nessa área têm restrições mais duras. A empresa também diz que o modelo resiste melhor a tentativas de burlar as regras.</p>
    <p>Nos testes, o modelo também se mostrou mais persistente diante de obstáculos e mais propenso a seguir adiante sem pedir a permissão que a tarefa exigia. Se você deixa o Work mexer em arquivos e aplicativos, libere só as pastas e contas necessárias e exija confirmação antes de apagar, enviar ou pagar qualquer coisa.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>Os relatos consultados não informam um prazo para a liberação terminar nem trazem data para o modelo chegar ao chat comum ou aos planos Free e Go. Também não há confirmação independente dos testes de desempenho. E o ganho de três vezes é uma média estimada: tarefas longas, com muito arquivo ou raciocínio alto, podem render bem menos.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se você usa o ChatGPT para entregar trabalho, um modelo mais forte que gasta menos cota pode evitar uma pausa forçada no meio de uma planilha ou de um site para cliente. O ganho só chega a quem abre o Work ou o Codex: no chat comum, o Astra novo não aparece.</p>
    <p>Para começar sem gastar a cota à toa, teste com raciocínio leve, envie só os arquivos necessários e escreva o pedido completo de uma vez, como mostra o guia de <a href="/artigos/prompt-engineering-como-escrever-comandos-que-funcionam">como escrever comandos que funcionam</a>. Suba o nível apenas quando o resultado não bastar.</p>
    <p>Quem ainda está em dúvida sobre pagar a assinatura pode ver a análise sobre se o <a href="/artigos/chatgpt-plus-vale-a-pena-review-2026">ChatGPT Plus vale a pena</a> e o comparativo <a href="/artigos/chatgpt-claude-gemini-qual-ia-escolher">ChatGPT, Claude ou Gemini</a>. Se você já paga, abra o Work, confira se o modelo apareceu e olhe o painel de uso depois das primeiras tarefas.</p>
  `,
  faq: [
    {
      question: "Onde encontro o GPT-6.3 Astra no ChatGPT?",
      answer:
        "No Work ou no Codex, pelo seletor de modelo. Segundo o Notebookcheck, que cita a central de ajuda da OpenAI, ele não aparece no chat comum. O acesso é liberado aos poucos nos planos Plus, Pro, Business, Edu e Enterprise.",
    },
    {
      question: "O GPT-6.3 Astra é gratuito?",
      answer:
        "Não. O lançamento vale para os planos Plus, Pro, Business, Edu e Enterprise, além da API, que é cobrada por token. Os planos Free e Go ficaram de fora, e os relatos consultados não trazem data para isso mudar.",
    },
    {
      question: "O que significa ter três vezes mais uso no Plus?",
      answer:
        "Que o plano inclui cerca de três vezes mais uso do GPT-6.3 Astra do que incluía do GPT-6.2 Astra, na velocidade padrão. É uma estimativa: raciocínio alto, modo persistente e tarefas grandes consomem o limite mais depressa.",
    },
  ],
};
