import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "claude-no-apple-watch-como-abrir-planos-aprovar-acoes-e-limites",
  title: "Claude no Apple Watch: como abrir, planos e limites",
  seoTitle: "Claude no Apple Watch: como abrir, planos e limites",
  excerpt:
    "O Claude chegou ao Apple Watch em 1º de dezembro. Veja requisitos, como abrir no relógio, como aprovar ações, o que não funciona e como proteger a conta.",
  metaDescription:
    "Claude no Apple Watch: requisitos (watchOS 26), planos com acesso, passo a passo para abrir, aprovação de ações, limites e o que fazer se perder o relógio.",
  category: "ferramentas",
  date: "2026-12-27",
  readTime: 7,
  imageQuery: "Apple Watch wrist voice assistant",
  seed: 2731,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "Segundo a Anthropic, o Claude para Apple Watch está disponível em todos os planos, mas vem desligado no Enterprise até um dono da conta ativar.",
    "Pede um Apple Watch com watchOS 26 ou superior e um iPhone pareado com o app do Claude atualizado.",
    "O relógio conversa por voz e pede sua aprovação para ações; não cria nem altera eventos de agenda ou lembretes.",
  ],
  content: `
    <p>Para usar o Claude no Apple Watch, atualize o app do Claude no iPhone pareado, entre na sua conta e abra o Claude no relógio com o iPhone por perto. Se o ícone não aparecer, instale pelo app Watch do iPhone. O relógio precisa estar com watchOS 26 ou superior, segundo a Central de Ajuda da Anthropic.</p>

    <p>Este guia foi montado a partir do <a href="https://claude.com/changelog/claude-comes-to-apple-watch" target="_blank" rel="noopener noreferrer">anúncio oficial de 1º de dezembro de 2026</a> e da <a href="https://support.claude.com/en/articles/18637277-use-claude-for-apple-watch" target="_blank" rel="noopener noreferrer">página de ajuda do Claude para Apple Watch</a>, lidas em 27/12/2026. Não é relato de uso: é um roteiro do que a empresa documenta, com os cuidados que cabem a quem leva uma IA para o pulso. Os nomes de botões aparecem em inglês, como na documentação.</p>

    <h2>O que é o Claude no Apple Watch e o que ele faz?</h2>

    <p>É um app do Claude para o relógio, focado em conversa por voz. A Anthropic descreve o uso assim: iniciar uma nova conversa por voz ou aprovar ações, como perguntar o que fazer para o jantar enquanto você caminha. A tela mostra se o Claude está ouvindo, pensando ou falando.</p>

    <p>Durante a conversa dá para silenciar o microfone, ajustar o volume, encerrar ou abrir as configurações para mudar voz, idioma, velocidade ou modelo. Se uma música ou ligação interromper, um toque em <strong>Resume</strong> retoma. Para entender como funciona o modo de voz em si, a Anthropic mantém a página <a href="https://support.claude.com/en/articles/11101966-use-voice-mode" target="_blank" rel="noopener noreferrer">Use voice mode</a>.</p>

    <p>Se você já usa assistente de voz no dia a dia, a lógica é parecida, só que com o Claude do outro lado. Nosso guia sobre <a href="/artigos/assistente-de-voz-com-ia-como-usar-no-dia-a-dia">assistentes de voz com IA</a> ajuda a separar o que vale pedir por voz do que é melhor digitar.</p>

    <h2>Quem tem acesso e o que é preciso para usar</h2>

    <p>A Central de Ajuda informa que o recurso está nos planos Free, Pro, Max, Ultra, Team e Enterprise. No Enterprise, ele vem desligado no lançamento e um dono da conta pode ativar. Não está disponível para algumas organizações, entre elas as que ativaram HIPAA, e também para Claude for Intune, CMEK, FERPA, quem desligou o Chat ou bloqueou o Claude Mobile.</p>

    <table>
      <thead><tr><th>Item</th><th>O que a Anthropic informa</th></tr></thead>
      <tbody>
        <tr><td>Relógio</td><td>Apple Watch com watchOS 26 ou superior</td></tr>
        <tr><td>Celular</td><td>iPhone pareado com a versão mais recente do Claude para iOS</td></tr>
        <tr><td>Planos</td><td>Free, Pro, Max, Ultra, Team e Enterprise (no Enterprise, desligado por padrão)</td></tr>
        <tr><td>Sem o iPhone por perto</td><td>Funciona com Wi-Fi ou rede celular do relógio</td></tr>
        <tr><td>Idioma do relógio</td><td>A página não informa quais idiomas são aceitos</td></tr>
      </tbody>
    </table>

    <p>Um ponto que a página não responde é se o português funciona no relógio. Ela lista a configuração de idioma, mas não diz quais existem. Faça um teste curto na sua conta antes de contar com isso. Quem ainda está escolhendo plano pode comparar na nossa análise <a href="/artigos/chatgpt-claude-gemini-qual-ia-escolher">de qual IA escolher entre ChatGPT, Claude e Gemini</a>.</p>

    <h2>Como abrir o Claude no relógio, passo a passo</h2>

    <ol>
      <li><strong>Atualize o app.</strong> No iPhone, instale a versão mais recente do Claude.</li>
      <li><strong>Entre na conta.</strong> Abra o app e faça login.</li>
      <li><strong>Procure no relógio.</strong> Se o Claude não aparecer, abra o app Watch no iPhone e instale por lá.</li>
      <li><strong>Abra com o iPhone por perto.</strong> O relógio entra na sua conta sozinho.</li>
      <li><strong>Comece uma conversa.</strong> Toque em <strong>New session</strong> ou escolha uma conversa recente.</li>
    </ol>

    <p>Há um detalhe de rotina: cerca de a cada 14 dias o relógio precisa do iPhone por perto para entrar de novo. Se aparecer a mensagem "Looking for iPhone…", aproxime o relógio do celular e abra o Claude nele. Também é normal receber um e-mail sobre um novo Apple Watch após reinstalar ou quando o iPhone renova a chave de segurança. A tela de localização pode mostrar "Unknown location", o que a página diz ser esperado.</p>

    <h2>Aprovar ações: onde ficam os freios</h2>

    <p>Quando o Claude precisa de permissão para usar uma ferramenta, como enviar uma mensagem, aparece um cartão no relógio. Toque em <strong>Show details</strong> para ver o pedido e escolha <strong>Allow once</strong>, <strong>Always allow</strong> ou <strong>Decline</strong>. Para localização, agenda e lembretes, só aparecem <strong>Allow once</strong> e <strong>Decline</strong>. Em inglês, o Claude também pode pedir em voz alta e você responde sim ou não.</p>

    <p>Dois avisos da própria página pedem atenção. Primeiro, escolher <strong>Always allow</strong> para uma ferramenta conectada vale em todos os lugares onde você usa o Claude, não só no relógio. Segundo, em conversas no modo Auto, algumas ações podem rodar sem pedir sua aprovação. Em tela pequena é fácil tocar rápido demais, então prefira <strong>Allow once</strong> no começo. O risco de uma IA seguir instruções escondidas em páginas e e-mails é explicado em nosso texto sobre <a href="/artigos/prompt-injection-risco-de-ia-que-le-paginas-e-emails">prompt injection</a>.</p>

    <pre><code>Regras para esta conversa:
1. Antes de enviar qualquer mensagem em meu nome, leia o texto para mim.
2. Não use nenhuma ferramenta conectada sem me pedir.
3. Se algo não estiver claro, pergunte em vez de supor.
4. Responda em frases curtas, para eu ouvir no relógio.</code></pre>

    <p>Esse tipo de combinado funciona melhor quando o pedido é bem escrito. O guia de <a href="/artigos/prompt-engineering-como-escrever-comandos-que-funcionam">como escrever comandos que funcionam</a> serve também para voz.</p>

    <h2>Agenda, localização e o que o relógio não faz</h2>

    <p>A configuração de localização, agenda e lembretes fica em <strong>Settings &gt; Connectors</strong> no iPhone, com as opções <strong>Always</strong>, <strong>Ask</strong> e <strong>Never</strong>. A página registra limites claros:</p>

    <ul class="checklist">
      <li>O Claude só lê a agenda se todos os calendários estiverem selecionados; do contrário, não lê nenhum no relógio.</li>
      <li>A localização não está disponível nos planos Team e Enterprise.</li>
      <li>O relógio não cria nem altera eventos de agenda ou lembretes.</li>
      <li>Sem Wi-Fi ou rede celular no relógio e sem o iPhone por perto, não há como usar.</li>
    </ul>

    <p>Por isso, não conte com o relógio para marcar reunião por voz. Para quem quer que a IA mexa em outros apps, o caminho é o celular, como mostramos em <a href="/artigos/claude-app-celular-controlar-outros-apps">controlar outros apps pelo Claude no celular</a>. A página também não explica o que é enviado aos servidores nem por quanto tempo fica guardado, ponto que ela deixa em aberto.</p>

    <h2>Privacidade, perda do relógio e como sair</h2>

    <p>Falar com uma IA em voz alta traz um cuidado extra: o que você diz pode ser ouvido por quem está perto. Evite ditar dado pessoal de terceiros, senha ou número de cartão. Para entender o que costuma ir parar em ferramentas de IA, veja <a href="/artigos/ia-e-privacidade-o-que-voce-entrega-sem-perceber">o que você entrega sem perceber</a> e como <a href="/artigos/treino-de-ia-com-suas-conversas-como-desligar-no-gemini-e-no-claude">desligar o uso das conversas no treino</a>.</p>

    <p>Se o relógio for perdido ou você receber o aviso de novo aparelho sem ter feito nada, a Anthropic orienta entrar em claude.ai, abrir <strong>Settings &gt; Account</strong> e usar <strong>Log out of all devices</strong>. A página recomenda ainda manter senha no relógio e a detecção de pulso ligada, e marcar o aparelho como perdido no Buscar.</p>

    <p>Para sair do Claude só no relógio, remova o app no Watch do iPhone. Sair da conta no iPhone encerra a sessão nos dois aparelhos.</p>

    <h2>Quando faz sentido usar, e quando não</h2>

    <p>O relógio serve bem para perguntas rápidas com as mãos ocupadas: uma receita enquanto cozinha, uma ideia de nome, uma dúvida de vocabulário durante a caminhada. Para texto longo, planilha ou revisão cuidadosa, o celular ou o computador continuam melhores. Se você organiza seu trabalho em <a href="/artigos/projetos-no-claude-como-usar-limites-e-memoria-por-projeto">projetos no Claude</a>, a página do relógio não cita esse recurso, então trate-o como algo do celular e do computador.</p>

    <p>Um exemplo de planejamento, não de resultado medido: se você faz 3 perguntas curtas por dia que hoje exigem tirar o celular do bolso, e cada uma consome cerca de 30 segundos entre desbloquear, abrir e digitar, são 1,5 minuto por dia, ou perto de 45 minutos em um mês. É pouco tempo. O ganho real está na comodidade, não em produtividade enorme.</p>

    <p>Se quiser comparar com a concorrência, o ChatGPT também mexeu na voz neste mês, como mostra a matéria sobre a <a href="/artigos/voz-do-chatgpt-advanced-e-standard-saem-em-11-de-dezembro-o-que-muda-com-o-live">mudança da voz do ChatGPT em 11 de dezembro</a>. E antes de ligar qualquer permissão nova, passe pelo <a href="/artigos/como-escolher-ferramenta-de-ia-com-seguranca-checklist">checklist de segurança para ferramentas de IA</a>. Para acompanhar outras novidades, siga a categoria <a href="/categoria/ferramentas">Ferramentas</a>.</p>
  `,
  faq: [
    {
      question: "O Claude no Apple Watch é grátis?",
      answer:
        "Segundo a Central de Ajuda da Anthropic, o recurso está disponível em todos os planos, inclusive o Free. No Enterprise ele vem desligado no lançamento e um dono da conta pode ativar. Os limites de uso de cada plano não aparecem na página do relógio.",
    },
    {
      question: "Qual versão do relógio é necessária?",
      answer:
        "A página pede um Apple Watch com watchOS 26 ou superior e um iPhone pareado com a versão mais recente do Claude para iOS. A versão mínima do iOS não é informada. Se o Claude não aparecer no relógio, instale pelo app Watch do iPhone.",
    },
    {
      question: "O Claude no relógio funciona sem o iPhone?",
      answer:
        "Sim, quando o relógio está em Wi-Fi ou rede celular. Mesmo assim, cerca de a cada 14 dias ele precisa do iPhone por perto para entrar na conta de novo, segundo a página de ajuda.",
    },
    {
      question: "O Claude no Apple Watch fala português?",
      answer:
        "A página de ajuda não informa quais idiomas o relógio aceita. Ela diz que é possível mudar o idioma nas configurações da conversa, mas não lista as opções. Teste na sua conta antes de depender disso.",
    },
    {
      question: "Ele cria eventos na agenda ou lembretes?",
      answer:
        "Não. A Anthropic informa que o Claude não cria nem altera eventos de agenda ou lembretes a partir do relógio. Ele só lê a agenda se todos os calendários estiverem selecionados, e a localização não existe nos planos Team e Enterprise.",
    },
    {
      question: "Perdi o relógio. O que faço?",
      answer:
        "Em claude.ai, abra Settings > Account e use Log out of all devices. A página também recomenda marcar o aparelho como perdido no Buscar e manter senha e detecção de pulso ligadas no relógio.",
    },
  ],
};
