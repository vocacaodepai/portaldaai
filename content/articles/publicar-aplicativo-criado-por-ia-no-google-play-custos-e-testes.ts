import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "publicar-aplicativo-criado-por-ia-no-google-play-custos-e-testes",
  title: "Publicar app feito com IA na Google Play: custos e testes",
  seoTitle: "Publicar app feito com IA na Google Play: custos e testes",
  excerpt:
    "Publicar app feito com IA na Google Play: taxa de US$ 25, teste com 12 pessoas por 14 dias, regras da loja e quanto sobra de cada venda em reais.",
  metaDescription:
    "Veja como publicar app feito com IA na Google Play: custo da conta, teste fechado com 12 pessoas, regras da loja, taxa de 15% e exemplo em reais.",
  category: "monetizacao",
  articleSubcategory: "produtos-digitais",
  date: "2026-12-01",
  readTime: 9,
  imageQuery: "smartphone app development desk",
  seed: 2616,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "A conta de desenvolvedor do Google Play custa US$ 25 uma única vez, e o Google AI Studio envia o app só para o teste interno, que não substitui o teste fechado exigido de contas pessoais novas.",
    "Contas pessoais criadas depois de 13 de novembro de 2023 precisam de pelo menos 12 testadores inscritos no teste fechado por 14 dias seguidos antes de pedir a publicação.",
    "App disponibilizado de graça não pode virar pago depois, então a forma de cobrar precisa ser decidida antes do lançamento, junto com a inscrição na taxa de serviço de 15%.",
  ],
  content: `
    <p>Publicar app feito com IA na Google Play é possível para quem não programa, mas gerar o aplicativo é só a primeira parte. Antes de cobrar o primeiro real, você precisa de conta de desenvolvedor, identidade confirmada, teste com pessoas de verdade e um app que cumpra as regras da loja.</p>

    <p>Este guia segue a ordem do processo, do cadastro à conta do que sobra por venda, com base em páginas oficiais conferidas em 01/12/2026. É um roteiro de documentação, não um relato de publicação feita por nós.</p>

    <h2>Dá para publicar app feito com IA na Google Play?</h2>

    <p>Sim, desde que ele passe pelas mesmas exigências de qualquer outro aplicativo. O <a href="https://aistudio.google.com/docs/aistudio-android?hl=pt-br" target="_blank" rel="noopener noreferrer">guia oficial do Google AI Studio para Android</a> descreve o caminho: você escolhe a plataforma Android, escreve o que o app deve fazer e o agente gera um projeto nativo em Kotlin e Jetpack Compose, com um emulador no navegador para conferir o resultado.</p>

    <p>Segundo o mesmo guia, o app não tem servidor próprio e vale só para celular e tablet. Dá para ligar serviços do Firebase para login, banco de dados e chamadas ao Gemini, o que pede configuração extra.</p>

    <p>Isso favorece ferramentas pequenas e de uso claro: controle de encomendas, calculadora de orçamento, lista de visitas de um prestador de serviço. Se a ideia depende de painel na internet e vários usuários trocando dados, compare antes com o caminho do <a href="/artigos/micro-saas-com-ia-ganhar-dinheiro-sem-programar">micro-SaaS criado com ajuda de IA</a>. Quem nunca montou nada pode começar pelos <a href="/artigos/gemini-canvas-como-criar-documentos-apps-e-slides">protótipos no Gemini Canvas</a> para amadurecer a ideia.</p>

    <h2>Quanto custa e o que preparar antes</h2>

    <p>A taxa de inscrição no Play Console é de US$ 25, paga uma única vez com cartão de crédito ou débito (cartão pré-pago não é aceito). Pela <a href="https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados?formato=json&amp;dataInicial=30/11/2026&amp;dataFinal=30/11/2026" target="_blank" rel="noopener noreferrer">cotação de venda do dólar no Banco Central em 30/11/2026</a>, de R$ 5,5501, isso dá R$ 138,75, sem contar o IOF e o câmbio aplicado pelo seu cartão.</p>

    <p>Antes de pagar, separe tudo o que o cadastro pode pedir. Informações inválidas podem derrubar a solicitação, e a Ajuda do Play Console avisa que nesse caso a taxa não é devolvida.</p>

    <ul class="checklist">
      <li>Idade mínima de 18 anos e uma Conta do Google ativa.</li>
      <li>Documento de identidade válido e cartão de crédito no seu nome civil, que podem ser solicitados.</li>
      <li>Um celular ou tablet Android físico, sem root, com Android 10 ou mais novo, para a verificação exigida de contas pessoais novas.</li>
      <li>Tipo de conta escolhido: pessoal ou de organização.</li>
      <li>Uma página com a política de privacidade do app.</li>
      <li>Pelo menos 12 pessoas dispostas a testar por duas semanas, com folga para desistências.</li>
    </ul>

    <p>Sobre o tipo de conta, as duas permitem ganhar dinheiro. O Google orienta a conta pessoal para uso individual, como estudo e hobby, e a de organização para empresas e atividades comerciais ou profissionais. A de organização pede um número D-U-N-S, que pode ser solicitado sem custo à Dun &amp; Bradstreet.</p>

    <p>Há ainda a verificação de desenvolvedor Android, em vigor no Brasil desde 30 de setembro de 2026. De acordo com a página oficial do programa, quem distribui pelo Google Play é registrado automaticamente, mas precisa confirmar a identidade como pessoa física ou jurídica.</p>

    <h2>Do pedido em texto ao teste interno</h2>

    <p>No AI Studio, o roteiro documentado tem cinco passos:</p>

    <ol>
      <li>Abra o modo Build e selecione Android no seletor de plataforma.</li>
      <li>Descreva o app com telas, dados guardados e o que ele não deve fazer.</li>
      <li>Confira no emulador e peça um ajuste por vez no chat.</li>
      <li>Instale em um aparelho real por cabo USB, com a depuração USB ativada.</li>
      <li>Em Settings, depois Publish, escolha Publish to Play Store e entre com a conta de desenvolvedor.</li>
    </ol>

    <p>Um pedido inicial detalhado evita muitas rodadas de correção. Adapte este modelo ao seu caso:</p>

    <pre><code>Crie um app Android chamado Encomendas da Semana para quem faz bolos e marmitas em casa.
Tela 1: lista de pedidos por data de entrega, com cliente, item, valor, sinal pago e saldo a receber.
Tela 2: cadastrar, editar e excluir pedido, pedindo confirmação antes de excluir.
Tela 3: resumo do mês com total vendido, total recebido e total a receber.
Guarde os dados só no aparelho, sem login e sem internet.
Use português do Brasil, valores em reais e datas no formato dd/mm/aaaa.
Não peça permissões que o app não usa. Mostre uma mensagem clara quando a lista estiver vazia.</code></pre>

    <p>O emulador deixa de fora câmera, NFC, Bluetooth e serviços do Google Play, e simula a localização. Além disso, o envio pelo AI Studio para no teste interno, com até 100 testadores, e a produção é gerenciada no Play Console. Não confunda esse envio com os <a href="/noticias/google-play-apps-privados-vibe-coding">apps privados criados por vibe coding</a>, anunciados em outubro para uso do próprio criador e, de início, só nos Estados Unidos.</p>

    <h2>O teste fechado com 12 pessoas por 14 dias</h2>

    <p>Aqui está o ponto que mais atrasa o lançamento. Pelos <a href="https://support.google.com/googleplay/android-developer/answer/14151465?hl=pt-BR" target="_blank" rel="noopener noreferrer">requisitos de teste para contas pessoais</a>, quem criou a conta depois de 13 de novembro de 2023 precisa manter um teste fechado com pelo menos 12 testadores inscritos por 14 dias consecutivos. Só então é possível pedir acesso à produção, respondendo a perguntas sobre o app e o teste.</p>

    <table>
      <thead>
        <tr><th>Faixa</th><th>Para que serve</th><th>Libera a produção?</th></tr>
      </thead>
      <tbody>
        <tr><td>Teste interno</td><td>Mandar versões rápido para poucas pessoas de confiança</td><td>Não, é opcional</td></tr>
        <tr><td>Teste fechado</td><td>Corrigir o app com um grupo que você controla</td><td>Sim, é o exigido</td></tr>
        <tr><td>Teste aberto</td><td>Receber feedback de qualquer interessado</td><td>Só fica disponível depois do acesso à produção</td></tr>
        <tr><td>Produção</td><td>Disponibilizar o app na loja</td><td>É o destino final</td></tr>
      </tbody>
    </table>

    <p>Na prática, se 12 pessoas entrarem no teste fechado em 07/12/2026 e nenhuma sair, os 14 dias se completam por volta de 21/12/2026. Convide algumas a mais e escolha gente parecida com quem vai usar. Para o app de encomendas, confeiteiras e marmiteiras, como as que organizam <a href="/artigos/encomendas-de-natal-feitas-em-casa-cardapio-preco-prazo-e-pedido-com-ia">pedidos de Natal feitos em casa</a>, ajudam mais do que um amigo que nunca vendeu nada.</p>

    <pre><code>Crie um roteiro de teste de 14 dias para um app Android de controle de encomendas.
Os testadores não são técnicos. Liste uma tarefa curta por dia, com o que fazer e o resultado esperado.
Inclua erros de digitação, valor zerado, data passada, celular sem internet e fechar o app no meio do cadastro.
No fim, escreva um formulário com 5 perguntas sobre dificuldade, falhas e o que faria a pessoa pagar.</code></pre>

    <h2>Regras que barram app feito às pressas</h2>

    <p>A política de funcionalidade do Google Play não aceita app que trava, não carrega ou tem utilidade mínima, como um que só mostra texto ou abre PDF. Ou seja, empacotar uma apostila como aplicativo tende a esbarrar na regra. Nesse caso, vender o arquivo faz mais sentido, como no exemplo da <a href="/artigos/ficha-tecnica-de-receitas-planilha-para-confeiteiras-e-marmitarias-com-ia">planilha de ficha técnica para confeiteiras</a>.</p>

    <p>Se o próprio app gera conteúdo com IA, como um chatbot ou um criador de imagens, ele precisa ter um recurso para o usuário denunciar conteúdo ofensivo sem sair do aplicativo. Você responde pelo que é gerado e deve usar essas denúncias para ajustar os filtros.</p>

    <p>O formulário de Segurança dos dados vale para apps em teste fechado, aberto ou em produção, e pede link de política de privacidade mesmo quando nada é coletado. Já a venda de recursos ou conteúdo digital dentro do app precisa passar pelo sistema de faturamento do Google Play, salvo exceções previstas na política. Fora delas e dos programas de países elegíveis, não é permitido levar o usuário a um pagamento por fora, como um Pix, para liberar função.</p>

    <p>Antes de enviar, teste cada tela e conheça os riscos do <a href="/artigos/vibe-coding-para-nao-programadores-carreira-e-riscos">vibe coding para quem não programa</a>.</p>

    <h2>Quanto sobra por venda: exemplo em reais</h2>

    <p>Para o Brasil, a <a href="https://support.google.com/googleplay/android-developer/answer/112622?hl=pt-BR" target="_blank" rel="noopener noreferrer">página de taxas de serviço do Google Play</a> informa, na verificação de 01/12/2026, 15% sobre o primeiro US$ 1 milhão de receita anual para desenvolvedores inscritos nesse nível, e 15% em assinaturas com renovação automática. A mesma página mostra taxas novas já aplicadas em outros mercados e ainda a lançar no restante do mundo, então confira a tabela antes de definir o preço.</p>

    <div class="callout-box callout-tip"><span class="callout-label">Faça a inscrição na taxa de 15%</span><p>A inscrição é feita no Play Console: crie um perfil para pagamentos, forme o grupo de contas (mesmo com uma só) e aceite os termos do programa. A taxa reduzida vale a partir da conclusão da inscrição.</p></div>

    <p>Imagine o app de encomendas vendido como app pago por R$ 9,90, preço hipotético. Descontados só os 15%, ficam R$ 8,415 por venda, antes de impostos. Nesse formato, a cobrança é feita pela própria loja no download.</p>

    <table>
      <thead>
        <tr><th>Vendas no mês</th><th>Valor bruto</th><th>Taxa de 15%</th><th>Antes de impostos</th></tr>
      </thead>
      <tbody>
        <tr><td>10</td><td>R$ 99,00</td><td>R$ 14,85</td><td>R$ 84,15</td></tr>
        <tr><td>50</td><td>R$ 495,00</td><td>R$ 74,25</td><td>R$ 420,75</td></tr>
        <tr><td>200</td><td>R$ 1.980,00</td><td>R$ 297,00</td><td>R$ 1.683,00</td></tr>
      </tbody>
    </table>

    <p>Pela conta acima, são necessárias 17 vendas para cobrir os R$ 138,75 da inscrição. Os cenários não são previsão: as vendas dependem de divulgação, avaliações e utilidade real. Para formar o preço, vale entender <a href="/artigos/markup-ou-margem-qual-usar-para-formar-preco-no-pequeno-negocio">a diferença entre markup e margem</a> e comparar com o que <a href="/artigos/produto-digital-na-hotmart-quanto-sobra-depois-das-taxas">sobra em um produto digital na Hotmart</a>.</p>

    <div class="callout-box callout-warn"><span class="callout-label">Decida antes de lançar</span><p>Um app pago pode passar a ser gratuito, mas o contrário não: depois de disponibilizado sem custo, ele não volta a ser pago. Seria preciso criar outro app, com novo nome de pacote.</p></div>

    <p>Sobre o dinheiro: novas contas brasileiras usam o real como moeda padrão, e receber em reais exige conta bancária no Brasil. As vendas de um mês são pagas por volta do dia 15 do mês seguinte, com mínimo de US$ 1 para quem recebe em moeda local. O comprador de um app tem duas horas para cancelar a compra. Combine com um contador como declarar essa receita antes do primeiro repasse.</p>

    <h2>Erros comuns de quem publica o primeiro app</h2>

    <ul>
      <li><strong>Contar o teste interno como teste fechado:</strong> o envio pelo AI Studio não cumpre os 14 dias exigidos.</li>
      <li><strong>Convidar exatamente 12 pessoas:</strong> uma desistência já deixa o grupo abaixo do mínimo.</li>
      <li><strong>Colocar chave de API dentro do app:</strong> para chamar o Gemini, o guia do AI Studio indica o Firebase AI Logic, sem chave bruta no pacote.</li>
      <li><strong>Publicar de graça e querer cobrar depois:</strong> a loja não permite essa troca.</li>
      <li><strong>Declarar que não coleta dados sem conferir:</strong> bibliotecas de terceiros também entram na declaração.</li>    </ul>

    <p>Use este pedido para escrever a ficha da loja sem exagero:</p>

    <pre><code>Escreva a descrição curta e a descrição completa de um app Android para a Google Play.
Funções que existem: [liste apenas o que você testou no celular].
O que o app não faz: [liste os limites].
Não invente avaliações, número de usuários, prêmios nem promessa de ganho. Use português simples.</code></pre>

    <p>Comece pequeno: escolha um problema que você conhece, converse com quem sente essa dor e só então pague a inscrição. Um app costuma ser uma aposta mais trabalhosa que <a href="/artigos/vender-planilhas-prontas-feitas-com-ia-nichos-preco-protecao-e-direito-autoral">vender planilhas prontas</a>, portanto não conte com esse dinheiro no orçamento do mês, e quem já vive de renda que oscila deve cuidar antes da <a href="/artigos/reserva-de-emergencia-para-quem-tem-renda-variavel-orcamento-com-ia-e-inss">reserva de emergência</a>. Para comparar outros caminhos, veja as <a href="/artigos/10-formas-de-ganhar-dinheiro-com-inteligencia-artificial">formas de ganhar dinheiro com inteligência artificial</a>.</p>
  `,
  faq: [
    {
      question: "Quanto custa publicar um app na Google Play?",
      answer:
        "A inscrição de desenvolvedor custa US$ 25 e é paga uma única vez, com cartão de crédito ou débito. Pela cotação do Banco Central de 30/11/2026, são R$ 138,75 antes de IOF e do câmbio do cartão. Nas vendas, a loja ainda desconta a taxa de serviço aplicável.",
    },
    {
      question: "O Google AI Studio publica o app direto na loja?",
      answer:
        "Não para o público. Segundo o guia oficial, o AI Studio assina o aplicativo e envia somente para a faixa de teste interno, com até 100 testadores. O teste fechado, o pedido de acesso à produção e o lançamento são feitos no Play Console.",
    },
    {
      question: "Preciso mesmo de 12 testadores?",
      answer:
        "Precisa se a sua conta de desenvolvedor é pessoal e foi criada depois de 13 de novembro de 2023. São pelo menos 12 testadores inscritos em um teste fechado durante 14 dias consecutivos. Depois disso, você solicita o acesso à produção e responde às perguntas do Google.",
    },
    {
      question: "Posso lançar o app de graça e cobrar depois?",
      answer:
        "Não como app pago: depois de disponibilizado sem custo, o mesmo aplicativo não pode virar pago, e seria necessário criar outro com novo nome de pacote. Vender recursos dentro do app é outro formato, que usa o faturamento do Google Play e exige implementação e testes.",
    },
    {
      question: "Quando o Google paga as vendas do app?",
      answer:
        "Os pedidos processados em um mês são pagos por volta do dia 15 do mês seguinte, e o banco pode levar alguns dias para creditar. Quem recebe em moeda local precisa ter saldo mínimo de US$ 1. Para receber em reais, a conta bancária deve ser do Brasil.",
    },
  ],
};
