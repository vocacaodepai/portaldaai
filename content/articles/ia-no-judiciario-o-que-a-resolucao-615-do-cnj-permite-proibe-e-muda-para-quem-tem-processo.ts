import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "ia-no-judiciario-o-que-a-resolucao-615-do-cnj-permite-proibe-e-muda-para-quem-tem-processo",
  title: "IA no Judiciário: o que a Resolução 615 do CNJ permite e veda",
  seoTitle: "IA no Judiciário: o que a Resolução CNJ 615 permite e veda",
  articleSubcategory: "regulacao-e-etica",
  excerpt:
    "IA no Judiciário tem regra: a Resolução CNJ 615 exige juiz no comando, veda usos de risco excessivo e limita chatbots com dado sigiloso. Veja o que muda.",
  metaDescription:
    "Resolução CNJ 615/2025 explicada: o que juízes e servidores podem fazer com IA, o que é vedado (art. 10), o aviso ao cidadão e o que advogados e partes podem cobrar.",
  category: "futuro",
  date: "2026-12-29",
  readTime: 8,
  imageQuery: "courthouse gavel law books",
  seed: 2732,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "A Resolução CNJ 615, de 11 de março de 2025, permite IA no Judiciário como ferramenta de apoio, com supervisão humana em todas as etapas, e o magistrado continua integralmente responsável pela decisão.",
    "O artigo 10 veda soluções de risco excessivo, como as que impedem a revisão humana, preveem reincidência de crimes pelo perfil da pessoa ou reconhecem emoções por biometria.",
    "Quem usa a Justiça deve ser informado do uso de IA em linguagem simples, e a OAB, o Ministério Público e a Defensoria têm acesso a relatórios e avaliações de impacto.",
  ],
  content: `
    <p>A IA no Judiciário brasileiro tem regra escrita: a Resolução CNJ 615, de 11 de março de 2025, define o que tribunais, juízes e servidores podem fazer com inteligência artificial e o que está proibido. A ideia central é simples: a máquina ajuda, mas quem decide, e responde pela decisão, é o magistrado.</p>

    <p>O texto mexe com quem tem processo, com advogados e com quem só quer saber se um robô pode julgar o seu caso. Este guia resume os artigos que importam, na ordem em que o cidadão costuma perguntar. Os trechos foram conferidos no texto oficial da resolução, publicado pelo <a href="https://atos.cnj.jus.br/atos/detalhar/6001" target="_blank" rel="noopener noreferrer">sistema de atos do CNJ</a>, em 29/12/2026.</p>

    <h2>O que é a Resolução CNJ 615 e o que ela substituiu?</h2>

    <p>É a norma do Conselho Nacional de Justiça que estabelece diretrizes para o desenvolvimento, a governança, a auditoria, o monitoramento e o uso responsável de IA no Poder Judiciário. Ela revogou a Resolução CNJ 332/2020, que foi pensada antes da popularização dos chatbots e não tratava de IA generativa, aquela que escreve texto, gera imagem ou código.</p>

    <p>Os considerandos explicam o motivo: o avanço dos grandes modelos de linguagem trouxe riscos à privacidade, à segurança da informação e à discriminação por viés. A resolução valeu para projetos novos e também para os que já existiam: os tribunais ganharam 12 meses para se adequar (art. 45), e o texto passou a valer 120 dias depois da publicação (art. 47).</p>

    <p>A busca nos atos do CNJ aponta ainda que a Resolução 674, de 25 de março de 2026, alterou o artigo 15, o que trata do comitê nacional. O que ela mudou não está coberto aqui, então vale consultar a versão atualizada no site do conselho.</p>

    <h2>A IA pode decidir o meu processo?</h2>

    <p>Não sozinha. O artigo 2º, inciso V, fala em "participação e supervisão humana em todas as etapas" do ciclo de vida das soluções, com a IA tratada como ferramenta auxiliar, para tarefas acessórias ou procedimentais e para apoio à decisão. O artigo 3º lista entre os princípios o devido processo legal, a ampla defesa, o contraditório e a identidade física do juiz.</p>

    <p>Na parte sobre IA generativa, o artigo 19 é direto: o uso será auxiliar e complementar, e é vedado como "instrumento autônomo de tomada de decisões judiciais" sem orientação, interpretação, verificação e revisão do magistrado, que permanece integralmente responsável pelo que decide e pelas informações da decisão. O artigo 34 repete: os sistemas devem exigir supervisão humana e permitir que o juiz altere qualquer produto gerado pela IA.</p>

    <p>Isso é parecido com o que outras áreas já definiram. A <a href="/artigos/medicos-e-ia-o-que-a-resolucao-do-cfm-exige-do-medico-e-do-paciente">resolução do CFM para médicos</a> e as <a href="/artigos/advogados-e-ia-o-que-a-oab-recomenda-e-o-que-muda-na-advocacia">recomendações da OAB para advogados</a> seguem a mesma lógica: ferramenta apoia, profissional responde. E a lei geral de proteção de dados já dá a quem é alvo de decisão automatizada o <a href="/artigos/decisao-automatizada-lgpd-como-pedir-revisao-de-uma-ia">direito de pedir revisão</a>.</p>

    <h2>O que o artigo 10 proíbe?</h2>

    <p>O artigo 10 veda ao Judiciário desenvolver e usar soluções que tragam "risco excessivo" à segurança da informação, aos direitos fundamentais ou à independência dos magistrados. São quatro hipóteses:</p>

    <table>
      <thead>
        <tr><th>Inciso</th><th>O que é vedado</th><th>Em palavras simples</th></tr>
      </thead>
      <tbody>
        <tr><td>I</td><td>Soluções que não permitam a revisão humana dos resultados, ou que gerem dependência absoluta do usuário em relação ao resultado, sem chance de alterar ou revisar</td><td>Caixa-preta que o juiz não consegue corrigir</td></tr>
        <tr><td>II</td><td>Avaliar traços de personalidade ou comportamento de pessoas para prever crime ou reiteração delitiva na fundamentação de decisões, e usar perfis pessoais para fundamentar decisões trabalhistas com fins preditivos ou estatísticos</td><td>Robô que diz quem tem "cara" de reincidente</td></tr>
        <tr><td>III</td><td>Classificar ou ranquear pessoas por comportamento, situação social ou personalidade para medir a plausibilidade de direitos, méritos ou testemunhos</td><td>Nota de "credibilidade" para parte ou testemunha</td></tr>
        <tr><td>IV</td><td>Identificar e autenticar padrões biométricos para reconhecer emoções</td><td>Detector de mentira ou de emoção por rosto ou voz</td></tr>
      </tbody>
    </table>

    <p>Se uma solução em uso se enquadrar nessas vedações, ela deve ser descontinuada, com registro das razões e das providências na plataforma Sinapses, para análise do comitê nacional (art. 10, §2º). Quem acompanha o debate sobre <a href="/artigos/vies-em-ia-o-que-e-exemplos-e-como-perceber-na-pratica">viés em IA</a> vai reconhecer o motivo: um sistema que pontua pessoas pelo perfil reproduz o preconceito dos dados que o treinaram.</p>

    <h2>Alto risco e baixo risco: como o CNJ classifica?</h2>

    <p>O artigo 9º manda os tribunais avaliarem o grau de risco de cada solução, considerando fatores como o impacto nos direitos fundamentais, a complexidade do modelo, os usos pretendidos e a quantidade de dados sensíveis. O anexo da resolução lista as finalidades de alto risco, que são as que mais se aproximam do coração do julgamento:</p>

    <ul>
      <li>identificar perfis e padrões de comportamento de pessoas;</li>
      <li>avaliar a adequação e o valor de provas;</li>
      <li>apurar, tipificar e interpretar fatos como crimes, contravenções ou atos infracionais;</li>
      <li>formular juízos conclusivos sobre aplicar a norma ou precedentes a fatos concretos, inclusive para quantificar danos;</li>
      <li>fazer identificação facial ou biométrica para monitorar comportamento de pessoas, com exceções, como a mera confirmação de identidade ou a segurança pública devidamente justificada.</li>
    </ul>

    <p>As de alto risco passam por auditoria e monitoramento contínuos (art. 11, §1º), exigem avaliação de impacto algorítmico (art. 14) e só entram em produção depois de medidas como dados de treinamento representativos, registro do grau de supervisão humana e documentação em linguagem simples (art. 13). Sobre reconhecimento facial, o artigo 37, §2º, pede autorização prévia do comitê nacional. O tema aparece de outro ângulo em <a href="/artigos/reconhecimento-facial-em-estadios-lgpd-lei-geral-do-esporte-e-direitos-do-torcedor">reconhecimento facial em estádios</a>.</p>

    <h2>Juiz e servidor podem usar ChatGPT e similares?</h2>

    <p>Podem, com condições. O artigo 19 permite que magistrados e servidores usem modelos de linguagem disponíveis na internet como ferramenta de auxílio à gestão ou de apoio à decisão, de preferência por acesso habilitado e monitorado pelo tribunal. Se o tribunal não oferece uma solução própria, o magistrado pode contratar uma assinatura privada, desde que cumpra as condições do parágrafo 3º. As principais:</p>

    <ul class="checklist">
      <li>fazer capacitação específica sobre limites, riscos e uso ético;</li>
      <li>usar a ferramenta só como apoio, com revisão do magistrado;</li>
      <li>escolher fornecedor que não use os dados do usuário do Judiciário para treinamento ou outros fins não autorizados;</li>
      <li>não usar LLM privado ou externo com documentos ou dados sigilosos ou protegidos por segredo de justiça, salvo se anonimizados na origem ou com mecanismos que garantam a proteção;</li>
      <li>não usar LLM privado para as finalidades de risco excessivo ou alto risco dos artigos 10 e 11.</li>
    </ul>

    <p>Quem contrata por conta própria também precisa informar o tribunal sobre o uso (art. 19, §7º). E o comitê pode avaliar, de ofício ou por provocação, se determinada ferramenta comercial é conveniente, limitando seu uso a soluções de baixo risco quando houver receio de descumprimento (art. 16, VI e §2º). O cuidado com dado sigiloso é o mesmo que qualquer pessoa deveria ter ao colar informação num chatbot: veja <a href="/artigos/ia-e-privacidade-o-que-voce-entrega-sem-perceber">o que você entrega sem perceber</a>.</p>

    <div class="callout-box callout-warn"><span class="callout-label">Atenção</span><p>A resolução não diz que decisão com ajuda de IA é nula. Ela diz que o juiz continua responsável pelo texto e que a IA não pode ser a autora autônoma. Se você desconfia de erro grave numa decisão, quem orienta o recurso é o seu advogado ou a Defensoria.</p></div>

    <h2>O cidadão precisa ser avisado de que há IA?</h2>

    <p>Em parte. O artigo 33 diz que os usuários externos, entre eles advogados, defensores, membros do Ministério Público, peritos e os próprios jurisdicionados, devem ser informados "de maneira clara, acessível e objetiva" sobre o uso de sistemas de IA nos serviços que recebem, em linguagem simples. O aviso deve destacar que a proposta da IA é consultiva e não vinculante e que sempre passa pela análise e decisão final de uma autoridade competente.</p>

    <p>Já a menção ao uso de IA dentro do texto de uma decisão é faculdade do magistrado (art. 19, §6º, e art. 33, §3º). Mesmo assim, o uso fica registrado automaticamente no sistema interno do tribunal, para estatística, monitoramento e eventual auditoria, e os sistemas de processo eletrônico devem listar, na tela principal, os modelos em uso, a versão e o código de registro (art. 21).</p>

    <h2>O que advogados e partes podem cobrar?</h2>

    <p>A resolução dá instrumentos concretos. O artigo 5º, §3º, garante à OAB, ao Ministério Público e a outras entidades legitimadas acesso às avaliações de impacto algorítmico e o direito de peticionar ao comitê, quando houver indício de violação de direitos fundamentais, para que avalie pedir auditorias. O artigo 12, VIII, prevê acesso de OAB, advocacia pública, Ministério Público e Defensorias aos relatórios de auditoria e monitoramento das soluções. As conclusões da avaliação de impacto de sistemas de alto risco são públicas e ficam na plataforma Sinapses (art. 14, §3º).</p>

    <p>Na prática, o cidadão comum raramente vai abrir esses relatórios. Mas o advogado pode consultá-los e o CNJ publica, no próprio site, a relação das aplicações de IA usadas pelos órgãos do Judiciário, com o grau de risco de cada uma (art. 25). Quem quiser conferir o que o seu tribunal usa pode começar pela <a href="https://www.cnj.jus.br/sistemas/plataforma-sinapses/" target="_blank" rel="noopener noreferrer">página do CNJ sobre a plataforma Sinapses</a>.</p>

    <h2>Exemplo prático: processo de indenização por dano moral</h2>

    <p>Imagine, como caso ilustrativo e não real, uma ação de indenização com pedido de R$ 15.000 por cobrança indevida. O gabinete usa uma ferramenta para resumir o processo e sugerir uma minuta. Tudo bem, desde que o juiz revise, e a ferramenta não tenha sido contratada para decidir sozinha. O juiz decide o valor, a motivação é dele e o erro é dele.</p>

    <p>O que a resolução não aceita é uma solução que "decida" o valor sem possibilidade de revisão, que avalie a credibilidade da testemunha pelo rosto ou que classifique a parte por perfil social. Já a quantificação de danos aparece no anexo como finalidade de alto risco, o que pede auditoria e avaliação de impacto mais rigorosas.</p>

    <p>Se você é a parte, o primeiro passo é perguntar ao advogado se há indício de que uma ferramenta influenciou a decisão e se isso afetou o contraditório. Se for advogado, um roteiro de conferência simples ajuda:</p>

    <pre><code>Quero conferir o uso de IA num processo. Liste perguntas objetivas que posso fazer ao tribunal sobre: qual sistema de IA é usado no processo eletrônico, qual o grau de risco registrado, se há aviso ao usuário externo e como pedir os relatórios de auditoria. Não invente números de artigos: aponte apenas o que depende de conferir no texto da Resolução CNJ 615.</code></pre>

    <h2>Erros comuns ao falar de IA na Justiça</h2>

    <p>O primeiro erro é dizer que "robô julga processo no Brasil". Pelo texto, a decisão é do magistrado e o uso de IA como decisor autônomo é vedado. O segundo é achar que o juiz não pode usar nenhum chatbot: pode, com treinamento, supervisão e limites para dado sigiloso. O terceiro é confundir o que a resolução permite com o que cada tribunal já implantou. A norma fixa as regras, mas cada tribunal tem autonomia (art. 1º, §1º) e as ferramentas variam.</p>

    <p>Também vale lembrar que IA erra com segurança, e isso vale para quem pesquisa jurisprudência: <a href="/artigos/alucinacao-de-ia-como-checar-se-a-resposta-esta-certa">cheque se a resposta está certa</a> antes de citar. E quem vê no assunto um risco mais amplo pode comparar com o que muda para <a href="/artigos/lei-de-ia-no-brasil-o-que-muda-para-quem-usa">quem usa IA com a lei de IA no Brasil</a> e com a discussão sobre <a href="/artigos/quando-o-agente-de-ia-erra-quem-responde-cdc-contrato-e-o-que-fazer">quem responde quando a IA erra</a>.</p>

    <h2>O que isso diz sobre o futuro da IA no serviço público</h2>

    <p>A Resolução 615 é um bom exemplo de regulação por camadas: um conselho define classes de risco, cria um comitê, exige cadastro público e auditoria, e proíbe de saída o que ameaça direitos. É o mesmo desenho que aparece no <a href="/artigos/sandbox-de-ia-da-anpd-o-que-e-o-que-testou-e-o-que-muda-para-quem-usa-ia">sandbox de IA da ANPD</a> e nas diretrizes para <a href="/artigos/ia-na-escola-diretrizes-do-mec-e-do-cne-o-que-muda-para-professores-pais-e-alunos">IA na escola</a>. A pergunta de fundo é sempre a mesma: quem responde e como o cidadão confere.</p>

    <p>Se você trabalha na área do direito, acompanhe o texto atualizado no site do CNJ e as orientações do seu tribunal. E para ver como outras profissões estão se organizando, leia sobre <a href="/artigos/jornalismo-e-ia-o-que-muda-para-quem-produz-noticia-e-para-quem-publica">jornalismo e IA</a> e acompanhe a categoria Futuro do Portal da AI. Para entender o lado dos dados pessoais, a <a href="https://www.gov.br/anpd/pt-br" target="_blank" rel="noopener noreferrer">ANPD</a> reúne os guias oficiais sobre a LGPD.</p>
  `,
  faq: [
    {
      question: "Juiz pode usar inteligência artificial para decidir?",
      answer:
        "Pode usar como apoio, não como decisor autônomo. A Resolução CNJ 615 exige supervisão humana em todas as etapas e veda o uso de ferramentas de IA generativa como instrumento autônomo de decisão, sem orientação, verificação e revisão do magistrado. Ele continua integralmente responsável pela decisão e pelas informações contidas nela.",
    },
    {
      question: "Juiz pode usar ChatGPT em processo sigiloso?",
      answer:
        "Em regra, não. O artigo 19 veda o uso de LLMs privados ou externos ao Judiciário com documentos ou dados sigilosos ou protegidos por segredo de justiça, salvo se estiverem devidamente anonimizados na origem ou se houver mecanismos técnicos e procedimentais que garantam a proteção efetiva dos dados e de seus titulares.",
    },
    {
      question: "O cidadão precisa ser avisado quando a Justiça usa IA?",
      answer:
        "Sim, em linguagem simples. O artigo 33 manda informar os usuários externos sobre o uso de sistemas de IA nos serviços e destacar que a proposta da máquina é consultiva e não vinculante. Já avisar sobre IA no texto da própria decisão é uma faculdade do magistrado, mas o uso fica registrado nos logs do sistema do tribunal.",
    },
    {
      question: "O que a Resolução 615 do CNJ proíbe?",
      answer:
        "O artigo 10 proíbe soluções que impeçam a revisão humana, que avaliem traços de personalidade para prever crimes ou reincidência, que ranqueiem pessoas por comportamento ou situação social para medir seus direitos ou testemunhos, e que usem biometria para reconhecer emoções. Soluções que caiam nessas hipóteses devem ser descontinuadas.",
    },
    {
      question: "Quando a Resolução CNJ 615 começou a valer?",
      answer:
        "A resolução é de 11 de março de 2025 e, pelo artigo 47, entra em vigor 120 dias após a publicação. Os tribunais tiveram 12 meses, a partir da publicação, para adequar projetos e modelos já em uso (art. 45). Há alteração posterior no artigo 15, feita pela Resolução CNJ 674/2026, que convém consultar no site do conselho.",
    },
  ],
};
