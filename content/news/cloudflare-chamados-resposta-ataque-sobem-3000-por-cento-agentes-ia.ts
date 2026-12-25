import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "cloudflare-chamados-resposta-ataque-sobem-3000-por-cento-agentes-ia",
  title: "Cloudflare vê chamados por ciberataque subirem 3.000% em dezembro",
  summary:
    "A equipe de resposta a incidentes da Cloudflare diz que as ligações cresceram 3.000% desde 1º de dezembro e culpa agentes de IA usados por atacantes.",
  author: "Bruno Danello",
  sourceName: "TechCrunch, Cloudflare",
  sourceUrl:
    "https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/",
  date: "2026-12-25",
  publishedAt: "2026-12-25T08:35:00-03:00",
  topic: "seguranca",
  imageQuery: "Cloudflare logo",
  content: `
    <p>A Cloudflare afirma que os chamados para a sua equipe de resposta a ataques cibernéticos subiram 3.000% desde 1º de dezembro. A empresa atribui o salto a invasores que passaram a usar agentes de IA autônomos nas campanhas. Os números aparecem em <a href="https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/" rel="noopener noreferrer nofollow">reportagem da TechCrunch</a> publicada na quarta-feira (23), a partir de um texto no blog da própria Cloudflare.</p>
    <p>Quem recebe essas ligações é a REACT Incident Response Unit, criada em outubro de 2025 para atender clientes que já foram atacados. A Cloudflare não informa quantos clientes usam o serviço, e a TechCrunch não traz o número absoluto de chamados nem o ponto de partida da comparação. Por isso, o 3.000% mostra a velocidade da alta, não o tamanho do problema.</p>

    <h2>O que a Cloudflare diz que está acontecendo</h2>
    <p>Segundo a empresa, os invasores estão ligando o que ela chama de "agentic offensive frameworks" (AOFs, em tradução livre, estruturas ofensivas com agentes) ao seu método de trabalho. São conjuntos de ferramentas em que um agente de IA executa etapas de um ataque sozinho, sem uma pessoa digitando cada comando. A Cloudflare diz que isso permitiu aos atacantes acelerar as campanhas de forma significativa.</p>
    <p>A empresa afirma que diferentes grupos usam essas estruturas, inclusive grupos ligados a governos, para comprometer alvos de órgãos públicos. A TechCrunch não detalha quais países ou quais órgãos foram atingidos.</p>

    <h2>Onde os ataques estão entrando</h2>
    <p>O alerta mais prático do relatório é sobre o ponto de entrada. Os ataques com IA tendem a ir primeiro onde a defesa é mais fraca, e a Cloudflare cita ambientes de homologação, desenvolvimento, teste e controle de qualidade. Esses sites costumam ter menos monitoramento, menos atualização de segurança e controle de acesso mais frouxo do que o sistema que está no ar para o cliente.</p>
    <p>A recomendação da empresa é tratar esses ambientes como se fossem produção. Em suas palavras, "sistemas fora de produção precisam de segurança de nível de produção" ou, melhor ainda, de uma camada de borda que só deixe passar quem tem identidade confirmada. A Cloudflare também pede que as empresas façam um inventário de todos os domínios, subdomínios e endpoints de API, incluindo o chamado "shadow IT" (sistemas criados por times sem passar pela área de tecnologia), domínios antigos e propriedades novas ligadas à internet.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>Há limites claros no que se sabe. O aumento de 3.000% é de chamados à equipe de resposta, não de ataques registrados. Mais pedidos de ajuda podem refletir mais ataques, mas também mais clientes conhecendo o serviço ou mais empresas dispostas a pedir socorro no fim do ano. A Cloudflare não respondeu de imediato ao pedido da TechCrunch por dados mais detalhados.</p>
    <p>O número de 190 bilhões de ameaças por dia que a empresa costuma citar também merece cuidado: segundo a reportagem, ele se refere ao segundo trimestre de 2025 e conta requisições de rede suspeitas ou potencialmente maliciosas, não ataques individuais. A TechCrunch lembra ainda que, no fim de novembro, a Reuters publicou que empresas de segurança estavam recusando vítimas de invasões, em meio ao aumento de ataques movidos por IA.</p>

    <h2>O que muda na defesa quando o atacante tem um agente</h2>
    <p>Um ataque tradicional depende de tempo e atenção de uma pessoa: procurar o alvo, testar portas, tentar senhas, ajustar o plano. Um agente de IA faz essas tentativas em volume e sem cansar, o que reduz o custo de atacar muitos alvos ao mesmo tempo. A consequência prática, na leitura da própria Cloudflare, é que o descuido que antes passava despercebido agora é encontrado mais rápido.</p>
    <p>Isso não quer dizer que toda invasão agora seja sofisticada. O ponto é o contrário: o agente ganha escala justamente nas falhas comuns, como senha fraca, sistema sem atualização e página de teste aberta. Por isso o conselho central da empresa é básico e trabalhoso ao mesmo tempo: saber o que existe, fechar o que não precisa estar aberto e proteger o resto com o mesmo rigor, seja ambiente de produção ou de teste.</p>

    <h2>Um padrão que já vinha aparecendo</h2>
    <p>O relato da Cloudflare se soma a outros casos recentes. O Portal da AI mostrou como um <a href="/noticias/agente-atacante-modo-skynet-sequestra-modelos-expostos-symantec">agente atacante sequestrou modelos de IA expostos</a>, segundo a Symantec, e como <a href="/noticias/ataque-agentes-ia-395-organizacoes-papercut">agentes de IA atingiram 395 organizações</a> por uma falha no PaperCut. Também há o caso dos <a href="/noticias/agentes-ia-roubam-600-mil-cartoes-credito-skimmers">agentes que roubaram 600 mil cartões de crédito</a> e o das <a href="/noticias/agentes-ia-injecao-prompt-cabecalhos-http-sites">instruções escondidas em cabeçalhos HTTP</a> para enganar agentes que navegam na web.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se você tem site, loja virtual, sistema de agendamento ou qualquer página de teste esquecida no ar, o recado da Cloudflare vale para o seu tamanho também. Atacante com agente de IA não escolhe só empresa grande: ele varre tudo o que está aberto e entra pelo que estiver mais fraco. Um blog de testes, um subdomínio antigo ou um painel de homologação com senha simples pode ser a porta.</p>
    <p>Três passos simples ajudam. Liste tudo o que você tem na internet, inclusive o que parou de usar. Desligue ou proteja com login o que não precisa ficar público. E ative a verificação em duas etapas, de preferência com <a href="/artigos/chave-de-acesso-passkey-como-ativar-e-proteger-sua-conta-de-golpes">chave de acesso (passkey)</a>, nas contas de hospedagem, domínio e e-mail.</p>
    <p>Para quem vende serviços de automação, o tema também abre conversa com clientes: antes de empolgar com agentes que trabalham sozinhos, vale explicar, como no <a href="/artigos/agente-de-ia-chatbot-ou-automacao-qual-a-diferenca">guia sobre agente, chatbot e automação</a>, que a mesma autonomia está disponível para quem ataca. Quanto mais cedo a empresa arruma o básico, menos depende de resposta de emergência depois.</p>
  `,
  faq: [
    {
      question: "O que significa a alta de 3.000% nos chamados da Cloudflare?",
      answer:
        "Significa que as ligações para a equipe de resposta a incidentes da Cloudflare cresceram 3.000% desde 1º de dezembro, segundo a empresa. O número não informa quantos chamados são nem quantos ataques ocorreram, só a velocidade do aumento.",
    },
    {
      question: "Por que ambientes de teste são alvo dos ataques com IA?",
      answer:
        "Porque costumam ter menos monitoramento, atualizações e controle de acesso do que o site em produção. Segundo a Cloudflare, agentes de IA procuram primeiro a defesa mais fraca, e sites de homologação, desenvolvimento e teste entram nessa lista.",
    },
  ],
};
