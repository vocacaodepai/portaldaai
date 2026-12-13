import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "carne-leao-youtube-adsense-como-declarar-ganhos",
  title: "Carnê-Leão do YouTube e AdSense: como calcular o imposto",
  seoTitle: "Carnê-Leão do YouTube e AdSense: como calcular",
  excerpt:
    "Carnê-Leão do YouTube e AdSense: veja quando pagar, como converter o dólar, o que os EUA podem reter e calcule um exemplo antes de gerar o DARF.",
  metaDescription:
    "Entenda o carnê-leão para ganhos do YouTube e AdSense: conversão do dólar, tabela de 2026, retenção dos EUA, prazo do DARF e exemplo com números.",
  category: "monetizacao",
  articleSubcategory: "conteudo-e-midia",
  date: "2026-12-13",
  readTime: 7,
  imageQuery: "calculator laptop tax documents",
  seed: 2413,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "Dinheiro recebido do exterior por quem mora no Brasil entra no carnê-leão, pago até o último dia útil do mês seguinte.",
    "O dólar é convertido pela cotação de compra do Banco Central do último dia útil da primeira quinzena do mês anterior.",
    "A retenção dos Estados Unidos depende do formulário fiscal enviado no AdSense e não substitui a apuração no Brasil.",
  ],
  content: `
    <p>O carnê-leão do YouTube e do AdSense entra em cena quando você mora no Brasil e o dinheiro vem de fora do país. Você soma o que recebeu no mês, converte para reais, aplica a tabela mensal e paga o DARF até o último dia útil do mês seguinte.</p>
    <p>Este guia serve para quem já recebe por vídeos, blog ou música e nunca separou o imposto. Ele usa páginas da Receita Federal e da ajuda do YouTube, faz uma conta completa com a cotação de novembro e mostra onde a regra não está clara. Não substitui um contador.</p>

    <h2>O que é o carnê-leão e quem recebe do YouTube precisa pagar?</h2>
    <p>Carnê-leão é o imposto de renda mensal da pessoa física residente no Brasil sobre o que ela recebe de outra pessoa física ou do exterior. Salário com imposto já retido na fonte fica fora dessa conta, conforme a <a href="https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/carne-leao/rendimentos" rel="noopener noreferrer" target="_blank">página de rendimentos da Receita</a>.</p>
    <p>Para o criador, o ponto decisivo é quem paga. Abra o comprovante da remessa no banco e veja o nome e o país do remetente. Se o pagamento veio do exterior, ele entra no carnê-leão. Se veio de uma empresa brasileira, como pode acontecer em uma publicidade fechada direto com a marca, o tratamento é outro e a empresa costuma ter obrigações próprias.</p>
    <p>Isso vale para receitas de origens diferentes: anúncios de um <a href="/artigos/canal-dark-no-youtube-com-ia-regras-de-monetizacao-e-riscos">canal sem rosto</a>, ganhos com <a href="/artigos/como-ganhar-dinheiro-criando-videos-curtos-com-ia">vídeos curtos</a>, AdSense de um <a href="/artigos/blog-com-ia-e-adsense-o-que-o-google-permite-e-proibe">blog</a> ou royalties de <a href="/artigos/musica-com-ia-monetizar-no-spotify-e-youtube-regras-e-riscos">música publicada em streaming</a>. Comissão de <a href="/artigos/programa-de-afiliados-do-youtube-shopping-no-brasil-requisitos-comissao-e-ia">afiliados do YouTube Shopping</a> também pede a mesma pergunta: quem está pagando? Para quem vende serviço a clientes de fora, o guia de <a href="/artigos/trabalho-remoto-em-dolar-com-ia-candidatura-contrato-e-carne-leao">trabalho remoto em dólar</a> trata de contrato e candidatura.</p>

    <h2>Como converter o pagamento em dólar para reais</h2>
    <p>A Receita não usa a cotação do dia em que o dinheiro caiu na sua conta. O valor em dólar é convertido pela cotação de compra do Banco Central fixada para o último dia útil da primeira quinzena do mês anterior ao do recebimento. Moeda diferente do dólar é primeiro convertida para dólar.</p>
    <p>Para quem recebe em dezembro de 2026, a data de referência é 13 de novembro. A cotação PTAX de compra desse dia, consultada no serviço do Banco Central, foi de R$ 5,6512. Todo recebimento em dólar de dezembro usa esse mesmo número.</p>
    <p>O valor que o banco creditou costuma ser diferente, porque leva câmbio do dia e tarifas. Guarde os dois: o do extrato, para o seu caixa, e o da regra da Receita, para o imposto.</p>

    <h2>Exemplo: quanto dá o imposto de US$ 1.500 recebidos em dezembro</h2>
    <p>Imagine que a Renata receba US$ 1.500 de fora em dezembro de 2026, sem outra renda que entre no carnê-leão, sem deduções e sem imposto pago no exterior. A conta usa a <a href="https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026" rel="noopener noreferrer" target="_blank">tabela mensal de 2026</a>.</p>
    <table>
      <thead>
        <tr><th>Passo</th><th>Conta</th><th>Resultado</th></tr>
      </thead>
      <tbody>
        <tr><td>Converter</td><td>US$ 1.500 x R$ 5,6512</td><td>R$ 8.476,80</td></tr>
        <tr><td>Aplicar a alíquota da faixa</td><td>R$ 8.476,80 x 27,5%</td><td>R$ 2.331,12</td></tr>
        <tr><td>Tirar a parcela a deduzir</td><td>R$ 2.331,12 menos R$ 908,73</td><td>R$ 1.422,39</td></tr>
        <tr><td>Prazo</td><td>Último dia útil de janeiro</td><td>29 de janeiro de 2027</td></tr>
      </tbody>
    </table>
    <p>Escolhemos um valor acima de R$ 7.350 de propósito. A partir daí não existe a redução criada pela Lei 15.270, de 2025, e a conta fica sem essa variável. A tabela também traz um desconto simplificado mensal de R$ 607,20, mas as páginas do carnê-leão que consultamos não dizem se ele vale aqui. Por isso o exemplo não o aplica.</p>
    <p>Com US$ 300 no mês, a base seria R$ 1.695,36, abaixo do limite de isenção de R$ 2.428,80. Só lembre que a soma é mensal: um freela pago por pessoa física no mesmo mês entra junto.</p>
    <div class="callout-box callout-warn"><span class="callout-label">Faixa do meio</span><p>Entre R$ 2.428,81 e R$ 7.350 no mês, a Lei 15.270 prevê redução do imposto (até zerar a cobrança para rendimentos de até R$ 5.000). As páginas do carnê-leão não citam essa redução, então confira o valor calculado na tela do programa antes de pagar.</p></div>

    <h2>A retenção dos Estados Unidos no AdSense</h2>
    <p>Os Estados Unidos cobram imposto na fonte sobre parte do que o YouTube paga. Segundo a <a href="https://support.google.com/youtube/answer/10391362?hl=pt-BR" rel="noopener noreferrer" target="_blank">ajuda do YouTube sobre impostos nos EUA</a>, todo criador deve enviar o formulário fiscal, mesmo morando fora, e a página pede o envio até 10 de dezembro de cada ano.</p>
    <p>Sem o formulário, uma conta individual pode ter retenção de até 24% dos ganhos no mundo todo. Com ele, a retenção de quem mora fora fica entre 0% e 30% e incide só sobre a receita gerada por espectadores nos Estados Unidos. Sem acordo fiscal, o exemplo da própria página usa 30% sobre essa parte.</p>
    <p>Para conferir a sua situação, abra o AdSense e siga Pagamentos, Informações de pagamento, Gerenciar configurações, Perfil para pagamentos e Informações fiscais dos Estados Unidos. A alíquota aplicada aparece ali, e o total retido aparece no relatório de cada pagamento.</p>
    <p>Quem tem público estrangeiro, por exemplo com <a href="/artigos/dublagem-automatica-do-youtube-ativar-revisar-e-oferecer-como-servico">dublagem automática</a>, tem um motivo a mais para olhar esse campo todo mês.</p>

    <h2>Dá para abater no Brasil o imposto pago lá fora?</h2>
    <p>Em parte dos casos, sim. O programa do carnê-leão tem um campo para imposto pago no exterior, com limite: você só compensa até o quanto aquele rendimento de fora aumentou o imposto brasileiro. A página de rendimentos também informa que não é preciso provar reciprocidade para os Estados Unidos.</p>
    <p>O que não encontramos foi um texto da Receita falando especificamente da retenção do Google sobre o YouTube. Antes de abater, leve o relatório de pagamentos a um contador e peça a confirmação. Abater errado gera diferença a pagar com multa.</p>

    <h2>Passo a passo para pagar sem se perder</h2>
    <ol>
      <li>No começo do mês, baixe o relatório de pagamentos do AdSense e o comprovante de cada remessa.</li>
      <li>Some só o que entra no carnê-leão: valores do exterior e pagamentos de pessoas físicas pelo seu trabalho.</li>
      <li>Acesse o e-CAC com a sua conta gov.br e abra o Carnê-Leão Web.</li>
      <li>Na configuração, marque que há rendimentos do exterior e lance cada recebimento.</li>
      <li>Gere o DARF, que sai com o <a href="https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/carne-leao/pagar" rel="noopener noreferrer" target="_blank">código 0190</a>, e pague até o último dia útil do mês seguinte.</li>
      <li>Guarde o recibo. Os dados do carnê-leão podem ser importados na declaração anual.</li>
    </ol>
    <p>Atraso custa 0,33% por dia, com teto de 20%, mais juros pela Selic. DARF abaixo de R$ 10 não é gerado, e o valor passa para o mês seguinte.</p>
    <p>Sobre despesas com equipamento e internet: o livro-caixa é restrito a trabalhador autônomo, leiloeiro e titular de cartório. Não assuma que o seu canal se encaixa sem orientação. Se o volume cresceu, compare com a opção de <a href="/artigos/abrir-mei-passo-a-passo-ocupacao-das-e-primeiros-meses-com-ia">abrir uma empresa</a>, verificando antes se há ocupação permitida para o que você faz.</p>

    <h2>Como usar IA para organizar os recebimentos</h2>
    <p>A IA ajuda a montar a planilha e a conferir a soma. Ela não decide enquadramento. Troque nomes e apague CPF, número de conta e códigos de operação antes de colar qualquer dado.</p>
    <pre><code>Monte uma planilha de recebimentos do exterior com as colunas: data do recebimento, origem, valor em dólar, cotação de referência, valor em reais, imposto retido fora em dólar e comprovante guardado (sim ou não).
A cotação de referência eu vou informar para cada mês. Não invente cotação nem busque na memória.
Crie as fórmulas para somar o total em reais por mês.</code></pre>
    <pre><code>Vou colar meus recebimentos de um mês, sem dados pessoais. Confira a soma, aponte linhas sem comprovante ou sem cotação e faça uma lista de dúvidas para eu levar ao contador. Não calcule imposto e não afirme o que é dedutível.</code></pre>

    <h2>Erros comuns de quem começa a receber de fora</h2>
    <ul>
      <li>Esperar a declaração anual para acertar tudo, quando o carnê-leão é mensal.</li>
      <li>Usar a cotação do extrato no lugar da cotação de referência.</li>
      <li>Lançar só o valor que sobrou depois da retenção e das tarifas sem perguntar ao contador qual é o valor bruto.</li>
      <li>Nunca abrir o formulário fiscal dos Estados Unidos no AdSense.</li>
      <li>Gastar tudo o que caiu na conta e procurar dinheiro na hora do DARF.</li>
    </ul>
    <p>Para o último item, separe o imposto no mesmo dia em que o pagamento cair. Renda de plataforma oscila, e uma <a href="/artigos/reserva-de-emergencia-para-quem-tem-renda-variavel-orcamento-com-ia-e-inss">reserva para renda variável</a> evita que um mês fraco vire atraso.</p>
    <p>Comece hoje pelo relatório do último pagamento: anote quem pagou, quanto e em que dia. Se quiser somar outra fonte de receita depois, veja o <a href="/artigos/ganhar-dinheiro-como-afiliado-usando-ia-guia-realista">guia de afiliados</a> e as <a href="/artigos/link-de-afiliado-e-publicidade-o-que-o-guia-do-conar-2026-muda-para-criadores-e-marcas">regras de publicidade do Conar</a>.</p>
  `,
  faq: [
    {
      question: "Quem ganha no YouTube precisa pagar carnê-leão?",
      answer:
        "Precisa olhar o carnê-leão quem mora no Brasil e recebe o pagamento de fora do país. O imposto só é cobrado quando a soma do mês passa do limite da tabela mensal. Confira o remetente no comprovante da remessa, porque pagamento de empresa brasileira segue outra regra.",
    },
    {
      question: "Qual cotação do dólar usar no carnê-leão?",
      answer:
        "A cotação de compra do Banco Central do último dia útil da primeira quinzena do mês anterior ao do recebimento. Para valores recebidos em dezembro de 2026, a data é 13 de novembro, com PTAX de compra de R$ 5,6512. Não use a taxa que o seu banco aplicou.",
    },
    {
      question: "Qual o prazo para pagar o DARF do carnê-leão?",
      answer:
        "O DARF vence no último dia útil do mês seguinte ao do recebimento, com o código 0190. O que foi recebido em dezembro de 2026 é pago até 29 de janeiro de 2027. Depois do prazo há multa de 0,33% por dia, limitada a 20%, além de juros.",
    },
    {
      question: "O imposto retido pelos Estados Unidos quita o imposto no Brasil?",
      answer:
        "Não quita automaticamente. A apuração no Brasil continua, e o programa do carnê-leão permite informar imposto pago no exterior com um limite de compensação. Como a Receita não trata especificamente da retenção do Google nas páginas consultadas, confirme com um contador antes de abater.",
    },
  ],
};
