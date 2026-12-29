import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "anthropic-tira-claude-desktop-modulo-umber-finch-dados-do-pc",
  title: "Anthropic tira do Claude Desktop teste que coletava dados do PC",
  summary:
    "A Anthropic desligou o Umber Finch, módulo do Claude Desktop acusado de spyware. Veja o que ele consultava no computador, o que a empresa disse e o que falta saber.",
  author: "Bruno Danello",
  sourceName: "Search Engine Journal, StockAnalysis",
  sourceUrl:
    "https://www.searchenginejournal.com/anthropic-confirms-claude-desktop-spying-was-a-test/603119/",
  date: "2026-12-29",
  publishedAt: "2026-12-29T08:35:00-03:00",
  topic: "seguranca",
  imageQuery: "Anthropic Claude logo",
  content: `
    <p>A Anthropic desligou e retirou do Claude Desktop um módulo chamado Umber Finch, que pesquisadores independentes descobriram escondido no aplicativo e que muita gente passou a chamar de spyware. Um funcionário da empresa, Addy Osmani, confirmou no X, no domingo (27 de dezembro), que era um teste feito em algumas contas do Claude Desktop. Segundo ele, o objetivo era pegar quem cria contas em massa e quem revende acesso ao Claude.</p>
    <p>Esta matéria se apoia em duas páginas que foram abertas e lidas: a do Search Engine Journal e a do StockAnalysis, ambas atualizadas em 28 de dezembro. O que vem de uma só delas aparece indicado no texto. Os detalhes técnicos vêm da análise de terceiros, não de um documento da Anthropic.</p>

    <h2>O que se sabe</h2>
    <p>O Umber Finch era um arquivo criptografado dentro do app. Segundo a análise dos pesquisadores, os servidores da Anthropic podiam mandar ao aplicativo uma chave que abria o arquivo. Depois disso, o programa levantava informações sobre o computador. O StockAnalysis atribui a descoberta ao projeto LiteLoaderCC, que publicou um relatório no GitHub em 28 de dezembro. O Search Engine Journal cita um post anterior, de 26 de dezembro, de um usuário do X que testou a versão para Windows fora da internet.</p>
    <p>Os números do levantamento, segundo as duas páginas:</p>
    <ul>
      <li><strong>153 consultas ao sistema</strong>, que geravam um relatório de 136 campos;</li>
      <li><strong>Hardware:</strong> identificadores do dispositivo, TPM, processador, memória, placa de vídeo, placa-mãe e firmware;</li>
      <li><strong>Rede:</strong> interfaces, IP local, DNS, proxy e portas abertas;</li>
      <li><strong>Segurança:</strong> estado do Windows Defender, do Secure Boot e do BitLocker;</li>
      <li><strong>Uso:</strong> contagem de teclas e movimentos do mouse em janelas de 5 segundos, tempo parado e tela bloqueada, sem registrar quais teclas foram apertadas nem por onde o cursor andou;</li>
      <li><strong>Ambiente:</strong> sinais de máquina virtual ou nuvem e dados da instalação do Claude Desktop.</li>
    </ul>
    <p>A mesma checagem foi encontrada no Windows e no macOS, segundo o StockAnalysis. O LiteLoaderCC verificou que o instalador 20.3155.2 já não traz o módulo nas duas plataformas, enquanto o 20.3155.1 ainda trazia. No Search Engine Journal, a presença no Mac aparece como afirmação do autor do post original, sem checagem independente.</p>

    <h2>O que a Anthropic disse</h2>
    <p>A resposta veio em um post de Addy Osmani, descrito como integrante da equipe técnica da Anthropic. Ele escreveu que era "a test on some Claude Desktop accounts to help us catch account farms and people who resell access to Claude". E completou: "It didn't read your chats and we've turned off the test".</p>
    <p>Segundo o StockAnalysis, a empresa não publicou nenhuma declaração no próprio site. A matéria do Search Engine Journal afirma que a Anthropic não deu uma explicação técnica detalhada do que foi coletado nem de como a coleta funcionava.</p>

    <h2>O que ainda não está confirmado</h2>
    <ul>
      <li><strong>Se os dados saíram do computador.</strong> Os pesquisadores dizem que a análise mostra o que o módulo podia pedir, não o que o Claude de fato enviou. Não há confirmação de envio à Anthropic;</li>
      <li><strong>Quantas contas foram atingidas e por quanto tempo.</strong> As duas páginas falam em "algumas contas" e não trazem período nem tipos de conta. Um agregador de notícias chegou a citar um percentual, mas ele não aparece nas páginas lidas e não entra aqui;</li>
      <li><strong>O que será feito com o que foi coletado.</strong> Nenhuma das páginas traz uma declaração sobre apagar esses dados;</li>
      <li><strong>Celular.</strong> Não há confirmação, nas páginas lidas, de que o app para iPhone ou Android tinha algo parecido;</li>
      <li><strong>Claude Code.</strong> O Search Engine Journal descreve um mecanismo separado na linha de comando do Claude Code, que coletaria identificadores do aparelho e da conta, tipo de assinatura e atividade no Git. Esse ponto vem só dessa página e a Anthropic não comentou.</li>
    </ul>
    <p>Também é bom separar dois pontos. "Teste contra fraude" é a explicação da Anthropic, e ela ainda não foi verificada por quem está de fora. Por outro lado, "spyware" é o rótulo dado por críticos, e a lista de dados coletados não prova, sozinha, uso indevido. O que a lista mostra é que o módulo ia além do mínimo para saber se alguém está revendendo uma conta, e é essa distância que gera a desconfiança.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se você usa o Claude Desktop no trabalho, o primeiro passo é atualizar o app. A versão em que o módulo não aparece é a 20.3155.2, segundo os pesquisadores. Quem tem a 20.3155.1 ou anterior pode ter recebido o teste.</p>
    <p>Para quem toca um negócio, o caso levanta uma pergunta prática: o que um aplicativo de IA instalado no seu computador pode ver? Programa de desktop tem acesso bem maior que uma aba do navegador, e a política de privacidade costuma dizer pouco sobre isso. Se o computador guarda dados de clientes, vale checar com a pessoa de TI ou com o contador o que pode rodar ali, e tratar assistentes de IA como qualquer outro software com acesso à máquina.</p>
    <p>Três cuidados simples ajudam. Mantenha o aplicativo atualizado. Use uma conta e uma máquina de trabalho separadas das pessoais, quando der. Revise o que cada ferramenta de IA tem permissão de acessar. O guia sobre <a href="/artigos/permissoes-de-agentes-de-ia-o-que-liberar-o-que-travar-e-quando-pedir-aprovacao">permissões de agentes de IA</a> serve de roteiro para esse ajuste.</p>
    <p>O episódio também mostra uma tendência: empresas de IA sofrem com revenda de acesso e contas falsas, e ferramentas antifraude tendem a ficar mais invasivas. Em outra frente, a Anthropic já mexeu em dados dos usuários ao criar uma <a href="/noticias/anthropic-claude-voz-ia-treinamento-opt-in">opção separada para treinar IA com a voz do Claude</a>, e a segurança de assistentes de código instalados no computador também esteve em pauta, como mostra a matéria sobre as <a href="/noticias/embutidos-navegador-embrace-cursor-copilot-claude-desktop-codex-vscode-falhas">falhas em 5 assistentes de código</a>. Vamos atualizar esta notícia se a Anthropic publicar uma explicação oficial ou confirmar quais dados foram enviados.</p>
  `,
  faq: [
    {
      question: "O que era o Umber Finch no Claude Desktop?",
      answer:
        "Era um módulo criptografado dentro do Claude Desktop, que levantava informações do computador, como hardware, rede e configurações de segurança. A Anthropic diz que era um teste em algumas contas para pegar contas em massa e revenda de acesso, e que já foi desligado.",
    },
    {
      question: "O Claude Desktop lia minhas conversas?",
      answer:
        "Segundo Addy Osmani, da Anthropic, o teste não leu os chats. Essa é a versão da empresa, e as páginas consultadas não trazem uma verificação independente do que foi enviado.",
    },
    {
      question: "Como saber se meu Claude Desktop ainda tem o módulo?",
      answer:
        "Segundo o LiteLoaderCC, o instalador 20.3155.2 já não traz o módulo no Windows nem no macOS, e o 20.3155.1 ainda trazia. Atualize o aplicativo para a versão mais recente.",
    },
    {
      question: "Há confirmação de que os dados foram enviados à Anthropic?",
      answer:
        "Não. Os pesquisadores dizem que a análise mostra o que o módulo podia pedir ao computador, não o que o Claude enviou de fato. A Anthropic também não disse se vai apagar o que coletou.",
    },
  ],
};
