import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "openai-anthropic-falhas-criptografia-internet-migracao-2027",
  title: "OpenAI e Anthropic acham falhas na criptografia que protege a internet",
  author: "Bruno Danello",
  summary:
    "As duas empresas dizem ter achado fragilidades matemáticas em parte da criptografia da web e adiantaram a migração para 2027. Elas afirmam que não há ameaça imediata.",
  sourceName: "Euronews, Arabian Post, Metacurity",
  sourceUrl: "https://pt.euronews.com/2026/12/07/estados-unidos-reforca-controlo-governamental-sobre-riscos-de-ia-na-encriptacao",
  date: "2026-12-07",
  publishedAt: "2026-12-07T16:35:00-03:00",
  topic: "seguranca",
  imageQuery: "National Security Agency headquarters Fort Meade",
  content: `
    <p>A OpenAI e a Anthropic, que costumam disputar cada cliente, divulgaram juntas um comunicado raro no sábado (5 de dezembro). Segundo a cobertura da Euronews, cada empresa achou, por conta própria, fragilidades em parte da criptografia que protege a internet. Os pesquisadores chegaram a elas ao testar modelos de IA que ainda não foram lançados. As duas dizem que não existe ameaça imediata para o público e que os novos padrões de criptografia resistentes a computadores quânticos não são afetados.</p>

    <p>No domingo, Sam Altman e Dario Amodei falaram em público sobre o papel do governo dos Estados Unidos no tema.</p>

    <h2>O que se sabe</h2>
    <ul>
      <li>As duas empresas dizem que as fragilidades estão na própria matemática por trás desses sistemas, e não em erro de programa ou de implementação, segundo o relato da Arabian Post.</li>
      <li>Elas avisaram o governo americano e trabalham com autoridades para decidir o que divulgar e quando.</li>
      <li>OpenAI e Anthropic não revelaram quais algoritmos são afetados, o método usado nem as datas exatas das descobertas. O acesso aos resultados é restrito.</li>
      <li>Cada empresa antecipou a migração dos próprios sistemas para a criptografia pós-quântica. O prazo, que era de vários anos, passou para o primeiro semestre de 2027, e os sistemas críticos terminam antes.</li>
      <li>As empresas dizem estar reforçando as proteções dos modelos mais capazes, para que eles não ajudem a montar ataques contra criptografia amplamente usada.</li>
    </ul>

    <figure>
      <img src="https://upload.wikimedia.org/wikipedia/commons/8/84/National_Security_Agency_headquarters%2C_Fort_Meade%2C_Maryland.jpg" alt="Sede da Agência de Segurança Nacional dos Estados Unidos em Fort Meade, Maryland" loading="lazy" />
      <figcaption>Foto: National Security Agency / Wikimedia Commons (domínio público)</figcaption>
    </figure>

    <h2>O que veio antes do comunicado</h2>
    <p>Na quarta-feira (2 de dezembro), as autoridades americanas de cibersegurança pediram que a adoção de padrões criptográficos mais modernos fosse acelerada, e a NSA pediu o mesmo aos operadores de sistemas de segurança nacional. No dia seguinte, uma declaração conjunta reuniu Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI e Oracle em apoio à migração. A Arabian Post também inclui a Meta nessa lista, e a Briefs não, por isso trato a presença dela como não confirmada.</p>
    <p>O Google, por sua vez, informou que o Chrome deixará de confiar em chaves de autoridades certificadoras ECDSA P-256 a partir de 15 de março de 2027. A Arabian Post diz que o Google não ligou a decisão às descobertas das duas empresas. Já a Electronic Frontier Foundation avisou que o Certbot vai trocar a curva padrão de P-256 para P-384.</p>

    <h2>O que Altman e Amodei disseram</h2>
    <p>No podcast The a16z Show, publicado no domingo, Sam Altman afirmou que o governo americano quer supervisionar o trabalho das grandes empresas de IA em criptografia. Segundo ele, isso exige "um novo nível de proximidade" entre governo e empresas, e a ordem de lançamento, a forma de verificar os algoritmos e quem vê o quê, e quando, são decisões que o governo assumiu com razão. Altman disse não conhecer nenhuma crise imediata e prevê uma mudança difícil. Ele também espera que modelos bons em matemática encontrem falhas sérias nos sistemas atuais.</p>
    <p>Dario Amodei respondeu numa publicação na rede X que a Anthropic não deve pausar o desenvolvimento por conta própria, e que o mesmo vale para a indústria de IA americana. Ele defende que o mundo tente uma pausa global e verificável, caso a China participe, mas avalia a chance disso como muito baixa. Para ele, uma desaceleração global, com controle de exportação de chips e melhor segurança nos laboratórios, é mais realista.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>Algumas peças circulam sem confirmação oficial, e vale tratá-las com cautela.</p>
    <ul>
      <li>A Euronews cita notícias de que responsáveis dos serviços de inteligência americanos teriam pedido a suspensão de trabalhos de criptografia com IA. A reportagem não identifica a fonte, e a Metacurity atribui detalhes parecidos a outros veículos.</li>
      <li>Houve boatos de que a Anthropic teria quebrado o RSA, um dos sistemas mais usados do mundo. A Metacurity trata isso como rumor. O que a Anthropic publicou, segundo o relato, é uma pesquisa separada sobre um ataque teórico a criptografia pós-quântica baseada em reticulados.</li>
      <li>O Centro Nacional de Cibersegurança do Reino Unido disse que essa pesquisa não enfraquece os padrões ML-KEM e ML-DSA. Para o CTO do órgão, o ataque exigiria recursos muito acima dos de qualquer computador realista no futuro.</li>
      <li>Segue sem resposta quais sistemas são afetados e quão prático seria um ataque.</li>
    </ul>

    <h2>Por que isso importa para você</h2>
    <p>A criptografia é o que mantém seguros o aplicativo do banco, o Pix, as compras online e as mensagens no celular. Se um modelo de IA acha fragilidade matemática nela, o risco deixa de ser só de especialistas. A boa notícia é que as próprias empresas dizem que nada está sendo explorado e que o caminho de correção já existe.</p>
    <p>Para quem usa a internet no dia a dia, não há o que instalar nem o que mudar hoje. O reflexo prático virá aos poucos, com atualizações de navegadores e de sites, como as que o Google e o Certbot já anunciaram. Quem administra site, loja ou sistema de empresa deve acompanhar os avisos do fornecedor e manter tudo atualizado. E vale reforçar a proteção das contas, por exemplo com <a href="/artigos/chave-de-acesso-passkey-como-ativar-e-proteger-sua-conta-de-golpes">chave de acesso (passkey)</a>, que reduz o estrago mesmo quando algo falha em outra camada.</p>
    <p>O caso também mostra uma tensão nova. Quem encontra a falha primeiro agora pode ser um modelo de IA, e governos querem decidir o ritmo da divulgação. Especialistas ouvidos pela Metacurity criticaram a ideia de limitar essa pesquisa: um deles lembrou que não existe como manter monopólio sobre a matemática, e outra pesquisadora alertou que restringir o estudo não impediria adversários de chegar aos mesmos resultados.</p>

    <h2>Para acompanhar</h2>
    <p>O Portal da AI já vinha cobrindo o tema. Em outubro, mostramos como a <a href="/noticias/claude-rastreia-sementes-curvas-nist-ecdsa">Anthropic diz que o Claude rastreou a origem das sementes das curvas do NIST</a>, e também o caso do <a href="/noticias/engenheiro-cognition-fatora-rsa-260-com-devin">engenheiro que fatorou um número RSA-260 com a ajuda do Devin</a>. Sobre o lado do governo, veja a notícia sobre <a href="/noticias/trump-nomeia-jay-clayton-czar-ia">Jay Clayton como czar de IA da Casa Branca</a>, as <a href="/noticias/php-falhas-criticas-nsa-openai-wiz-ia-corrige">falhas críticas no PHP achadas com ajuda de IA e divulgadas pela NSA</a> e a série de <a href="/noticias/agentes-openai-15-incidentes-seguranca-investigacao">incidentes de segurança com agentes da OpenAI</a>. Se houver fato novo, esta mesma página será atualizada.</p>

    <div class="callout-box callout-tip">
      <span class="callout-label">Fonte original</span>
      <p>Texto com análise própria do Portal da AI, a partir da reportagem da Euronews (7 de dezembro de 2026) e dos relatos da Arabian Post, da Metacurity e da Briefs, que citam o comunicado conjunto da OpenAI e da Anthropic. Os pontos sem confirmação oficial estão marcados no texto.</p>
    </div>
  `,
};
