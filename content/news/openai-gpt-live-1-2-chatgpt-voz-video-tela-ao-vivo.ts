import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "openai-gpt-live-1-2-chatgpt-voz-video-tela-ao-vivo",
  title: "ChatGPT ganha GPT-Live-1.2: voz que ouve, fala e vê ao mesmo tempo",
  summary:
    "A OpenAI lançou o GPT-Live-1.2: voz do ChatGPT com vídeo e tela ao vivo nos planos pagos e o Quip para Free e Go. Veja o que muda e as ressalvas.",
  author: "Bruno Danello",
  sourceName: "OpenAI, TechTudo, Unite.AI",
  sourceUrl:
    "https://www.techtudo.com.br/noticias/2026/12/chatgpt-agora-entende-o-que-voce-ve-e-ouve-em-tempo-real-veja-como-edsoftwares.ghtml",
  date: "2026-12-21",
  publishedAt: "2026-12-21T08:35:00-03:00",
  topic: "lancamentos",
  imageQuery: "ChatGPT logo",
  content: `
    <p>A OpenAI anunciou na sexta-feira, 18 de dezembro, o GPT-Live-1.2, o novo modelo por trás da conversa por voz do ChatGPT. Ele ouve, fala e olha ao mesmo tempo: durante a conversa, processa a fala e os quadros de vídeo da câmera ou da tela do celular compartilhada. Para quem paga Plus, Pro, Business ou Enterprise, ele já é o modelo de voz padrão. Quem usa o plano gratuito ou o Go recebe uma versão chamada GPT-Live-1.2 Quip.</p>
    <p>Os números e as promessas desta matéria vêm do anúncio da OpenAI, como relataram o TechTudo e o Unite.AI. Não houve teste independente até agora, e o próprio anúncio lista falhas conhecidas do recurso de vídeo. Vale ler com isso em mente.</p>

    <figure>
      <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" alt="Logotipo do ChatGPT, assistente de IA da OpenAI" loading="lazy" />
      <figcaption>Foto: OpenAI / Zhing Za / Wikimedia Commons (domínio público)</figcaption>
    </figure>

    <h2>O que se sabe</h2>
    <p>A OpenAI chama o GPT-Live-1.2 de seu modelo de voz mais inteligente e de fala mais natural. O termo técnico é vídeo full-duplex: em vez de esperar você terminar de falar para responder, o modelo escuta e fala em paralelo, e decide sozinho quando entrar na conversa. Quando o pedido exige raciocínio mais pesado, ele delega a tarefa a outro modelo e continua conversando com você.</p>
    <p>Segundo o TechTudo, o recurso de câmera na conversa por voz não estreia agora. O que muda é o modelo por baixo dele. O Unite.AI lembra que o GPT-Live original saiu em 8 de julho de 2026, com áudio simultâneo e delegação de tarefas, e que o antigo modo de voz Advanced foi aposentado no início de dezembro. Foi o tema do nosso texto sobre a <a href="/artigos/voz-do-chatgpt-advanced-e-standard-saem-em-11-de-dezembro-o-que-muda-com-o-live">saída do Advanced e do Standard em 11 de dezembro</a>.</p>
    <p>Os exemplos de uso citados pela OpenAI são bem práticos: montar um móvel com instruções passo a passo, traduzir placas de rua ou um cardápio apontando a câmera, trocar um pneu furado, aprender uma receita enquanto cozinha e corrigir a postura numa aula de yoga. Também aparece o uso do compartilhamento de tela para consultar o cardápio de um restaurante.</p>

    <h2>Quem recebe o quê</h2>
    <p>A divisão por plano é a parte que mais interessa a quem decide se vale pagar:</p>
    <ul>
      <li><strong>Plus, Pro, Business e Enterprise:</strong> o GPT-Live-1.2 é o modelo de voz padrão, no ChatGPT e no Codex, com vídeo ao vivo e compartilhamento de tela nos aplicativos de iOS e Android;</li>
      <li><strong>Free e Go:</strong> o modelo padrão é o GPT-Live-1.2 Quip, que a OpenAI descreve como mais simples. Segundo o Unite.AI, ele melhora o GPT-Live-1.1 em inteligência, percepção de áudio e seguimento de instruções.</li>
    </ul>
    <p>As matérias que li não deixam claro se o Quip tem vídeo ao vivo ou compartilhamento de tela, e o TechTudo registra que o anúncio não traz essa informação. Se você usa o plano gratuito, confira no seu aplicativo antes de contar com o recurso. Na web e no computador, os passos de ativação descritos são só para o celular.</p>
    <p>O TechTudo também cita 15 novas opções de voz, com sotaques mais naturais em inglês (Reino Unido, Índia, Austrália e Irlanda), árabe egípcio, mandarim, espanhol da Espanha e turco. Português não aparece na lista dessas vozes novas, e o anúncio não menciona o Brasil.</p>

    <h2>Como ativar câmera e tela</h2>
    <p>O caminho descrito pelo TechTudo é simples e funciona dentro da conversa de voz do aplicativo:</p>
    <ol>
      <li>Abra uma conversa de voz no ChatGPT, no iOS ou no Android;</li>
      <li>Para usar a câmera, toque no ícone de vídeo no canto superior direito e converse sobre o que ela mostra;</li>
      <li>Para mostrar a tela do celular, toque no ícone de mais (+) e escolha Compartilhar tela.</li>
    </ol>
    <p>Segundo a OpenAI, a câmera só fica ativa quando você liga o vídeo ao vivo ou escolhe compartilhar a tela, e você controla o que o ChatGPT vê. Para um uso do dia a dia sem surpresas, o guia de <a href="/artigos/assistente-de-voz-com-ia-como-usar-no-dia-a-dia">assistente de voz com IA</a> ajuda a montar uma rotina.</p>

    <h2>O que muda para quem desenvolve</h2>
    <p>O GPT-Live-1.2 também chega à API. De acordo com o Unite.AI, vídeo e áudio do microfone trafegam por uma conexão WebRTC, e há dois modos de delegar tarefas ao modelo de fundo: pela API de respostas da OpenAI ou por um agente ou serviço da própria aplicação. A empresa que cria o produto continua responsável por permissões, confirmações e pelo acesso aos sistemas internos. Um novo parâmetro, chamado speech_eagerness, controla a rapidez com que o modelo começa a responder.</p>
    <p>Sobre custo, o que a matéria registra é a regra de cobrança: as sessões de voz são cobradas por duração, e o modelo de fundo e as ferramentas entram à parte. Não há preço por minuto nem data de liberação em cada país nos textos que li. Quem cria atendimento por voz precisa esperar a página oficial de preços para fechar a conta.</p>

    <h2>Os números de desempenho são da OpenAI</h2>
    <p>A OpenAI diz que o GPT-Live-1.2 ficou igual ou acima de todos os modelos avaliados em 4 de 5 testes de vídeo, e acima dos demais em 4 de 5 testes de voz. Os valores não aparecem nas matérias. O Unite.AI explica que a comparação mistura notas publicadas por concorrentes com execuções feitas pela própria OpenAI, e que um traço na tabela significa que não existe nota comparável.</p>
    <p>Entre os parceiros citados, a Fin, de atendimento ao cliente, relatou uma redução de uma ordem de grandeza nas alucinações de geração de voz e cerca de 20% mais confiabilidade nas respostas em relação ao GPT-Live-1.1. A Be My Eyes, que apoia pessoas cegas e com baixa visão, testa o modelo para orientação em tempo real. São depoimentos escolhidos pela OpenAI, e não medições independentes.</p>

    <h2>As ressalvas que a própria OpenAI faz</h2>
    <p>O anúncio admite três limites do vídeo ao vivo. O modelo pode não captar movimentos rápidos, pode ler mal textos pequenos e pode dizer que você concluiu um passo que, na verdade, foi pulado. O último pesa mais do que parece: numa montagem de móvel ou num reparo elétrico, confiar num "ok, pode seguir" errado custa tempo e, às vezes, segurança.</p>
    <p>Sobre segurança, a OpenAI diz ter treinado o modelo para reconhecer sinais de risco nos vídeos e feito avaliações específicas para conversas com adolescentes e assuntos delicados. Segundo o Unite.AI, os resultados de áudio melhoraram em relação ao GPT-Live-1.1 na maioria das avaliações.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>Faltam informações que fazem diferença para o leitor brasileiro: se o recurso funciona bem em português, se há limite diário de uso do vídeo em cada plano, se o Quip tem câmera e tela e quando o vídeo chega à versão web. Os textos que li também não trazem preço em reais. Até a OpenAI detalhar, trate esses pontos como em aberto.</p>
    <p>Há ainda uma divergência de contagem entre as fontes sobre as vozes novas, e por isso usei só o número do TechTudo. Não abri o comunicado oficial da OpenAI, e esta matéria se apoia nos dois veículos que o relataram.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se você paga o ChatGPT e trabalha com as mãos ocupadas, como cozinha, oficina, loja ou obra, a câmera ao vivo pode substituir o vídeo de tutorial: você mostra o problema e pergunta. Para o pequeno negócio, serve para conferir uma etiqueta, traduzir a embalagem de um fornecedor estrangeiro ou ler um manual sem digitar nada. Teste primeiro com uma tarefa de baixo risco e confira o resultado antes de seguir cada etapa.</p>
    <p>Quem está no plano gratuito deve esperar uma melhora de voz com o Quip, mas sem garantia de vídeo. Se a dúvida é qual assistente combina com o seu uso, o comparativo <a href="/artigos/chatgpt-claude-gemini-qual-ia-escolher">ChatGPT, Claude ou Gemini: qual IA escolher</a> ajuda a decidir. E para acompanhar a corrida das vozes em tempo real, vale ler também sobre o <a href="/noticias/block-dessa-modelo-voz-full-duplex-roda-no-notebook">modelo de voz full-duplex que roda no notebook</a> e sobre as <a href="/noticias/chatgpt-voice-ganha-gpt-6-plugins-chatgpt-work">novidades do ChatGPT Voice com o GPT-6</a>.</p>
  `,
  faq: [
    {
      question: "O que é o GPT-Live-1.2?",
      answer:
        "É o novo modelo de voz do ChatGPT, anunciado pela OpenAI em 18 de dezembro de 2026. Ele ouve, fala e processa vídeo da câmera ou da tela ao mesmo tempo, e decide sozinho quando responder durante a conversa.",
    },
    {
      question: "Quem pode usar o GPT-Live-1.2 no ChatGPT?",
      answer:
        "Assinantes Plus, Pro, Business e Enterprise recebem o GPT-Live-1.2 como modelo de voz padrão, com vídeo e tela no iOS e no Android. Usuários Free e do plano Go recebem o GPT-Live-1.2 Quip, uma versão mais simples.",
    },
    {
      question: "Como usar a câmera na conversa por voz do ChatGPT?",
      answer:
        "Abra uma conversa de voz no aplicativo e toque no ícone de vídeo, no canto superior direito. Para mostrar a tela, toque no ícone de mais e escolha Compartilhar tela. A câmera só fica ativa quando você liga o vídeo.",
    },
    {
      question: "O GPT-Live-1.2 erra?",
      answer:
        "Sim, e a OpenAI avisa. O vídeo ao vivo pode não captar movimentos rápidos, pode ler mal textos pequenos e pode dizer que você concluiu um passo que foi pulado. Confira cada etapa em tarefas que envolvem risco.",
    },
  ],
};
