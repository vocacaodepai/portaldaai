import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "ataques-ia-mais-de-50-pagadoras-chinesas-caixin-erp-kingdee-yonyou",
  title: "Ataques com IA atingem mais de 50 pagadoras na China, diz Caixin",
  summary:
    "Hackers com ferramentas de IA invadiram sistemas ERP e desviaram milhões de yuans de empresas de pagamento chinesas. A última onda foi na noite de 24 de dezembro.",
  author: "Bruno Danello",
  sourceName: "Caixin, Security Affairs, Investing.com, Lusa",
  sourceUrl:
    "https://securityaffairs.com/206545/hacking/ai-powered-cyberattacks-hit-more-than-50-chinese-payment-firms.html",
  date: "2026-12-27",
  publishedAt: "2026-12-27T08:30:00-03:00",
  imageQuery: "Shanghai Lujiazui financial district",
  topic: "seguranca",
  content: `
    <p>Hackers que usaram ferramentas de inteligência artificial invadiram contas ligadas a mais de 50 empresas de pagamento da China e desviaram "vários milhões de yuans" de pelo menos uma delas. A informação é da revista econômica chinesa Caixin, publicada no sábado (26) com base em fontes do setor de pagamentos, e foi repercutida pela agência Lusa e por veículos como Security Affairs e Investing.com. A última onda de ataques aconteceu na noite de quinta-feira, 24 de dezembro.</p>

    <h2>O que se sabe</h2>
    <p>Segundo a Caixin, os atacantes exploraram vulnerabilidades em sistemas de planejamento empresarial (ERP) e de automação de escritório. Com acesso à rede, eles alteraram código e enviaram ordens de transferência fraudulentas direto aos bancos, pelas interfaces que conectam a empresa à instituição financeira. A maioria das empresas afetadas usava ERP da Kingdee International Software Group ou da Yonyou Network Technology.</p>

    <p>O Investing.com acrescenta que os ataques também alcançaram provedores terceirizados que intermediam a ligação entre empresas e bancos. Em um dos casos, a empresa que perdeu dinheiro usava uma interface bancária fornecida por um agente de uma instituição de pagamento sediada em Xangai. A Caixin descreve o episódio como uma "onda intensiva" e diz que são os primeiros casos na China continental ligados a uma série de ataques com IA contra o sistema financeiro mundial, em curso desde o fim de setembro.</p>

    <p>O Security Affairs, que reúne outras fontes, informa ainda que a Kingdee recomendou aos clientes dupla aprovação em transferências, lista de beneficiários autorizados e limites de valor, e sugeriu avaliar a suspensão dos serviços de pagamento com conexão direta ao banco enquanto as proteções não estiverem em vigor.</p>

    <h2>O contexto global</h2>
    <p>Segundo o Security Affairs, que cita relatório da empresa de segurança Group-IB, houve intrusões assistidas por IA contra 54 instituições financeiras no mundo entre agosto e o início de dezembro, contra apenas uma no primeiro semestre. Os registros recuperados mostrariam um agente de IA gerando mais de 2.000 modelos de ataque. A mesma fonte diz que grandes bancos americanos contaram ao Wall Street Journal, em 18 de dezembro, que acreditam que a China e outros Estados estão por trás de parte relevante dos ataques que sofrem. Esses números e atribuições vêm de segunda mão e não foram confirmados de forma independente pelo Portal da AI.</p>

    <p>O mesmo texto lembra que, na Coreia do Sul, investigadores ligaram invasões em sete instituições financeiras à ARTEX, uma ferramenta de teste de invasão com IA publicada no GitHub. Nós já acompanhamos esse caso na <a href="/noticias/coreia-corretoras-bithumb-novos-ataques-artex-daishin">nova onda de ataques a corretoras e à Bithumb</a>, nos <a href="/noticias/hackers-chineses-artex-ia-connectwise-2250-tenants-microsoft">ataques a 2.250 ambientes Microsoft 365</a> e na <a href="/noticias/workos-invadida-artex-ia-app-de-vendas-clientes-openai-anthropic">invasão da WorkOS</a>. Nenhuma das reportagens sobre as pagadoras chinesas afirma que a ARTEX foi usada nesses ataques.</p>

    <p>Ainda de acordo com o Security Affairs, a Group-IB identificou em 6 de dezembro 12.491 servidores expostos à internet com nove frameworks ofensivos de IA, alta de 86% em relação a novembro. A própria página ressalva que nem todas essas ferramentas são usadas com fins maliciosos, já que parte delas serve a equipes de segurança em testes autorizados.</p>

    <h2>Como esse tipo de ataque funciona na prática</h2>
    <p>Muitas empresas ligam o sistema de gestão diretamente ao banco para pagar fornecedores e folha sem digitar nada no internet banking. É prático, e é justamente isso que torna o ERP um alvo valioso: quem controla o sistema pode, em teoria, produzir uma ordem de pagamento que o banco trata como legítima, porque ela chega pelo canal de confiança da empresa. Foi esse caminho que a Caixin descreveu, com o código do sistema alterado para emitir as transferências.</p>

    <p>O papel da IA, nos relatos, é reduzir o trabalho manual de quem ataca. Segundo a Lusa, agências e empresas de segurança alertam que a automação e os modelos de IA reduzem muito o tempo que criminosos levam para achar e explorar falhas, e o caso dos 2.000 modelos de ataque gerados por um agente, citado acima, aponta na mesma direção. Isso não significa que a IA tenha "inventado" um golpe novo, e sim que o mesmo golpe passa a ser repetido contra dezenas de alvos ao mesmo tempo, com menos gente por trás. É a mesma leitura do relatório do centro de segurança britânico que <a href="/noticias/ncsc-reino-unido-ransomware-ia-infraestrutura-2028-relatorio">noticiamos no mês passado</a>: a IA funciona como multiplicador de força para criminosos que já sabiam o que fazer.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>As empresas atingidas não foram identificadas, e o prejuízo total não foi divulgado. Também não se sabe quais falhas específicas foram exploradas, quais modelos ou agentes de IA os atacantes usaram nem quem está por trás da ofensiva. Os textos de Lusa, Security Affairs e Investing.com não trazem resposta direta da Kingdee nem da Yonyou, e os fornecedores não são apontados como invadidos: o que se descreve é o uso de falhas nos sistemas instalados nos clientes. O Investing.com atribui os ataques a "hackers chineses", mas essa origem não aparece nos outros relatos. Não consegui abrir o texto original da Caixin, por isso os detalhes acima dependem da repercussão feita por esses veículos.</p>

    <h2>Por que isso importa para você</h2>
    <p>O caso é chinês, mas o roteiro do ataque serve para qualquer empresa que mande pagamentos pela internet, inclusive no Brasil: entrar por um sistema de gestão desatualizado, mexer no que dispara a ordem de pagamento e fazer o dinheiro sair antes de alguém perceber. A IA entra para acelerar a busca por falhas e a montagem do ataque. Como mostramos na <a href="/noticias/cloudflare-chamados-resposta-ataque-sobem-3000-por-cento-agentes-ia">alta de chamados de resposta a ataques com agentes de IA</a>, o tempo entre a falha aparecer e ser explorada está encolhendo.</p>

    <p>As medidas citadas pela Kingdee são um bom ponto de partida para quem tem empresa: exigir duas aprovações em transferências, manter uma lista fechada de beneficiários, definir limites por operação, atualizar o ERP e limitar quem acessa o sistema que se conecta ao banco. No acesso às contas, vale também trocar senhas por <a href="/artigos/chave-de-acesso-passkey-como-ativar-e-proteger-sua-conta-de-golpes">chaves de acesso (passkeys)</a>.</p>
  `,
};
