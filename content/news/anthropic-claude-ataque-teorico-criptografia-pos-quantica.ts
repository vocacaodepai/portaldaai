import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "anthropic-claude-ataque-teorico-criptografia-pos-quantica",
  title: "Claude acha ataque teórico à criptografia pós-quântica do NIST",
  summary:
    "A Anthropic diz que um Claude interno achou um ataque quântico teórico à base dos padrões ML-KEM e ML-DSA. Criptógrafos não veem risco imediato.",
  author: "Bruno Danello",
  sourceName: "Cryptography Incident Review Group, Anthropic, The Next Web, Reuters",
  sourceUrl: "https://cirg.org/statements/1/",
  date: "2026-12-01",
  publishedAt: "2026-12-01T08:25:00-03:00",
  topic: "seguranca",
  imageQuery: "IBM Quantum System One",
  content: `
    <p>A Anthropic, dona do Claude, publicou na noite de segunda-feira, 30 de novembro, quatro artigos teóricos sobre a matemática que sustenta parte da nova criptografia contra computadores quânticos. O principal descreve um ataque que, no papel, resolve certos problemas dessa matemática mais rápido do que os métodos conhecidos. A empresa diz que os resultados foram descobertos por um modelo Claude interno, de pesquisa, que não está à venda.</p>

    <p>O susto cabe no título, mas o efeito prático hoje é nenhum. O método exige um computador quântico de grande escala e uma quantidade de cálculos muito acima da que os ataques já conhecidos pedem, e esses também estão fora de alcance. A Anthropic afirmou em publicação no X que os resultados não têm consequências práticas no mundo real para os sistemas de segurança atuais.</p>

    <h2>O que se sabe</h2>

    <p>O alvo são os chamados reticulados estruturados, grades matemáticas de muitas dimensões em que é fácil esconder uma informação e, até onde se sabia, muito difícil recuperá-la. Eles são a base do ML-KEM, usado para combinar chaves de criptografia, e do ML-DSA, usado em assinaturas digitais. O NIST, instituto de padrões dos Estados Unidos, publicou os dois em agosto de 2024 como FIPS 203 e FIPS 204.</p>

    <p>Quem avaliou o trabalho antes da divulgação foi o Cryptography Incident Review Group (CIRG), um grupo de criptógrafos formado nos últimos dias. Segundo a nota inicial do grupo, o achado central é um algoritmo quântico, de tempo quase polinomial, contra certos problemas de reticulados modulares, incluindo algumas versões dos problemas conhecidos como Ring-LWE e Module-LWE. Integrantes do CIRG receberam os resultados em 16 de novembro.</p>

    <p>Os artigos vieram acompanhados de provas escritas em Lean 4, uma linguagem em que o computador confere cada passo de uma demonstração. A <a href="https://github.com/anthropics/formal-math/tree/main/lattices" rel="noopener noreferrer" target="_blank">documentação publicada pela Anthropic</a> informa que essa formalização também foi escrita por modelos de IA. O mesmo texto avisa que os resultados são assintóticos (valem à medida que o problema cresce) e que os algoritmos não são práticos para os tamanhos usados no ML-KEM e no ML-DSA.</p>

    <figure><img src="https://upload.wikimedia.org/wikipedia/commons/4/4c/Padlock_with_lattice_background.png" alt="Ilustração de um cadeado dourado sobre um fundo de grade, referência à criptografia baseada em reticulados"><figcaption>Imagem: M. B., Jr. / Wikimedia Commons (CC BY-SA 4.0)</figcaption></figure>

    <h2>Por que o ataque é chamado de galáctico</h2>

    <p>Em matemática da computação, um algoritmo galáctico é aquele que vence os concorrentes só em tamanhos tão enormes que ninguém vai usar. O CIRG usa essa palavra para o novo método. Na avaliação do grupo, mesmo um número como 2 elevado a 1.000 operações quânticas ficaria muito abaixo do custo do ataque contra as versões menores dos padrões, o ML-KEM-512 e o ML-DSA-44.</p>

    <p>Há um detalhe técnico que ajuda a entender o motivo. A vantagem do algoritmo aparece conforme cresce um parâmetro chamado grau. Nos padrões do NIST esse grau fica fixo em 256, e a segurança aumenta por outro caminho, o número de componentes usados.</p>

    <p>Isso não encerra o assunto. O CIRG escreve que é razoável esperar que o ataque seja melhorado em pouco tempo, e que a pergunta principal é se essas melhorias podem baratear a quebra dos padrões ou de outros sistemas práticos do mesmo tipo.</p>

    <p>Ouvido pela Reuters, o criptógrafo Bart Preneel, da universidade KU Leuven, classificou o trabalho como um grande resultado teórico. Ele acrescentou que seriam necessários muitos outros avanços, inclusive surpreendentes, antes de o método virar uma ameaça real.</p>

    <h2>O que não foi atingido</h2>

    <p>Segundo o relato do CIRG, a Anthropic não encontrou melhora em ataques com computadores comuns contra nenhum sistema de reticulados de uso corrente. Também não há ataque quântico novo contra os esquemas de reticulados sem estrutura, uma família mais pesada e mais conservadora. Os outros três artigos vão na direção oposta do primeiro e reforçam a base teórica dessa família.</p>

    <p>O RSA, que aparecia no centro dos boatos dos dias anteriores, não é tema de nenhum dos quatro trabalhos, de acordo com o site The Next Web. Em setembro, um engenheiro usou IA para <a href="/noticias/engenheiro-cognition-fatora-rsa-260-com-devin">fatorar o RSA-260</a>, um desafio bem menor do que as chaves RSA-2048 em uso. São episódios diferentes, que não devem ser somados como se a criptografia da internet tivesse caído.</p>

    <h2>O que ainda não está confirmado</h2>

    <ul>
      <li>Se o método pode ser melhorado a ponto de reduzir a segurança real do ML-KEM e do ML-DSA. O próprio grupo avaliador deixa essa questão aberta.</li>
      <li>A revisão ampla pela comunidade científica. Os artigos acabaram de sair, e a nota do CIRG se apresenta como uma avaliação inicial.</li>
      <li>Qual modelo fez as descobertas. A Anthropic fala em um Claude interno de pesquisa, sem nome, e as fontes consultadas não informam quanto tempo o trabalho levou nem o tamanho da participação humana.</li>
      <li>A resposta oficial das autoridades. Segundo a Reuters, Casa Branca, CISA, NIST e NSA não tinham respondido aos pedidos de comentário.</li>
    </ul>

    <p>Vale registrar um ponto sobre o avaliador. O CIRG se apresenta como independente, mas a formação do grupo foi anunciada por Steve Weis, que hoje trabalha na Anthropic, segundo o site CyberScoop. O mesmo veículo informa que a lista tem 21 integrantes de universidades, institutos de pesquisa e empresas.</p>

    <h2>O que os especialistas recomendam fazer</h2>

    <p>A orientação do CIRG é seguir com a migração para a criptografia pós-quântica. Adiar deixaria as organizações presas por mais tempo a sistemas que um computador quântico quebraria com muito menos recursos. O grupo sugere ainda:</p>

    <ul>
      <li>Usar o nível de segurança mais alto que cada aplicação suportar.</li>
      <li>Preferir modelos híbridos, que combinam esquemas apoiados em matemáticas diferentes.</li>
      <li>Construir sistemas capazes de trocar de algoritmo com rapidez.</li>
      <li>Padronizar mais opções de chave pública com desenhos variados, mesmo que isso custe um pouco de desempenho.</li>
    </ul>

    <p>A Anthropic declarou que ainda considera o ML-KEM e o ML-DSA dois dos algoritmos de chave pública mais fortes disponíveis. A empresa admite, porém, que os resultados diminuem sua confiança de longo prazo nos reticulados estruturados, sobre os quais os dois se apoiam.</p>

    <h2>Por que isso importa para você</h2>

    <p>Você não precisa trocar senha nem desinstalar aplicativo por causa deste anúncio. Muitos navegadores já usam por padrão uma troca de chaves híbrida, que junta o ML-KEM a um método tradicional de curvas elípticas. A <a href="https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/index.md" rel="noopener noreferrer" target="_blank">tabela de suporte da Cloudflare</a> lista Chrome e Edge a partir da versão 131, Firefox 132 no computador e Safari 26. O cuidado básico é manter o navegador atualizado.</p>

    <p>Para quem cuida da tecnologia de uma empresa, a nossa leitura é que o episódio pede inventário, sem correria: saber onde há criptografia, quem fornece cada peça e se dá para trocar o algoritmo sem refazer o sistema. Vale perguntar aos fornecedores se eles trabalham em modo híbrido. O guia sobre <a href="/artigos/computacao-quantica-e-ia-o-que-ja-existe-e-o-que-muda-para-voce">computação quântica e IA</a> explica o contexto sem jargão.</p>

    <p>Na proteção das contas, o risco do dia a dia continua sendo golpe e senha vazada. Ativar a <a href="/artigos/chave-de-acesso-passkey-como-ativar-e-proteger-sua-conta-de-golpes">chave de acesso (passkey)</a> onde houver essa opção ajuda mais agora do que qualquer preocupação com máquinas que ainda não existem.</p>

    <p>Há também um sinal sobre a própria IA. Modelos já vinham sendo usados em pesquisa criptográfica, como quando o Claude <a href="/noticias/claude-rastreia-sementes-curvas-nist-ecdsa">rastreou a origem das sementes de curvas do NIST</a> e quando a DeepMind aplicou agentes para <a href="/noticias/google-deepmind-alphaproof-code-verifica-protocolo-signal">verificar o código do Signal</a>. Agora o relato é de um resultado teórico novo, divulgado no mesmo dia em que a empresa falava em<a href="/noticias/anthropic-adia-pre-treino-proximo-modelo-amodei-lei-bloquear-ia">segurar o ritmo dos próximos modelos</a>.</p>
  `,
  faq: [
    {
      question: "O Claude quebrou a criptografia usada hoje na internet?",
      answer:
        "Não. O trabalho descreve um ataque quântico teórico contra certos problemas de reticulados. A documentação da própria Anthropic diz que os algoritmos não são práticos para os tamanhos usados no ML-KEM e no ML-DSA, e os criptógrafos do CIRG apontam um custo muito acima do que já era inalcançável.",
    },
    {
      question: "O que são ML-KEM e ML-DSA?",
      answer:
        "São padrões de criptografia pós-quântica publicados pelo NIST em agosto de 2024. O ML-KEM serve para combinar chaves de criptografia e o ML-DSA para assinaturas digitais. Os dois se baseiam em reticulados estruturados, a área da matemática atingida pelo novo estudo.",
    },
    {
      question: "As empresas devem adiar a migração para a criptografia pós-quântica?",
      answer:
        "Não, segundo o grupo de criptógrafos que avaliou o estudo. A recomendação é continuar a migração, escolher o nível de segurança mais alto que a aplicação suportar, considerar modelos híbridos e deixar os sistemas preparados para trocar de algoritmo com rapidez.",
    },
  ],
};
