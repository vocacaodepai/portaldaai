import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "openai-skydive-chatgpt-mac-voz-controla-computador",
  title: "Skydive: ChatGPT passa a operar o seu Mac por voz, só no Pro",
  summary:
    "A OpenAI lançou o Skydive, que deixa o ChatGPT operar o Mac por voz ou texto. Veja quem tem acesso, quantas horas por semana cada plano rende e os cuidados.",
  author: "Bruno Danello",
  sourceName: "OpenAI",
  sourceUrl: "https://openai.com/index/meet-skydive/",
  date: "2026-12-15",
  publishedAt: "2026-12-15T08:58:00-03:00",
  topic: "lancamentos",
  imageQuery: "ChatGPT app laptop",
  content: `
    <p>A OpenAI lançou na segunda-feira, 14 de dezembro, o Skydive, uma interface que permite ao ChatGPT usar o seu computador enquanto você fala ou digita o que quer. Ele vê a tela, clica, escreve e navega pelos aplicativos, e você acompanha tudo e muda o rumo no meio da tarefa. Por ora, só roda no aplicativo do ChatGPT para Mac.</p>
    <p>O acesso é restrito: segundo a própria OpenAI, vale para usuários do plano Pro fora do Espaço Econômico Europeu, do Reino Unido e da Suíça, e para todos os assinantes do Business Premium no mundo. Como o Brasil não está na lista de exclusões, quem tem Pro aqui entra na primeira leva.</p>

    <h2>O que se sabe</h2>
    <p>A empresa descreve o Skydive como uma nova forma de comandar o computador com palavras. Em vez de tirar uma foto da tela a cada passo, como fazem os agentes de uso de computador atuais, ele recebe um vídeo ao vivo de toda a área de trabalho e o áudio do microfone. A OpenAI diz que, por isso, o sistema às vezes já começa o primeiro passo enquanto você ainda explica o pedido.</p>
    <p>Dá para alternar entre voz e texto na mesma sessão. O Skydive também desenha na tela: pode circular o botão que você deve clicar, anotar um aplicativo e ensinar o caminho, em vez de fazer sozinho. A tecnologia por trás é a família de modelos GPT-6, a mesma do <a href="/noticias/openai-lanca-gpt-6-3-astra-work-codex-tres-vezes-mais-uso">GPT-6.3 Astra</a>, lançado na semana passada.</p>
    <p>Para começar, atualize o aplicativo do ChatGPT no Mac e clique no novo ícone do Skydive, no canto inferior esquerdo, ao lado do seu perfil. Depois, a sessão também abre pelo ícone no Dock ou por um atalho de teclado. A versão para Windows aparece como "em breve", sem data.</p>

    <h2>Quantas horas cada plano rende</h2>
    <p>O Skydive não tem cota própria: ele gasta o mesmo limite de uso do ChatGPT e do Codex, tanto quando age quanto quando apenas escuta. A OpenAI publicou uma estimativa de quantas horas por semana cada plano aguenta se você gastasse tudo só com ele:</p>
    <ul>
      <li>Pro 100: cerca de 5 horas por semana;</li>
      <li>Pro 200: cerca de 10 horas por semana;</li>
      <li>Pro 500 na velocidade padrão: cerca de 25 horas por semana;</li>
      <li>Pro 500 na velocidade máxima, disponível só nesse plano: cerca de 2,7 horas por semana;</li>
      <li>Business Premium: cerca de 5 horas por semana.</li>
    </ul>
    <p>Na prática, quem assina o Pro de entrada pode esgotar o limite da semana em poucas sessões longas. E esse gasto sai da mesma conta que você usa para programar no Codex ou conversar. Antes de adotar o recurso na rotina, acompanhe o painel de uso nos primeiros dias.</p>

    <h2>Os números de velocidade são da própria OpenAI</h2>
    <p>A empresa afirma que o Skydive responde de 17 a 26 vezes mais rápido do que o uso de computador que já existe no ChatGPT, medido pelo tempo até o modelo enxergar uma informação nova e agir sobre ela. O fator de 17 vale para a velocidade padrão e o de 26 para a máxima, ambos comparados com o GPT-6.1 Terra no modo rápido.</p>
    <p>No teste OSWorld 2.1, a OpenAI diz que a precisão ficou parecida com a do modo atual, mas o tempo médio por tarefa caiu de cerca de 11 minutos para cerca de 2 minutos. O texto de abertura fala em velocidade "mais de 10 vezes" maior, uma medida diferente das duas anteriores, e a página não explica como elas se relacionam. São resultados do fabricante, sem checagem independente até agora.</p>

    <h2>Controle, pausas e privacidade</h2>
    <p>Você pode interromper o Skydive clicando no botão de parar, apertando Esc duas vezes ou usando o mesmo atalho que inicia a sessão. Mexer o mouse também retoma o controle, e a velocidade do ponteiro é ajustável. Antes de ações mais delicadas, como enviar uma mensagem ou apagar arquivos de forma definitiva, o recurso espera alguns segundos.</p>
    <p>Sobre dados, a OpenAI afirma que imagens, vídeo e áudio do aplicativo não são guardados nem retidos. A empresa diz que pode manter uma transcrição do que foi dito, um resumo em texto do que estava na tela e um registro das ações, mas só quando uma verificação de segurança sinaliza algum problema. Um sistema de checagem em tempo real pode bloquear uma resposta ou interromper uma ação.</p>
    <p>Por ver a tela inteira, o Skydive enxerga também o que não é da tarefa: e-mails abertos, planilhas de clientes, senhas visíveis. Antes de ligar, feche o que for sensível. No Mac, vale revisar quais programas já têm acesso total ao disco, assunto da nossa notícia sobre o <a href="/noticias/apple-macos-full-disk-access-agentes-ia">acesso ao disco por agentes de IA no macOS</a>.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>A OpenAI diz que trabalha para levar o Skydive aos usuários Pro do Espaço Econômico Europeu, do Reino Unido e da Suíça, mas não dá data. Também não há prazo para o Windows nem para planos mais baratos, como o Plus. A velocidade, segundo a própria empresa, ainda depende de quão rápido os sites e aplicativos respondem, e alguns deles podem limitar o ritmo de quem os opera.</p>
    <p>Os detalhes de segurança estão num apêndice do relatório do GPT-6.1 Terra, que não analisamos nesta matéria. Todos os números desta matéria vêm da página oficial de lançamento da OpenAI, e não houve teste independente do recurso.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se você trabalha no Mac e repete tarefas como conferir planilhas, preencher cadastros, organizar arquivos ou montar apresentações, o Skydive tenta tirar do caminho o vaivém de copiar, colar e explicar. A disputa também esquenta: a <a href="/noticias/meta-lanca-muse-for-mac-agente-executa-acoes-computador">Meta já lançou um agente para Mac</a> e o <a href="/noticias/github-copilot-computer-use-desktop-preview">GitHub Copilot testa uso de computador no desktop</a>.</p>
    <p>Para quem ainda decide se paga a assinatura, o recurso só existe nos planos mais caros. Veja antes a análise sobre se o <a href="/artigos/chatgpt-plus-vale-a-pena-review-2026">ChatGPT Plus vale a pena</a> e o comparativo <a href="/artigos/chatgpt-claude-gemini-qual-ia-escolher">ChatGPT, Claude ou Gemini</a>. Se você já é Pro, comece por uma tarefa pequena e descrita por inteiro, como ensina o guia de <a href="/artigos/prompt-engineering-como-escrever-comandos-que-funcionam">como escrever comandos que funcionam</a>, e confira o resultado antes de confiar o próximo passo ao agente.</p>
  `,
  faq: [
    {
      question: "O que é o Skydive da OpenAI?",
      answer:
        "É uma interface do aplicativo do ChatGPT para Mac que deixa o assistente usar o computador por voz ou texto. Ele vê a tela, clica, digita e navega, e você pode interromper ou corrigir a qualquer momento.",
    },
    {
      question: "Quem pode usar o Skydive no Brasil?",
      answer:
        "Segundo a OpenAI, o recurso foi liberado para usuários do plano Pro fora do Espaço Econômico Europeu, do Reino Unido e da Suíça, além de todos os assinantes do Business Premium. O Brasil não está entre as exclusões. Funciona só no Mac por enquanto.",
    },
    {
      question: "O Skydive guarda imagens da minha tela?",
      answer:
        "A OpenAI afirma que não guarda imagens, vídeo nem áudio do aplicativo. Ela diz que pode reter uma transcrição, um resumo em texto da tela e um registro das ações, apenas quando uma verificação de segurança sinaliza um problema.",
    },
  ],
};
