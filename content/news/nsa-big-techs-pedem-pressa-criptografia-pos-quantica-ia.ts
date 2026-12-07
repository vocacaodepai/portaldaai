import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "nsa-big-techs-pedem-pressa-criptografia-pos-quantica-ia",
  title: "NSA e big techs pedem pressa na criptografia pós-quântica",
  summary:
    "Governo dos EUA e gigantes como OpenAI, Google e Anthropic pedem migração rápida para a criptografia pós-quântica. Veja o que muda para você agora.",
  author: "Bruno Danello",
  sourceName: "CISA, Anthropic, CIRG, Cloudflare, NBC News, LBC, Euronews, Metacurity",
  sourceUrl: "https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities",
  date: "2026-12-04",
  publishedAt: "2026-12-04T08:23:00-03:00",
  updatedAt: "2026-12-07T16:45:00-03:00",
  topic: "seguranca",
  imageQuery: "National Security Agency headquarters Fort Meade",
  content: `
    <h2>Atualização (16:45)</h2>

    <p>O caso ganhou um novo capítulo neste domingo (6) e nesta segunda (7): os dois chefes das empresas falaram em público sobre o papel do governo americano. Segundo a <a href="https://pt.euronews.com/2026/12/07/estados-unidos-reforca-controlo-governamental-sobre-riscos-de-ia-na-encriptacao" target="_blank" rel="noopener noreferrer nofollow">Euronews</a>, Sam Altman, da OpenAI, disse no podcast The a16z Show que o governo dos Estados Unidos quer supervisionar o trabalho das grandes empresas de IA em criptografia. Para ele, isso pede "um novo nível de proximidade" entre governo e empresas. Altman também afirmou não conhecer nenhuma crise imediata e prevê uma mudança difícil. Ele espera que modelos bons em matemática encontrem falhas sérias nos sistemas atuais.</p>

    <p>Dario Amodei, da Anthropic, escreveu na rede X que a empresa não deve pausar o desenvolvimento por conta própria, e que a indústria americana de IA também não. Segundo a mesma reportagem, ele defende tentar uma pausa global e verificável, se a China participar, mas vê a chance como muito baixa. Para ele, uma desaceleração global, com controle de exportação de chips e mais segurança nos laboratórios, é um caminho mais realista.</p>

    <p>Outros fatos do fim de semana, com a fonte de cada um:</p>

    <ul>
      <li>As duas empresas dizem, segundo a <a href="https://thearabianpost.com/openai-and-anthropic-disclose-internet-cryptography-vulnerabilities/" target="_blank" rel="noopener noreferrer nofollow">Arabian Post</a>, que as fragilidades estão na própria matemática, e não em erro de programa. Elas não revelaram quais algoritmos são afetados nem o método usado, e o acesso aos resultados é restrito.</li>
      <li>O Google informou, na quinta-feira (3), que o Chrome deixará de confiar em chaves de autoridades certificadoras ECDSA P-256 a partir de 15 de março de 2027. A Arabian Post diz que o Google não ligou a decisão às descobertas das empresas. A Electronic Frontier Foundation avisou que o Certbot trocará a curva padrão de P-256 para P-384.</li>
      <li>O Centro Nacional de Cibersegurança do Reino Unido afirmou que a pesquisa da Anthropic sobre reticulados não enfraquece os padrões ML-KEM e ML-DSA. O diretor de tecnologia do órgão, Ollie Whitehouse, disse que o ataque teórico exigiria recursos muito acima do que qualquer computador realista teria.</li>
    </ul>

    <p>O que continua sem confirmação: a Euronews cita notícias de que responsáveis dos serviços de inteligência americanos teriam pedido a suspensão de trabalhos de criptografia com IA, sem identificar a fonte. A <a href="https://www.metacurity.com/a-short-guide-to-what-happened-in-ai-and-cryptography-over-the-weekend/" target="_blank" rel="noopener noreferrer nofollow">Metacurity</a> trata como rumor a ideia de que a Anthropic teria quebrado o RSA e diz que segue sem resposta quais sistemas são afetados e quão prático seria um ataque.</p>

    <h2>Atualização (08:25, domingo)</h2>

    <p>OpenAI e Anthropic divulgaram um comunicado conjunto dizendo que vão acelerar a migração dos próprios sistemas para criptografia resistente a computadores quânticos. A meta, que antes falava em "vários anos", passa a ser o primeiro semestre de 2027, com os sistemas mais críticos terminando antes. A informação é da <a href="https://www.aljazeera.com/news/2026/12/6/openai-anthropic-say-speeding-up-efforts-to-upgrade-encryption-systems" target="_blank" rel="noopener noreferrer nofollow">Al Jazeera, com material da AP e da Reuters</a>, publicada neste domingo (6). A matéria diz que o comunicado saiu no sábado.</p>

    <p>Segundo a reportagem, as empresas afirmam ter achado fraquezas na criptografia atual "nos últimos meses", ao testar modelos de IA, e dizem ter reportado o caso ao governo americano. Elas repetem que as falhas não são ameaça imediata ao público. Entre as medidas citadas estão acelerar salvaguardas nos modelos comerciais e internos, restringir o acesso a pesquisa criptográfica, reforçar a segurança dos modelos mais avançados e não divulgar os métodos usados para achar as fraquezas.</p>

    <p>O que continua em aberto: o texto não detalha quais fraquezas são essas, quais sistemas afetam nem quais modelos foram usados, e não há verificação independente. A reportagem também não traz o comunicado original, então os termos exatos valem ser conferidos nos canais das empresas. O restante da matéria abaixo é o texto original de 4 de dezembro.</p>

    <p>O governo dos Estados Unidos e algumas das maiores empresas de tecnologia do mundo passaram a pedir a mesma coisa nesta semana: pressa para trocar a criptografia que protege a internet. O motivo declarado são avanços recentes da inteligência artificial que afetam a segurança de parte dos métodos usados hoje.</p>

    <p>Não é aviso de que sua conta foi quebrada. A avaliação oficial é de que não existe ameaça imediata e generalizada. Mesmo assim, o tom subiu o bastante para uma empresa que opera uma fatia importante da web antecipar em dois anos o próprio cronograma.</p>

    <h2>O que se sabe</h2>

    <p>Na quarta-feira, 2 de dezembro, três órgãos americanos (o Escritório do Diretor Nacional de Cibersegurança, a NSA e a CISA, agência de defesa cibernética) publicaram um <a href="https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities" target="_blank" rel="noopener noreferrer nofollow">comunicado conjunto sobre avanços em criptografia</a>. O texto diz que empresas americanas de IA relataram descobertas que afetam a segurança de parte da criptografia em uso. Também afirma que, na avaliação atual, feita em consulta com essas empresas, os avanços não representam ameaça imediata e generalizada, e que indústria e governo precisam atualizar a infraestrutura digital com rapidez.</p>

    <p>No mesmo dia saiu uma <a href="https://www.anthropic.com/news/joint-statement-post-quantum-cryptography" target="_blank" rel="noopener noreferrer nofollow">nota assinada pelas empresas</a>. Na versão publicada pela Anthropic, os signatários são Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI e Oracle. Elas apoiam a orientação do governo para que organizações adotem os padrões de criptografia pós-quântica do NIST, o instituto americano de padrões, e acelerem a migração o quanto antes. A nota é curta e não fixa prazo.</p>

    <p>Criptografia pós-quântica é o nome dado a métodos pensados para resistir também a ataques feitos por futuros computadores quânticos. Em agosto de 2024, o NIST <a href="https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards" target="_blank" rel="noopener noreferrer nofollow">finalizou os três primeiros padrões</a>: o ML-KEM, para proteger a troca de dados, e o ML-DSA e o SLH-DSA, para assinaturas digitais. Para entender o pano de fundo, vale ler o que já explicamos sobre <a href="/artigos/computacao-quantica-e-ia-o-que-ja-existe-e-o-que-muda-para-voce">computação quântica e IA</a>.</p>

    <h2>O que a Anthropic tinha mostrado dias antes</h2>

    <p>Na segunda-feira, 30 de novembro, a Anthropic divulgou resultados matemáticos sobre criptografia baseada em reticulados, a família que sustenta vários dos padrões novos. No mesmo dia, o Cryptography Incident Review Group, um grupo de revisão formado por criptógrafos, publicou uma <a href="https://cirg.org/statements/1/" target="_blank" rel="noopener noreferrer nofollow">avaliação inicial do achado</a>. Segundo o grupo, a empresa havia compartilhado o material com alguns de seus integrantes em 16 de novembro.</p>

    <p>A afirmação principal é um algoritmo quântico para atacar certos problemas desse tipo de reticulado. O CIRG avalia que, contra os padrões atuais do NIST (ML-KEM e ML-DSA), o ataque exige muito mais computação do que métodos já conhecidos, que por sua vez estão muito além do alcance prático. E ainda depende de um computador quântico em grande escala.</p>

    <p>O grupo não trata o assunto como encerrado. Ele considera razoável esperar que o ataque seja melhorado e diz que a pergunta importante é se isso um dia reduzirá o custo de quebrar os padrões. A recomendação é continuar a migração, escolher o nível de segurança mais alto que cada aplicação suportar, combinar esquemas com bases matemáticas diferentes e construir sistemas em que um algoritmo possa ser substituído rápido.</p>

    <figure>
      <img src="https://upload.wikimedia.org/wikipedia/commons/c/c4/NIST_North_Building_-_panoramio.jpg" alt="Prédio do NIST nos Estados Unidos" />
      <figcaption>Foto: dokaspar / Wikimedia Commons (CC BY-SA 3.0)</figcaption>
    </figure>

    <h2>Quem já mudou o cronograma</h2>

    <p>A reação mais concreta veio da Cloudflare. Em <a href="https://blog.cloudflare.com/project-quantum-leap/" target="_blank" rel="noopener noreferrer nofollow">publicação de 3 de dezembro</a>, a empresa antecipou de 2029 para 2027 a meta de levar a proteção pós-quântica a todos os produtos e à infraestrutura interna. Ela cita a pesquisa acelerada por IA e o comunicado do governo, e afirma que 73% das conexões feitas por navegadores à sua rede já usam criptografia pós-quântica.</p>

    <p>O Google já havia anunciado, em março, a <a href="https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/" target="_blank" rel="noopener noreferrer nofollow">meta de concluir a própria migração até 2029</a>. No Reino Unido, o chefe do centro nacional de cibersegurança, Richard Horne, disse à <a href="https://www.lbc.co.uk/article/tech-giants-openai-anthropic-warning-encryption-5HjdnxC_2/" target="_blank" rel="noopener noreferrer nofollow">rádio LBC</a> que as organizações deveriam ter um plano de atualização até o fim do ano que vem, e que sistemas críticos precisam concluir as ações prioritárias até 1º de janeiro de 2031.</p>

    <h2>O que ainda não está confirmado</h2>

    <p>O comunicado do governo não detalha quais foram as descobertas nem quais sistemas estariam em risco. Ele fala em descobertas, no plural, e não diz se o trabalho sobre reticulados divulgado pela Anthropic é o centro do alerta.</p>

    <p>A <a href="https://www.nbcnews.com/tech/tech-news/tech-giants-statement-upgrade-encryption-ai-advances-anthropic-nsa-rcna612556" target="_blank" rel="noopener noreferrer nofollow">NBC News</a> relata, com base em uma única fonte anônima, que achados ainda não publicados de um laboratório de IA encurtariam bastante o prazo até que invasores consigam quebrar a curve25519 e a P-256, curvas muito usadas em conexões seguras. A reportagem não atribui esse trabalho a uma empresa específica, e nenhum dos comunicados que lemos confirma a informação.</p>

    <p>Também não há data conhecida para um ataque prático, nem registro nas fontes consultadas de que alguém tenha usado essas descobertas contra usuários. Para o ex-dirigente da NSA Rob Joyce, citado pela NBC, trata-se de um chamado estratégico à ação, e não de uma emergência tática.</p>

    <div class="callout-box callout-tip">
      <span class="callout-label">Fonte original</span>
      <p>O alerta oficial vem do comunicado conjunto publicado pela CISA e da nota das empresas publicada pela Anthropic, ambos de 2 de dezembro. A análise técnica é do CIRG, o cronograma é da Cloudflare e as reações são relato da NBC News e da LBC.</p>
    </div>

    <h2>Por que isso importa para você</h2>

    <p>Para o usuário comum, a troca pesada acontece nos bastidores, feita por bancos, navegadores, aplicativos e provedores. O que está na sua mão é simples: manter celular, computador e navegador atualizados e não adiar atualização de segurança. Desconfie de mensagem que use essa notícia para pedir senha, código ou pagamento por uma suposta proteção quântica.</p>

    <p>Vale também cuidar do acesso às suas contas, um risco que existe agora, com ou sem computador quântico. Veja como <a href="/artigos/chave-de-acesso-passkey-como-ativar-e-proteger-sua-conta-de-golpes">ativar chaves de acesso contra golpes</a> e como escolher um <a href="/artigos/gerenciador-de-senhas-como-escolher-comecar-e-usar-com-seguranca">gerenciador de senhas</a>. Nenhum dos dois resolve a questão quântica, mas reduzem o risco que você corre hoje.</p>

    <p>Quem tem negócio ou cuida de sistemas deveria começar por um inventário: onde há criptografia no site, no sistema de vendas, na VPN, nos certificados e nos equipamentos antigos. Depois, perguntar a cada fornecedor quando o produto dele passará a usar os novos padrões e colocar essa resposta em contrato e em planejamento de 2027. Equipamento que não recebe atualização de firmware merece atenção primeiro.</p>

    <p>O pano de fundo é a velocidade da IA em matemática e segurança. Já mostramos como o <a href="/noticias/claude-rastreia-sementes-curvas-nist-ecdsa">Claude rastreou a origem de sementes das curvas do NIST</a> e como um <a href="/noticias/engenheiro-cognition-fatora-rsa-260-com-devin">engenheiro fatorou o RSA-260 com ajuda do Devin</a>. Nenhum desses casos quebrou a proteção do seu dia a dia, mas ajudam a explicar por que planos desenhados com folga de muitos anos estão sendo revistos.</p>
  `,
};
