import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "planejamento-2027-do-pequeno-negocio-metas-orcamento-e-calendario-com-ia",
  title: "Planejamento 2027 para pequeno negócio: metas e orçamento com IA",
  seoTitle: "Planejamento 2027 do pequeno negócio com IA",
  excerpt:
    "Planejamento 2027 em uma tarde: salário mínimo de R$ 1.743, teto do MEI de R$ 110 mil, feriados, metas SMART e orçamento em três cenários com IA.",
  metaDescription:
    "Planejamento 2027 para pequeno negócio com IA: salário mínimo de R$ 1.743, teto do MEI, feriados do ano, metas SMART e orçamento em três cenários.",
  category: "negocios",
  articleSubcategory: "lancamento-e-estrategia",
  date: "2026-10-22",
  updated: "2026-12-13",
  readTime: 8,
  imageQuery: "small business owner planning calendar notebook",
  seed: 536,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "Antes de montar o orçamento de 2027, atualize o salário mínimo (R$ 1.743), o teto do MEI (R$ 110 mil) e os feriados que caem em dia útil.",
    "A IA ajuda a organizar dados, apontar pontos fortes e fracos e simular cenários, mas as decisões e os números reais continuam sendo do dono do negócio.",
    "Um plano curto, com no máximo três metas, uma revisão por trimestre e um orçamento conservador vale mais do que um documento longo que ninguém abre.",
  ],
  content: `
    <p>Para fazer o planejamento de 2027 de um pequeno negócio, siga cinco passos: diagnostique 2026 com números reais, mapeie forças e fraquezas, escolha até três metas SMART, monte um orçamento com três cenários e marque revisões a cada trimestre. A IA acelera a organização, mas quem decide é você.</p>
    <p>Dezembro ainda é um bom momento, porque os números de 2026 estão quase fechados e alguns valores de 2027 já são conhecidos. Neste guia você encontra o roteiro, um exemplo com números, prompts para o assistente de IA e os erros que fazem o plano morrer na gaveta. Os conceitos de metas e diagnóstico seguem materiais do Sebrae.</p>

    <h2>Números de 2027 para colocar no orçamento</h2>
    <p>Comece pelos valores que mudam em 1º de janeiro. O salário mínimo passa de R$ 1.621 para R$ 1.743, valor <a href="https://www.infomoney.com.br/brasil/governo-confirma-salario-minimo-de-r-1-743-em-2027-veja-o-que-muda-com-o-novo-piso/" target="_blank" rel="noopener noreferrer">confirmado pelo Ministério do Planejamento em 11 de dezembro, segundo o InfoMoney</a>. A oficialização depende de um decreto, que a <a href="https://exame.com/brasil/salario-minimo-em-2027-tera-alta-de-r-122-com-inpc-de-novembro-entenda-o-valor/" target="_blank" rel="noopener noreferrer">Exame</a> espera no Diário Oficial até o fim do mês.</p>
    <table>
      <thead>
        <tr><th>Item</th><th>Valor para 2027</th><th>Onde mexe no plano</th></tr>
      </thead>
      <tbody>
        <tr><td>Salário mínimo</td><td>R$ 1.743</td><td>Folha, piso de quem não tem piso de categoria e pró-labore calculado pelo mínimo</td></tr>
        <tr><td>INSS no DAS do MEI (5% do mínimo)</td><td>R$ 87,15, mais R$ 1 de ICMS e/ou R$ 5 de ISS</td><td>Custo fixo mensal</td></tr>
        <tr><td>Teto de faturamento do MEI</td><td>R$ 110 mil no ano</td><td>Cenário otimista e decisão de migrar de regime</td></tr>
        <tr><td>Empregados do MEI</td><td>Até 2</td><td>Plano de contratação</td></tr>
      </tbody>
    </table>
    <p>O valor do DAS é uma conta nossa com a <a href="https://www8.receita.fazenda.gov.br/simplesnacional/noticias/NoticiaCompleta.aspx?id=c3b2044c-ff97-432a-b33c-ecf2a3df6dc3" target="_blank" rel="noopener noreferrer">regra de 5% que a Receita aplicou em 2026</a>, então confira na primeira guia do ano. O teto e o segundo empregado vêm da <a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm" target="_blank" rel="noopener noreferrer">Lei Complementar nº 238/2026</a>, e quem abrir o MEI durante 2027 tem limite proporcional de R$ 9.166,67 por mês de atividade. Para cada empregado que ganha o mínimo, são R$ 122 a mais por mês antes de 13º, férias e encargos.</p>

    <h2>Dá tempo de planejar em dezembro?</h2>
    <p>Dá, desde que o plano seja curto. Em janeiro, o dono de negócio costuma estar cansado e ocupado com as vendas de início de ano, então vale fechar agora o diagnóstico e as metas e deixar para a primeira semana do ano só o ajuste com os números de dezembro. Segundo o <a href="https://www.sebrae-sc.com.br/blog/planejamento-estrategico-pequenas-empresas" target="_blank" rel="noopener noreferrer">blog do Sebrae de Santa Catarina</a>, o planejamento estratégico ajuda a consolidar e a crescer o negócio, definindo metas, ações e pontos fortes e fracos.</p>
    <p>O planejamento não precisa ser um documento de 40 páginas. Para quem trabalha sozinho ou com uma equipe pequena, duas páginas bastam: onde estou, para onde vou, quanto vou gastar e quando vou conferir. Se o seu negócio ainda está no começo, o <a href="/artigos/plano-de-negocios-com-ia-canvas-passo-a-passo">plano de negócios com IA em formato canvas</a> é um bom ponto de partida antes deste roteiro anual.</p>

    <h2>Passo 1: diagnóstico de 2026 com números reais</h2>
    <p>O blog do Sebrae-SC sugere avaliar a situação atual com dados como demonstrativo de resultado, fluxo de caixa e pesquisa de mercado. Para um pequeno negócio, o mínimo é reunir seis números dos últimos 12 meses:</p>
    <ul class="checklist">
      <li>Faturamento mensal e total do ano.</li>
      <li>Custos fixos mensais (aluguel, internet, sistemas, pró-labore).</li>
      <li>Custos variáveis por venda (insumos, frete, taxas de pagamento).</li>
      <li>Lucro que sobrou, depois de pagar a si mesmo.</li>
      <li>Número de clientes ativos e quantos voltaram a comprar.</li>
      <li>Os três produtos ou serviços que mais deram lucro, não só os que mais venderam.</li>
    </ul>
    <p>Se você não tem esses dados organizados, comece pelo guia de <a href="/artigos/fluxo-de-caixa-com-ia-guia-pequenos-negocios">fluxo de caixa com IA</a> e por um <a href="/artigos/dashboard-para-pequeno-negocio-com-ia-servico-pacotes-e-entrega">painel simples de números</a>. O guia de <a href="/artigos/ponto-de-equilibrio-com-ia-quanto-vender-para-nao-ter-prejuizo">ponto de equilíbrio</a> mostra quanto é preciso vender só para empatar.</p>

    <h2>Passo 2: forças, fraquezas, oportunidades e ameaças</h2>
    <p>A análise SWOT, que em português vira FOFA, mapeia forças e fraquezas (internas) e oportunidades e ameaças (externas). O <a href="https://sebraepr.com.br/comunidade/artigo/gestao-estrategica-para-empreendedores-aprenda-a-planejar,-definir-metas-e-alcancar-melhores-resultados-no-seu-negocio" target="_blank" rel="noopener noreferrer">artigo do Sebrae do Paraná sobre gestão estratégica</a> usa a matriz para avaliar pontos fortes e desafios externos. A IA ajuda a organizar suas anotações e a provocar perguntas, mas só você sabe a realidade do negócio. Um prompt útil:</p>
    <pre><code>Sou dono de uma confeitaria com 2 funcionários. Em 2026 faturei cerca de R$ 144 mil, vendo por WhatsApp e Instagram, e 40% dos clientes voltaram a comprar. Monte uma matriz SWOT com 4 itens em cada quadrante, só com o que eu informei, e depois liste 3 perguntas que eu deveria responder antes de definir metas para 2027.</code></pre>
    <p>Observe o detalhe: o prompt manda a IA usar só o que foi informado. Sem isso, ela preenche lacunas com generalidades. Para olhar o mercado de fora, o guia de <a href="/artigos/como-usar-ia-para-monitorar-concorrencia-tomar-decisoes-melhores">monitorar concorrência com IA</a> traz um método. Se a sua equipe é pequena, vale ler também <a href="/artigos/como-times-pequenos-competem-com-grandes-empresas-usando-ia">como times pequenos competem com grandes</a>.</p>

    <h2>Passo 3: no máximo três metas SMART</h2>
    <p>O texto do Sebrae-PR explica que metas SMART são específicas, mensuráveis, alcançáveis, relevantes e com prazo definido, e alerta que dizer apenas "quero crescer" não orienta nenhuma ação. A regra prática é limitar a três metas, porque quem persegue dez não termina nenhuma. Exemplos para a mesma confeitaria:</p>
    <table>
      <thead>
        <tr><th>Meta vaga</th><th>Meta SMART</th></tr>
      </thead>
      <tbody>
        <tr><td>Vender mais</td><td>Passar de R$ 12 mil para R$ 14,4 mil de faturamento mensal médio até dezembro de 2027</td></tr>
        <tr><td>Fidelizar clientes</td><td>Subir de 40% para 50% a taxa de clientes que compram de novo em 6 meses</td></tr>
        <tr><td>Organizar o financeiro</td><td>Fechar o caixa de cada mês até o dia 5 do mês seguinte, em todos os meses de 2027</td></tr>
      </tbody>
    </table>
    <p>Os números são ilustrativos, para mostrar o formato, e não promessa de resultado. Se uma das metas é reter clientes, o guia de <a href="/artigos/como-usar-ia-para-reduzir-cancelamento-de-clientes">como reduzir cancelamento de clientes</a> e o de <a href="/artigos/pesquisa-de-satisfacao-com-ia-analisar-respostas-de-clientes">pesquisa de satisfação</a> dão ações concretas.</p>

    <h2>Passo 4: orçamento em três cenários</h2>
    <p>Orçamento é a meta traduzida em reais. Em vez de apostar em um único número, monte três cenários: conservador, base e otimista. Com o exemplo da confeitaria, com custo variável de 40% sobre a venda e custos fixos de R$ 4.500 por mês, a conta fica assim:</p>
    <table>
      <thead>
        <tr><th>Cenário</th><th>Faturamento mensal</th><th>Margem após custo variável (60%)</th><th>Sobra após custos fixos</th></tr>
      </thead>
      <tbody>
        <tr><td>Conservador (+10%)</td><td>R$ 13.200</td><td>R$ 7.920</td><td>R$ 3.420</td></tr>
        <tr><td>Base (+20%)</td><td>R$ 14.400</td><td>R$ 8.640</td><td>R$ 4.140</td></tr>
        <tr><td>Otimista (+30%)</td><td>R$ 15.600</td><td>R$ 9.360</td><td>R$ 4.860</td></tr>
      </tbody>
    </table>
    <p>Planeje os gastos pelo cenário conservador e trate o que vier acima como bônus. Para estimar vendas futuras e simular, o guia de <a href="/artigos/como-fazer-previsao-de-vendas-planejamento-financeiro-com-ia">previsão de vendas com IA</a> mostra como pedir à IA uma projeção sem inventar dados. Dois cuidados: inclua o impacto de impostos e da <a href="/artigos/reforma-tributaria-2026-pequeno-negocio-nota-fiscal-e-organizacao-com-ia">reforma tributária</a>, e confira se o faturamento projetado ainda cabe no <a href="/artigos/limite-de-faturamento-do-mei-como-controlar-mes-a-mes">limite de faturamento do MEI</a>. Se ultrapassar, veja quando <a href="/artigos/de-mei-para-microempresa-quando-migrar-simples-nacional-e-contador">migrar para microempresa</a>.</p>

    <h2>Passo 5: calendário de ações e de revisões</h2>
    <p>O blog do Sebrae-SC recomenda montar um cronograma com prazos viáveis e definir quando as ações serão avaliadas. Na prática, um calendário anual simples tem uma linha por trimestre:</p>
    <ul>
      <li><strong>Janeiro a março:</strong> organizar caixa, ajustar preços e lançar a ação principal da meta 1.</li>
      <li><strong>Abril a junho:</strong> primeira revisão, com comparação entre o realizado e o cenário base.</li>
      <li><strong>Julho a setembro:</strong> reforçar o que funcionou e cortar o que não funcionou.</li>
      <li><strong>Outubro a dezembro:</strong> preparar a época de pico e o próximo ciclo de planejamento.</li>
    </ul>
    <h3>Feriados de 2027 que caem em dia útil</h3>
    <p>Marque os feriados antes de definir metas mensais, porque eles mudam o número de dias de venda ou de atendimento. Pelas leis <a href="https://www.planalto.gov.br/ccivil_03/leis/2002/l10607.htm" target="_blank" rel="noopener noreferrer">10.607/2002</a>, <a href="https://www.planalto.gov.br/ccivil_03/leis/l6802.htm" target="_blank" rel="noopener noreferrer">6.802/1980</a> e <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14759.htm" target="_blank" rel="noopener noreferrer">14.759/2023</a>, os nacionais de segunda a sexta são 1º de janeiro (sexta), 21 de abril (quarta), 7 de setembro (terça), 12 de outubro (terça), 2 de novembro (terça) e 15 de novembro (segunda).</p>
    <p>Em 2027, 1º de maio, 20 de novembro e 25 de dezembro caem no sábado, o que pesa para quem abre nesse dia. A Sexta-feira Santa (26 de março) depende de <a href="https://www.planalto.gov.br/ccivil_03/leis/l9093.htm" target="_blank" rel="noopener noreferrer">lei municipal</a>, e há ainda os feriados estaduais e da sua cidade. O Carnaval não está na lista nacional.</p>
    <p>Reserve 30 minutos por mês só para olhar os números, no mesmo dia. Para quem vende serviço ou produto digital, o <a href="/artigos/datas-comerciais-de-2027-para-freelancer-e-produto-digital-calendario-com-ia">calendário de datas comerciais de 2027</a> ajuda a marcar os picos do ano. Para as datas de pico, os guias de <a href="/artigos/black-friday-2026-desconto-sem-prejuizo-para-pequeno-negocio">Black Friday sem prejuízo</a> e de <a href="/artigos/natal-2026-como-planejar-estoque-promocoes-e-campanhas-com-ia-na-loja">Natal com IA na loja</a> entram como exemplos de ações trimestrais. Para o marketing do ano, use o roteiro de <a href="/artigos/como-usar-ia-para-planejar-marketing-de-pequena-empresa">planejar marketing com IA</a>.</p>

    <h2>Erros comuns no planejamento anual</h2>
    <ul class="checklist">
      <li>Definir metas sem olhar o histórico, só com base em desejo.</li>
      <li>Colocar mais de três metas e não acompanhar nenhuma.</li>
      <li>Esquecer o pró-labore e os impostos no orçamento.</li>
      <li>Aceitar a análise da IA sem conferir com a realidade do negócio.</li>
      <li>Nunca revisar o plano. O Sebrae-PR recomenda acompanhar os indicadores com frequência para corrigir o rumo a tempo.</li>
      <li>Não documentar como se faz o trabalho: veja o guia de <a href="/artigos/procedimento-operacional-padrao-com-ia-como-documentar-processos">procedimento operacional padrão</a>.</li>
    </ul>

    <h2>Fechando o plano e começando em janeiro</h2>
    <p>Com o diagnóstico, as três metas, o orçamento em cenários e o calendário, seu planejamento cabe em duas páginas. Imprima ou salve onde você abre toda semana, e agende a primeira revisão agora, antes de fechar este artigo. O plano não precisa estar perfeito: precisa ser revisado.</p>
    <p>Continue explorando a categoria <a href="/categoria/negocios">Negócios com IA</a> e, se quiser reduzir custos antes de fechar o orçamento, leia <a href="/artigos/como-usar-ia-para-reduzir-custos-operacionais-pequenos-negocios">como reduzir custos operacionais com IA</a>.</p>
  `,
  faq: [
    {
      question: "Quando devo fazer o planejamento do ano do meu negócio?",
      answer:
        "O ideal é entre outubro e dezembro, enquanto os números de 2026 estão frescos e ainda há tempo de testar hipóteses. Fazer em janeiro funciona, mas disputa tempo com as vendas do início do ano. O importante é terminar antes da primeira semana útil.",
    },
    {
      question: "A IA consegue fazer o planejamento por mim?",
      answer:
        "Ela ajuda a organizar dados, montar a matriz SWOT, propor perguntas e simular cenários, mas não conhece seu mercado nem seus números reais. Entregue dados verdadeiros, peça para não inventar informações e revise tudo antes de tomar decisões.",
    },
    {
      question: "Quantas metas um pequeno negócio deve ter?",
      answer:
        "Até três metas SMART costumam ser suficientes. Metas demais dispersam o tempo e dificultam o acompanhamento. Cada uma deve ser específica, mensurável, alcançável, relevante e ter prazo, como no exemplo de aumentar o faturamento em um percentual até dezembro.",
    },
    {
      question: "O que é análise SWOT?",
      answer:
        "É uma matriz que lista forças e fraquezas internas do negócio e oportunidades e ameaças do mercado. Em português aparece como FOFA. Segundo o Sebrae do Paraná, ela ajuda a avaliar pontos fortes e os desafios externos antes de definir metas.",
    },
    {
      question: "Com que frequência devo revisar o planejamento?",
      answer:
        "Uma revisão curta por mês e uma análise mais profunda por trimestre funcionam bem para pequenos negócios. O Sebrae recomenda acompanhar indicadores com frequência para identificar falhas cedo e corrigir o rumo, em vez de esperar o fim do ano.",
    },
  ],
};
