import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "juiz-pode-usar-ia-para-decidir-processo-regras-do-cnj",
  title: "Juiz pode usar IA para decidir? O que diz a regra do CNJ",
  seoTitle: "Juiz pode usar IA para decidir processo? Regras do CNJ",
  excerpt:
    "Juiz pode usar IA como apoio, mas a decisão é dele. Veja o que a Resolução 615 do CNJ proíbe, como conferir sua sentença e quais prazos observar.",
  metaDescription:
    "Juiz pode usar IA como apoio, mas a decisão é dele. Veja o que a Resolução 615 do CNJ proíbe, como conferir sua sentença e quais prazos observar.",
  category: "futuro",
  articleSubcategory: "regulacao-e-etica",
  date: "2026-12-11",
  readTime: 7,
  imageQuery: "judge gavel courtroom desk",
  seed: 2622,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "A Resolução 615 do CNJ permite IA como apoio, e o magistrado continua responsável por tudo o que assina.",
    "O juiz não é obrigado a avisar na sentença que usou IA generativa, mas o uso deve ficar registrado no sistema interno do tribunal.",
    "Se a decisão cita fato, documento ou julgado que não existe, leve o trecho logo ao advogado ou à Defensoria, porque os prazos são curtos.",
  ],
  content: `
    <p>Juiz pode usar IA, mas só como ferramenta de apoio. A <a href="https://atos.cnj.jus.br/atos/detalhar/6001" target="_blank" rel="noopener noreferrer">Resolução 615 do Conselho Nacional de Justiça</a> (CNJ) permite usar inteligência artificial generativa para ajudar a redigir e organizar o trabalho, proíbe que ela decida sozinha e mantém o magistrado responsável pelo que assina.</p>
    <p>Para quem tem um processo em andamento, isso muda duas coisas práticas. Você pode não ficar sabendo que houve IA na redação. E um erro na sentença continua sendo contestado pelos recursos de sempre, dentro do prazo.</p>

    <h2>O que a regra do CNJ permite quando o juiz usa IA?</h2>
    <p>A resolução é de março de 2025 e entrou em vigor 120 dias depois de publicada. Ela substituiu a norma anterior, de 2020, escrita antes de os chatbots virarem rotina. Em março de 2026, uma <a href="https://atos.cnj.jus.br/atos/detalhar/6836" target="_blank" rel="noopener noreferrer">alteração pontual</a> mexeu na composição do comitê nacional que acompanha o assunto.</p>
    <p>O artigo 19 libera magistrados e servidores para usar modelos de linguagem, de preferência pelo acesso que o próprio tribunal oferece e monitora. Se o tribunal não tiver ferramenta própria, o juiz pode assinar um serviço de mercado. Nesse caso precisa fazer capacitação, informar o tribunal e usar um fornecedor que não aproveite os dados do Judiciário para treinar o modelo.</p>
    <p>Dados sigilosos ou de processo em segredo de justiça não podem ir para uma IA externa, salvo se anonimizados antes ou protegidos por mecanismos que garantam a segurança. O anexo da norma também descreve usos de baixo risco, como resumir documentos, transcrever audiências, anonimizar textos e produzir minutas de apoio, sempre com revisão humana.</p>

    <h2>O que está proibido ou tem trava extra</h2>
    <p>A norma separa três níveis. Alguns usos são vetados para qualquer ferramenta. Outros são de alto risco: exigem auditoria e monitoramento, e não podem ser feitos com IA generativa privada ou externa ao Judiciário.</p>
    <table>
      <thead>
        <tr><th>Uso</th><th>O que a Resolução 615 diz</th></tr>
      </thead>
      <tbody>
        <tr><td>Resumir peças e documentos</td><td>Baixo risco, com responsável humano</td></tr>
        <tr><td>Redigir minuta de apoio para uma decisão</td><td>Baixo risco, com versão final e supervisão do magistrado</td></tr>
        <tr><td>Avaliar o peso das provas</td><td>Alto risco</td></tr>
        <tr><td>Concluir como a lei se aplica aos fatos do caso ou quanto vale o dano</td><td>Alto risco</td></tr>
        <tr><td>Prever se alguém vai voltar a cometer crime, a partir do perfil, para fundamentar decisão</td><td>Proibido</td></tr>
        <tr><td>Ranquear pessoas por comportamento ou situação social para avaliar direitos ou testemunhos</td><td>Proibido</td></tr>
        <tr><td>Reconhecer emoções por biometria</td><td>Proibido</td></tr>
        <tr><td>Usar sistema que não permite revisão humana do resultado</td><td>Proibido</td></tr>
      </tbody>
    </table>
    <p>A preocupação por trás dessas travas é o <a href="/artigos/vies-em-ia-o-que-e-exemplos-e-como-perceber-na-pratica">viés em sistemas de IA</a>: um modelo treinado com decisões antigas pode repetir preconceitos que estavam nelas. Quando o tribunal constata um viés que não consegue eliminar, a solução tem de ser descontinuada.</p>

    <h2>O juiz precisa avisar que usou IA?</h2>
    <p>Na sentença, não necessariamente. O texto diz que o uso de IA generativa na redação de um ato judicial pode ser mencionado na decisão, a critério do magistrado. O registro no sistema interno do tribunal é obrigatório e serve para estatística, monitoramento e eventual auditoria.</p>
    <p>Em outros pontos a transparência é exigida. Quem usa um serviço da Justiça baseado em IA deve ser informado em linguagem simples, e os sistemas de processo eletrônico com IA devem listar os modelos em uso e suas versões na interface principal. O CNJ também ficou encarregado de publicar a relação das aplicações de IA do Judiciário, com o grau de risco de cada uma.</p>
    <div class="callout-box callout-warn"><span class="callout-label">Atenção</span><p>Texto com "cara de IA" não prova nada. Parágrafos genéricos e repetitivos existiam muito antes dos chatbots. O que você consegue demonstrar é um erro concreto: um fato trocado, um documento que não está nos autos, um julgado que ninguém encontra.</p></div>

    <h2>Sentença com erro: o que conferir</h2>
    <p>Erros assim já apareceram fora do Brasil. Nos Estados Unidos, uma <a href="/noticias/juiz-federal-ordem-gerada-por-ia-erros-assessor-senado">ordem judicial com nomes e alegações errados</a> foi retirada do processo e substituída, e o juiz explicou depois que um assessor havia usado IA no rascunho. Modelos de linguagem podem produzir <a href="/artigos/alucinacao-de-ia-como-checar-se-a-resposta-esta-certa">informação falsa com tom de certeza</a>, e por isso vale ler a decisão com o processo aberto ao lado.</p>
    <ul class="checklist">
      <li>Os nomes das partes, as datas e os valores batem com os documentos?</li>
      <li>Cada prova citada existe no processo e diz o que a sentença afirma?</li>
      <li>Todos os pedidos que você fez foram respondidos?</li>
      <li>As leis citadas existem e tratam daquele assunto?</li>
      <li>Os julgados mencionados aparecem na busca do site do tribunal, com o mesmo número e o mesmo sentido?</li>
      <li>A conclusão combina com os motivos apresentados antes dela?</li>
    </ul>
    <p>Anote a página, o trecho errado e o documento que mostra o certo. Essa lista de três colunas poupa tempo de quem for preparar a resposta.</p>

    <h2>Exemplo: ação de R$ 8.000 no Juizado Especial</h2>
    <p>Imagine um caso hipotético: Marta cobra R$ 8.000 de uma loja por um móvel que não chegou. Com o <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12797.htm" target="_blank" rel="noopener noreferrer">salário mínimo de R$ 1.621 em 2026</a>, o Juizado Especial Cível recebe causas de até R$ 64.840 (40 mínimos), e até R$ 32.420 (20 mínimos) a pessoa pode entrar sem advogado. Marta entrou sozinha.</p>
    <p>A sentença nega o pedido e diz que ela assinou um comprovante de entrega. Não há comprovante nenhum no processo. Pela <a href="https://www.planalto.gov.br/ccivil_03/leis/l9099.htm" target="_blank" rel="noopener noreferrer">Lei 9.099</a>, ela tem estes caminhos:</p>
    <table>
      <thead>
        <tr><th>Medida</th><th>Prazo desde a ciência</th><th>O que observar</th></tr>
      </thead>
      <tbody>
        <tr><td>Embargos de declaração, para apontar omissão, contradição, obscuridade ou erro material</td><td>5 dias úteis</td><td>Interrompem o prazo do recurso</td></tr>
        <tr><td>Recurso, para pedir que a turma recursal reveja a sentença</td><td>10 dias úteis</td><td>Exige advogado, mesmo em causa pequena, e custas em até 48 horas, salvo Justiça gratuita</td></tr>
      </tbody>
    </table>
    <p>Qual medida cabe é uma avaliação jurídica, então Marta deve procurar um advogado ou a Defensoria Pública no mesmo dia em que ler a sentença.</p>
    <p>Fora do Juizado, os prazos e as regras mudam. Não reaproveite a tabela em um processo de outra vara, trabalhista ou criminal.</p>

    <h2>Dois prompts para entender a decisão sem se expor</h2>
    <p>Você também pode usar IA para ler a sentença. Antes, troque nomes, CPF, endereço, número do processo e dados de saúde por marcadores como [AUTOR] e [LOJA]. Se o processo corre em segredo de justiça, não cole nada em chatbot. O guia sobre <a href="/artigos/ia-e-privacidade-o-que-voce-entrega-sem-perceber">privacidade no uso de IA</a> explica o que fica guardado.</p>
    <pre><code>Explique em português simples a sentença abaixo. Separe: o que foi pedido, o que foi decidido sobre cada pedido e quais motivos o texto apresenta. Para cada afirmação, copie o trecho da sentença que a sustenta. Se algo não estiver no texto, escreva "não consta". Não opine sobre chance de recurso e não cite julgados de fora.
SENTENÇA (sem dados pessoais): [cole aqui]</code></pre>
    <pre><code>Compare a lista de pedidos e documentos abaixo com a sentença. Monte uma tabela com três colunas: pedido ou documento, onde a sentença trata dele, e "não mencionado" quando não houver resposta. Marque também datas e valores diferentes. Não conclua que a decisão está errada.
PEDIDOS E DOCUMENTOS: [cole]
SENTENÇA: [cole]</code></pre>
    <p>Confira cada trecho copiado no original. Resumo automático pula detalhes, como mostra o roteiro para <a href="/artigos/como-usar-ia-para-resumir-pdfs-artigos-e-textos-longos">resumir PDFs e textos longos</a>. Se a resposta vier vaga, ajuste o pedido com as <a href="/artigos/prompt-engineering-como-escrever-comandos-que-funcionam">técnicas de escrita de comandos</a>.</p>

    <h2>Erros comuns de quem desconfia de IA no processo</h2>
    <ul>
      <li>Gastar o prazo tentando descobrir se houve IA, em vez de apontar o erro.</li>
      <li>Pedir a um chatbot que escreva o recurso e protocolar sem revisão. A ferramenta pode inventar julgados, e quem assina responde por eles.</li>
      <li>Achar que a regra do CNJ vale para o seu advogado. Ela trata do Judiciário, e a advocacia tem as <a href="/artigos/advogados-e-ia-o-que-a-oab-recomenda-e-o-que-muda-na-advocacia">recomendações da OAB sobre IA</a>.</li>
      <li>Confundir com a revisão de decisão automatizada de empresa. Nota de crédito ou bloqueio de conta por algoritmo seguem o caminho da <a href="/artigos/decisao-automatizada-lgpd-como-pedir-revisao-de-uma-ia">LGPD para pedir revisão</a>.</li>
    </ul>
    <p>Vale perguntar ao advogado: você usa IA nas minhas peças, quais dados meus entram nela e quem confere as citações? A mesma cautela serve para a <a href="/artigos/ia-para-contratos-revisar-documentos-juridicos-mais-rapido">revisão de contratos com IA</a>.</p>

    <h2>O que acompanhar daqui para frente</h2>
    <p>A classificação de alto risco deve ser revista pelo comitê do CNJ ao menos uma vez por ano, então a tabela acima pode mudar. A resolução trata só da Justiça. Para o restante da sociedade, veja o que está em discussão na <a href="/artigos/lei-de-ia-no-brasil-o-que-muda-para-quem-usa">lei de IA no Brasil</a>.</p>
    <p>Se você recebeu uma sentença agora, abra o processo, passe pelo checklist e marque o prazo no calendário antes de qualquer outra coisa. Outras regras que já afetam o seu dia a dia estão em <a href="/categoria/futuro/regulacao-e-etica">Regulação, privacidade e ética</a>.</p>
  `,
  faq: [
    {
      question: "Juiz pode usar ChatGPT para fazer sentença?",
      answer:
        "Pode usar IA generativa como apoio à redação, seguindo a Resolução 615 do CNJ. Ferramentas contratadas por conta própria só valem quando o tribunal não oferece solução corporativa, com capacitação e sem dados sigilosos identificáveis. A decisão não pode ser delegada: o magistrado precisa orientar, verificar e revisar o texto, e responde por ele.",
    },
    {
      question: "O juiz é obrigado a informar que usou inteligência artificial?",
      answer:
        "Não na própria decisão. A menção no texto da sentença fica a critério do magistrado. A resolução exige, porém, que o uso de IA generativa na redação de atos judiciais seja registrado no sistema interno do tribunal, para estatística, monitoramento e eventual auditoria.",
    },
    {
      question: "Posso anular uma sentença porque foi feita com IA?",
      answer:
        "O uso de IA como apoio é permitido, então ele sozinho não indica irregularidade. O que se contesta é o conteúdo: fato inexistente, prova ignorada, pedido sem resposta ou fundamento que não sustenta a conclusão. Um advogado ou a Defensoria avalia qual recurso cabe e se há motivo para pedir a anulação.",
    },
    {
      question: "A IA pode julgar um processo sozinha no Brasil?",
      answer:
        "Não. A Resolução 615 veda o uso de IA generativa como instrumento autônomo de decisão judicial e proíbe sistemas que não permitam revisão humana do resultado. A automação é admitida em serviços acessórios e procedimentais e como suporte, com o magistrado mantendo a palavra final.",
    },
    {
      question: "Posso colar minha sentença em um chatbot para entender?",
      answer:
        "Só depois de retirar nomes, CPF, endereços, número do processo e dados sensíveis, e nunca se o caso corre em segredo de justiça. Use a resposta para entender a linguagem e montar perguntas. Prazo, recurso e chance de êxito devem ser confirmados com advogado ou Defensoria Pública.",
    },
  ],
};
