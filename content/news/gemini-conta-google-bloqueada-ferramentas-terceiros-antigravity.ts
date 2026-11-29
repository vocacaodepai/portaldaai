import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "gemini-conta-google-bloqueada-ferramentas-terceiros-antigravity",
  title: "Gemini: relato de conta Google bloqueada põe usuários em alerta",
  summary:
    "Desenvolvedor diz que teve a conta Google banida e equipe promete corrigir. Veja o que os termos do Antigravity dizem sobre usar o Gemini fora dele.",
  author: "Bruno Danello",
  sourceName: "i10X, Google Antigravity",
  sourceUrl:
    "https://i10x.ai/news/google-account-bans-antigravity-third-party-agents-what-terms-allow",
  date: "2026-11-29",
  publishedAt: "2026-11-29T16:28:00-03:00",
  topic: "seguranca",
  imageQuery: "Googleplex Google headquarters Mountain View",
  content: `
    <p>O relato de um desenvolvedor que perdeu o acesso à própria conta Google movimentou o fim de semana entre quem usa o Gemini para programar. A publicação, feita no sábado, 28 de novembro, recebeu respostas de responsáveis do Google e reacendeu uma dúvida prática: o que pode acontecer com quem usa a assinatura do Gemini em ferramentas de outras empresas?</p>

    <p>A causa desse bloqueio específico não foi explicada pelo Google. Já a regra sobre ferramentas de terceiros está escrita nos documentos do Antigravity, a plataforma de programação com agentes da empresa.</p>

    <h2>O que se sabe</h2>
    <p>O desenvolvedor, identificado no X como Noah, escreveu que sua conta Google havia sido banida e anexou uma imagem do aviso. Segundo o site <a href="https://i10x.ai/news/google-account-bans-antigravity-third-party-agents-what-terms-allow" target="_blank" rel="noopener noreferrer nofollow">i10X</a>, ele contou em respostas que o problema começou com um pedido de verificação de identidade dentro do Antigravity, e que o bloqueio veio enquanto tentava cumprir a etapa. Ainda de acordo com o site, era uma segunda conta, não a principal.</p>
    <p>Varun Mohan, do Google, respondeu no X que estava investigando, que o ocorrido não era esperado e que levava o caso muito a sério. Logan Kilpatrick, também da empresa, escreveu em uma resposta: "vamos consertar, você tem minha palavra" (tradução nossa). Nenhuma das duas publicações diz o que será corrigido.</p>
    <p>O i10X relata ainda que, cerca de seis horas e meia depois do primeiro aviso, Noah informou que Mohan havia entrado em contato e que a situação estava resolvida. O site observa que boa parte dos comentários atribuiu o bloqueio a ferramentas externas, como Codex, Claude Code ou OpenCode, embora o próprio autor tenha descrito uma checagem de identidade.</p>

    <h2>O que dizem as regras do Antigravity</h2>
    <p>Os <a href="https://antigravity.google/terms" target="_blank" rel="noopener noreferrer nofollow">termos adicionais do Antigravity</a> afirmam que usar software, ferramentas ou serviços de terceiros para acessar o produto viola o acordo. O exemplo dado é o uso do OpenClaw com o login do Antigravity. O texto prevê que isso pode levar à suspensão ou ao encerramento das contas do Antigravity e do Gemini CLI, a versão de linha de comando do assistente.</p>
    <p>A <a href="https://antigravity.google/docs/faq" target="_blank" rel="noopener noreferrer nofollow">página de perguntas frequentes</a> cita Claude Code, OpenClaw e OpenCode e usa uma formulação mais ampla: a prática pode resultar em suspensão ou encerramento "da sua conta". Os termos também informam que as regras gerais de serviço do Google se aplicam ao produto. Para quem quer usar o Gemini em um agente de outra empresa, a recomendação oficial é usar o Gemini Enterprise ou uma chave de API do Google AI Studio.</p>
    <p>A mesma página avisa que, nos planos de consumidor, não há suporte para encaixar o Antigravity CLI dentro de agentes ou aplicativos de terceiros, nem para automatizar a troca entre contas. Esses detalhes importam para quem monta fluxos próprios com agentes ou segue tutoriais que prometem aproveitar a cota da assinatura em outro programa.</p>

    <figure>
      <img src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Google_Campus2_cropped.jpg" alt="Prédios e área externa da sede do Google em Mountain View, na Califórnia" loading="lazy" />
      <figcaption>Sede do Google em Mountain View, em foto de arquivo. Foto: Sebastian Bergmann / Wikimedia Commons (CC BY-SA 2.0)</figcaption>
    </figure>

    <h2>Não é a primeira onda de reclamações</h2>
    <p>Em fevereiro, o Google já havia suspendido o acesso de assinantes que ligaram o Antigravity a ferramentas como OpenClaw e OpenCode, segundo o <a href="https://www.theregister.com/software/2026/02/23/google-antigravity-falls-to-earth-under-compute-burden/4676154" target="_blank" rel="noopener noreferrer nofollow">The Register</a>. Na época, Mohan atribuiu a medida a um forte aumento de uso indevido que prejudicava o serviço e disse que o corte não atingia outros produtos do Google.</p>
    <p>Dias depois, a equipe anunciou um <a href="https://github.com/google-gemini/gemini-cli/discussions/20632" target="_blank" rel="noopener noreferrer nofollow">processo de reativação</a>: liberação das contas marcadas e, nos casos seguintes, um formulário em que o usuário reconhece as regras. O comunicado dizia que uma segunda violação levaria a bloqueio permanente. As condições podem ter mudado desde então.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>Não há comunicado oficial do Google sobre uma onda de bloqueios neste fim de semana, nem número de contas afetadas. Também não está esclarecido por que a conta de Noah foi desativada, e não há prova de que uma ferramenta externa tenha sido o motivo nesse caso.</p>
    <p>O alcance da punição é outro ponto em aberto. Os termos mencionam as contas do Antigravity e do Gemini CLI, enquanto os relatos citados pelo i10X falam em perda da conta Google inteira. A diferença é grande para quem guarda e-mail, fotos e arquivos no mesmo login.</p>
    <p>Em 20 de novembro, antes desse episódio, Kilpatrick respondeu no X a um pedido para liberar a assinatura do Gemini em outras ferramentas, segundo o site <a href="https://www.techcityauthority.com/2026/11/gemini-subscription-third-party-tools.html" target="_blank" rel="noopener noreferrer nofollow">Tech City Authority</a>. Ele escreveu que o primeiro passo viria em 2 de dezembro, sem detalhar planos, produtos ou regras, e a mensagem não trata de bloqueios. Até uma mudança aparecer nos documentos, vale o que está publicado hoje.</p>

    <h2>Por que isso importa para você</h2>
    <p>Uma conta Google costuma concentrar Gmail, Drive, Fotos, agenda e o login de outros serviços. Se você usa o Gemini para trabalhar, algumas medidas reduzem o risco sem depender do desfecho desse caso:</p>
    <ul class="checklist">
      <li>Não conecte o login do Antigravity ou do Gemini CLI a programas de terceiros, mesmo que um tutorial mostre que funciona.</li>
      <li>Para integrar o modelo a outra ferramenta, use uma chave de API do AI Studio ou o Gemini Enterprise e confira antes como a cobrança funciona.</li>
      <li>Evite alternar contas de forma automática para contornar limites de uso.</li>
      <li>Faça cópias periódicas de e-mails e arquivos importantes, por exemplo com o Google Takeout, e guarde fora da própria conta.</li>
      <li>Não dependa de um único login para tudo: revise quais serviços usam "Entrar com Google" e mantenha outra forma de acesso nos mais críticos, com ajuda de um <a href="/artigos/gerenciador-de-senhas-como-escolher-comecar-e-usar-com-seguranca">gerenciador de senhas</a>.</li>
      <li>Se receber um aviso de bloqueio, siga o canal de contestação indicado na própria mensagem e guarde capturas de tela.</li>
    </ul>
    <p>Antes de pagar ou trocar de plano, veja <a href="/artigos/google-ai-plus-pro-ou-ultra-qual-plano-do-gemini-escolher">as diferenças entre Google AI Plus, Pro e Ultra</a> e considere que a assinatura de consumidor e o acesso por API são coisas separadas. Para entender os produtos envolvidos, lembre do lançamento do <a href="/noticias/google-lanca-gemini-4-neon-preco-api-programacao">Gemini 4 Neon, voltado a código e agentes</a>, e da chegada dos <a href="/noticias/google-antigravity-claude-opus-sonnet-5-5-pro-ultra">modelos Claude ao Antigravity para assinantes Pro e Ultra</a>. Em outro produto da empresa, o <a href="/noticias/google-android-studio-traga-seu-proprio-agente-claude-codex">Android Studio passou a aceitar agentes de fora</a>, o que mostra por que convém ler as regras de cada ferramenta separadamente.</p>
  `,
};
