import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "busca-de-vagas-no-linkedin-com-ia-como-descrever-filtrar-e-criar-alertas",
  title: "Busca de vagas no LinkedIn com IA: como descrever e filtrar",
  seoTitle: "Busca de vagas no LinkedIn com IA: como usar e filtrar",
  excerpt:
    "Busca de vagas no LinkedIn com IA: aprenda a descrever o cargo que quer, usar os filtros, criar alertas e fugir de golpes com um passo a passo pronto.",
  metaDescription:
    "Veja como usar a busca de vagas no LinkedIn com IA: frases prontas para copiar, filtros que continuam, limite de alertas e sinais de vaga falsa.",
  category: "carreira",
  articleSubcategory: "entrevistas-e-recolocacao",
  date: "2026-12-04",
  readTime: 8,
  imageQuery: "woman job search laptop",
  seed: 2618,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "A busca com IA do LinkedIn aceita o cargo descrito em frases comuns, com local, nível, área e habilidades, sem depender de palavra-chave exata.",
    "Filtros como empresa, nível de experiência, tipo de emprego e remoto continuam na página de resultados, e você pode criar até 20 alertas.",
    "O resultado ainda precisa de conferência: leia a vaga inteira, desconfie de pedido de dinheiro e nunca entregue senha ou dado bancário na candidatura.",
  ],
  content: `
    <p>A busca de vagas no LinkedIn com IA funciona por descrição: em vez de digitar só o nome do cargo, você escreve o que procura, com cidade, nível de experiência, área e habilidades. O sistema compara essa intenção com as descrições das vagas. Quanto mais específica a frase, mais fácil separar o que serve do que é ruído.</p>
    <p>Abaixo estão o passo a passo no computador e no celular, uma fórmula para montar a frase, um exemplo com salário em reais, dois prompts para usar em um assistente de IA e os cuidados antes de se candidatar. As informações sobre o recurso vêm da Central de Ajuda do LinkedIn, consultada em 04/12/2026.</p>

    <h2>O que é a busca de vagas no LinkedIn com IA?</h2>
    <p>Segundo a <a href="https://www.linkedin.com/help/linkedin/answer/a9669084?lang=pt-BR" target="_blank" rel="noopener noreferrer">página oficial sobre a pesquisa de vagas com IA</a>, o recurso está disponível para todos os membros no mundo todo. Você descreve o cargo com as próprias palavras e ele compara a intenção da busca com milhões de descrições, sem depender de palavra-chave exata. A mesma página avisa que a busca clássica está sendo aposentada aos poucos.</p>
    <p>O LinkedIn dá um exemplo: quem pesquisa vagas de marketing de nível inicial pode ver cargos como Coordenador de Marketing ou Associado de Marketing Júnior, mesmo que o anúncio não use a expressão "nível inicial". É o mesmo princípio da <a href="/artigos/busca-semantica-e-embeddings-como-a-ia-encontra-o-que-voce-quis-dizer">busca por significado</a>, que tenta entender o sentido do pedido.</p>
    <p>A empresa também informa que pode usar dados do seu perfil e da sua atividade de busca para personalizar os resultados. Por isso, vale arrumar o <a href="/artigos/perfil-do-linkedin-com-ia-titulo-sobre-e-palavras-chave-para-recrutadores">título e o campo Sobre do perfil</a> antes de começar.</p>

    <h2>Como fazer a busca no computador e no celular</h2>
    <p>O caminho é curto nos dois aparelhos, conforme o <a href="https://www.linkedin.com/help/linkedin/answer/a511260?lang=pt-BR" target="_blank" rel="noopener noreferrer">guia oficial para procurar vagas</a>. Os nomes dos botões podem mudar com atualizações do aplicativo.</p>
    <ol>
      <li><strong>Abra a área de Vagas.</strong> No computador, o ícone fica no topo da página inicial. No celular, toque no ícone Vagas.</li>
      <li><strong>Toque na barra de pesquisa.</strong> Escreva a vaga que procura em uma frase completa.</li>
      <li><strong>Leia os primeiros resultados.</strong> Veja se o nível e o local batem com o pedido.</li>
      <li><strong>Refine.</strong> Use os filtros ou as sugestões que aparecem no alto dos resultados.</li>
      <li><strong>Salve o que interessa.</strong> O botão Salvar fica na página do anúncio.</li>
    </ol>
    <p>Também dá para partir das funções que o próprio LinkedIn sugere com base nas suas preferências. Confira se elas estão atualizadas em Vagas e depois em Preferências. Preferência antiga tende a puxar sugestão de um momento da carreira que já passou.</p>

    <h2>A fórmula da frase que dá resultado melhor</h2>
    <p>O LinkedIn recomenda ser específico e citar local preferido, nível de experiência, especialidade, habilidades ou setor. Para não esquecer nada, monte a frase com cinco peças, nesta ordem:</p>
    <table>
      <thead>
        <tr><th>Peça</th><th>Pergunta</th><th>Exemplo</th></tr>
      </thead>
      <tbody>
        <tr><td>Função</td><td>Que trabalho quero fazer?</td><td>assistente financeiro</td></tr>
        <tr><td>Nível</td><td>Em que ponto estou?</td><td>nível júnior</td></tr>
        <tr><td>Habilidade</td><td>O que sei fazer bem?</td><td>com conciliação bancária e Excel</td></tr>
        <tr><td>Local</td><td>Onde ou como quero trabalhar?</td><td>em Campinas ou remoto</td></tr>
        <tr><td>Recorte</td><td>Que prazo ou setor importa?</td><td>publicadas na última semana</td></tr>
      </tbody>
    </table>
    <p>Juntando tudo, a busca fica assim:</p>
    <pre><code>Vagas de assistente financeiro júnior, com conciliação bancária e Excel, em Campinas ou remoto, publicadas na última semana</code></pre>
    <p>Faça também versões mais abertas e compare o que aparece:</p>
    <pre><code>Quero usar minha experiência com contas a pagar e atendimento a fornecedores em uma empresa de saúde na região de Campinas</code></pre>
    <pre><code>Cargos de analista financeiro júnior na minha rede com menos de 10 candidatos</code></pre>
    <p>A segunda versão segue um modelo sugerido pela própria ajuda do LinkedIn, que mostra buscas por vagas dentro da sua rede e com poucos candidatos. Se vier pouca coisa, tire uma peça por vez, começando pelo recorte de prazo.</p>

    <h2>Quais filtros continuam e como criar alertas</h2>
    <p>Escrever em linguagem natural não acaba com os filtros. Na consulta de 04/12/2026, a ajuda listava data de publicação, empresa, nível de experiência, tipo de emprego, remoto, candidatura simplificada, na minha rede e menos de 10 candidaturas. Detalhes que iriam no filtro também podem ser digitados direto na frase.</p>
    <p>A página cita como itens que ainda seriam acrescentados o filtro de vaga verificada, a ordenação por mais recente ou mais relevante e a opção de híbrido ou presencial. Se um deles não aparecer para você, escreva a condição na busca e confira no texto do anúncio.</p>
    <h3>Alertas para não repetir a busca todo dia</h3>
    <p>Depois de pesquisar, ative a chave de alerta na página de resultados. De acordo com a <a href="https://www.linkedin.com/help/linkedin/answer/a511279?lang=pt-BR" target="_blank" rel="noopener noreferrer">ajuda sobre alertas de vagas</a>, é possível receber os avisos diária ou semanalmente, por e-mail, notificação ou os dois, e o máximo é de 20 alertas por membro. No celular, o alerta começa como diário.</p>
    <p>Vinte parece muito, mas é melhor ter três ou quatro que você realmente lê: um para o cargo principal, um para o cargo vizinho e um para o trabalho remoto.</p>

    <h2>Exemplo: da frase ampla à escolha com números em reais</h2>
    <p>Considere um caso montado para ilustrar. Camila é auxiliar administrativa em Campinas, ganha R$ 2.300 brutos e quer passar para o financeiro, com piso pessoal de R$ 2.800. A primeira busca dela é só "financeiro", e vem de tudo: estágio, gerência e vendas de crédito.</p>
    <p>Na segunda tentativa, ela usa as cinco peças e cria dois alertas semanais. Entre os anúncios, separa duas vagas hipotéticas:</p>
    <table>
      <thead>
        <tr><th>Item</th><th>Vaga A (presencial)</th><th>Vaga B (remota)</th></tr>
      </thead>
      <tbody>
        <tr><td>Salário bruto</td><td>R$ 3.000</td><td>R$ 2.800</td></tr>
        <tr><td>Jornada no mês</td><td>220 horas</td><td>220 horas</td></tr>
        <tr><td>Deslocamento no mês</td><td>44 horas (2 h por dia, 22 dias)</td><td>0 hora</td></tr>
        <tr><td>Bruto por hora comprometida</td><td>R$ 11,36 (3.000 dividido por 264)</td><td>R$ 12,73 (2.800 dividido por 220)</td></tr>
      </tbody>
    </table>
    <p>A vaga que paga mais no papel rende menos por hora dedicada. A conta é simples e deixa de fora descontos, benefícios e custo de transporte, que precisam entrar na decisão real. Nem todo anúncio informa salário, então use a <a href="/artigos/pesquisa-salarial-com-ia-quanto-pagam-pela-sua-funcao-caged-vagas-e-faixa-realista">pesquisa salarial com várias fontes</a> para estimar a faixa. Se as vagas tiverem regimes diferentes, compare também <a href="/artigos/clt-ou-pj-como-comparar-proposta-com-ia-e-planilha">CLT e PJ na planilha</a>.</p>

    <h2>Dois prompts para preparar a busca e a candidatura</h2>
    <p>Um assistente como ChatGPT, Gemini ou Claude ajuda a escrever as frases. Apague nome, documento, telefone e dados internos da empresa atual antes de colar o currículo.</p>
    <pre><code>Abaixo está minha experiência, sem dados pessoais. Quero buscar vagas no LinkedIn escrevendo em linguagem natural. Crie 6 frases de busca, cada uma com função, nível, habilidade, local e um recorte. Use só habilidades que aparecem no texto. Para cada frase, explique em uma linha que tipo de vaga ela tenta encontrar.

Experiência: [cole aqui]
Cidade e modelo de trabalho aceito: [preencha]
Cargo que quero: [preencha]</code></pre>
    <p>Quando uma vaga parecer boa, use o segundo antes de enviar a candidatura:</p>
    <pre><code>Compare a vaga abaixo com minha experiência. Monte uma tabela com: requisito pedido, onde minha experiência comprova esse requisito e o que não comprova. Não invente experiência nem aumente nível de domínio. No fim, diga quais 3 dúvidas eu deveria perguntar ao recrutador.

Vaga: [cole aqui]
Minha experiência: [cole aqui]</code></pre>
    <p>Com a tabela pronta, fica mais fácil <a href="/artigos/adaptar-curriculo-para-cada-vaga-com-ia-palavras-da-vaga-sem-inventar">adaptar o currículo para aquela vaga</a> sem inventar nada. Vale entender também como funciona a <a href="/artigos/curriculo-e-triagem-com-ia-como-recrutadores-filtram-candidatos">triagem de currículos com IA</a> do outro lado. Se o requisito que falta se repete em várias vagas, ele vira meta de estudo, como no <a href="/artigos/mudar-de-area-com-ia-mapa-de-habilidades-cbo-e-primeiros-passos">mapa de habilidades para mudar de área</a>.</p>

    <h2>Erros comuns e sinais de vaga falsa</h2>
    <p>O próprio LinkedIn reconhece que os resultados nem sempre correspondem ao que a pessoa procura. Estes são os tropeços que você consegue evitar:</p>
    <ul class="checklist">
      <li>Escrever só o cargo e culpar o resultado genérico.</li>
      <li>Colocar tantas condições que quase nada aparece.</li>
      <li>Confiar no resumo da lista sem ler requisitos, local e regime.</li>
      <li>Manter preferências de vaga e perfil desatualizados.</li>
      <li>Depender de uma única plataforma. Complete também o <a href="/artigos/curriculo-no-portal-emprega-brasil-sine-como-preencher-o-cadastro-com-ia">cadastro no Portal Emprega Brasil</a>.</li>
    </ul>
    <p>Sobre golpes, a <a href="https://www.linkedin.com/help/linkedin/answer/56325" target="_blank" rel="noopener noreferrer">página do LinkedIn sobre fraudes</a> (em inglês) lista como alertas o pedido de pagamento durante a candidatura, o pedido antecipado de dados bancários, a pressa para levar a conversa ao WhatsApp ou Telegram, o e-mail genérico no lugar do domínio da empresa e a exigência de comprar equipamento.</p>
    <div class="callout-box callout-bad"><span class="callout-label">Nunca faça</span><p>Não pague taxa para participar de seleção, não informe senha ou código recebido no celular e não envie foto de documento a quem você não conseguiu confirmar que trabalha na empresa.</p></div>
    <p>Na dúvida, procure a vaga no site oficial da empresa e siga o roteiro para <a href="/artigos/como-usar-ia-para-checar-mensagem-suspeita-e-evitar-golpes">checar uma mensagem suspeita com IA</a>. A IA ajuda a apontar sinais, mas a confirmação vem do canal oficial.</p>

    <h2>Uma rotina semanal de 40 minutos</h2>
    <p>Sugestão de divisão, para ajustar à sua agenda:</p>
    <ol>
      <li><strong>10 minutos:</strong> ler os alertas e salvar só o que passa no piso salarial, no local e no nível.</li>
      <li><strong>20 minutos:</strong> ajustar o currículo para as duas melhores vagas.</li>
      <li><strong>5 minutos:</strong> mandar <a href="/artigos/networking-com-ia-mensagens-para-recrutadores-e-indicacoes">uma mensagem a um recrutador ou contato</a> ligado a uma delas.</li>
      <li><strong>5 minutos:</strong> anotar qual frase de busca trouxe vaga boa e reescrever a pior.</li>
    </ol>
    <p>Anote em uma planilha a data, a empresa, a frase usada e o retorno. Depois de um mês, você enxerga quais buscas levam a entrevista. Quando ela chegar, prepare respostas com o <a href="/artigos/entrevista-comportamental-metodo-star-com-ia-historias-reais-e-resultados">método STAR</a>. Comece hoje com uma frase completa e um alerta, e veja outros guias em <a href="/categoria/carreira">Carreira</a>.</p>
  `,
  faq: [
    {
      question: "A busca de vagas com IA do LinkedIn está disponível no Brasil?",
      answer:
        "A Central de Ajuda do LinkedIn informa, em consulta de 04/12/2026, que a busca de emprego com IA está disponível para todos os membros no mundo todo. A mesma página diz que os filtros sugeridos funcionam em português, além de inglês, alemão, francês e espanhol.",
    },
    {
      question: "Como escrever uma busca de vaga no LinkedIn?",
      answer:
        "Escreva uma frase com função, nível de experiência, habilidade ou setor, local desejado e, se quiser, um recorte de prazo. Por exemplo: vagas de assistente financeiro júnior com Excel em Campinas ou remoto, publicadas na última semana. Se vier pouco resultado, retire uma condição por vez.",
    },
    {
      question: "Ainda dá para usar filtros na busca de vagas do LinkedIn?",
      answer:
        "Sim. Na consulta de 04/12/2026, a ajuda listava data de publicação, empresa, nível de experiência, tipo de emprego, remoto, candidatura simplificada, na minha rede e menos de 10 candidaturas. Você também pode digitar esses detalhes direto na frase e conferir o resultado no anúncio.",
    },
    {
      question: "Quantos alertas de vagas posso criar no LinkedIn?",
      answer:
        "O limite informado pela ajuda do LinkedIn é de 20 alertas de vagas por membro ao mesmo tempo. Os avisos podem ser diários ou semanais, por e-mail, notificação ou os dois. Na prática, poucos alertas bem descritos são mais fáceis de acompanhar do que muitos parecidos.",
    },
    {
      question: "Como saber se uma vaga no LinkedIn é golpe?",
      answer:
        "Desconfie de pedido de pagamento, dados bancários antes da contratação, pressa para sair da plataforma, e-mail genérico no lugar do domínio da empresa e exigência de compra de equipamento. Confirme a vaga no site oficial da empresa e denuncie a mensagem suspeita ao LinkedIn.",
    },
  ],
};
