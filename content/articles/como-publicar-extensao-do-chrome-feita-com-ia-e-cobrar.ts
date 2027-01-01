import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "como-publicar-extensao-do-chrome-feita-com-ia-e-cobrar",
  title: "Publicar extensão do Chrome feita com IA e cobrar por ela",
  seoTitle: "Publicar extensão do Chrome feita com IA e cobrar",
  excerpt: "Como publicar uma extensão do Chrome feita com IA: teste local, regras da loja, revisão e cobrança por fora, com exemplo de preço e prompts prontos.",
  metaDescription: "Publicar extensão do Chrome feita com IA exige conta de desenvolvedor, poucas permissões e cobrança por fora da loja. Veja o passo a passo e prompts.",
  category: "monetizacao",
  articleSubcategory: "produtos-digitais",
  date: "2027-01-01",
  readTime: 8,
  imageQuery: "laptop browser code desk",
  seed: 2735,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "Publicar extensão do Chrome exige conta de desenvolvedor com taxa única, verificação em duas etapas e uma função só, fácil de explicar.",
    "A Chrome Web Store não cobra mais pelo seu produto: o pagamento passa por um processador externo e o controle de licença fica com você.",
    "Chave de API de IA não pode ir dentro da extensão, porque qualquer pessoa consegue extrair o que está no código instalado.",
  ],
  content: `
    <p>Para publicar extensão do Chrome feita com IA, você cria a pasta com o arquivo manifest.json, testa no seu navegador, abre uma conta de desenvolvedor na Chrome Web Store, envia o pacote e espera a revisão. A cobrança fica por fora da loja, num processador de pagamento que você contrata.</p>
    <p>A IA ajuda bastante na parte do código, inclusive para quem está começando em <a href="/artigos/vibe-coding-para-nao-programadores-carreira-e-riscos">vibe coding sem saber programar</a>. Ela não responde pela sua extensão: quem assina as regras, o tratamento de dados e o suporte é você.</p>

    <h2>O que vale a pena transformar em extensão?</h2>
    <p>Boa extensão resolve um incômodo que se repete no navegador. Pense em quem passa o dia copiando dados de uma aba para outra: a secretária que monta confirmação de consulta, o vendedor que responde a mesma dúvida de frete, o freelancer que transforma um pedido solto em orçamento.</p>
    <p>A regra da loja ajuda a cortar excesso. As <a href="https://developer.chrome.com/docs/webstore/program-policies/policies" target="_blank" rel="noopener noreferrer">políticas do programa</a> exigem um propósito único, estreito e fácil de entender. "Formatar o texto selecionado como orçamento" passa nesse critério. "Assistente completo para sua empresa" já nasce com problema.</p>
    <p>Antes de pedir código, escreva numa frase quem usa, em qual site e o que a pessoa ganha. Se precisar de duas frases, corte uma função. Vale o mesmo cuidado de um <a href="/artigos/micro-saas-com-ia-ganhar-dinheiro-sem-programar">micro SaaS feito sem programar</a>: produto pequeno, com um comprador que você sabe nomear.</p>
    <p>Se a ideia é automatizar planilha ou e-mail, talvez nem precise de extensão. Um <a href="/artigos/google-apps-script-com-ia-servico-de-automacao-para-sheets-e-gmail">script no Google Apps Script</a> resolve dentro do Sheets e do Gmail e dispensa a loja.</p>

    <h2>Como criar a primeira versão com IA e testar no navegador</h2>
    <p>Peça ao assistente uma extensão no formato Manifest V3, o padrão atual do Chrome. Descreva a função, o site onde ela roda e o que não pode fazer. Peça também que ele explique cada permissão que colocar no manifest.json.</p>
    <pre><code>Crie uma extensão do Chrome em Manifest V3 com uma única função: o usuário seleciona um texto numa página, clica no ícone e recebe o texto formatado como orçamento para WhatsApp (itens, valor, prazo e validade), com botão de copiar. Use só as permissões indispensáveis e explique cada uma. Não envie dados para nenhum servidor e não carregue código de fora do pacote. Entregue os arquivos um por um.</code></pre>
    <p>Para testar sem publicar nada:</p>
    <ol>
      <li>Abra chrome://extensions.</li>
      <li>Ative o Modo do desenvolvedor.</li>
      <li>Clique em Carregar sem compactação e escolha a pasta que tem o manifest.json na raiz.</li>
      <li>Depois de mudar o manifest ou o service worker, clique no ícone de recarregar no cartão da extensão.</li>
    </ol>
    <p>Teste com texto bagunçado, texto vazio e uma página em outro formato. Em seguida, peça uma segunda leitura do código:</p>
    <pre><code>Revise estes arquivos como um avaliador da Chrome Web Store. Liste permissões que sobram, dados que saem do navegador, código remoto, trechos difíceis de ler e o que falta explicar ao usuário. Não reescreva nada ainda.</code></pre>
    <p>Nunca cole no assistente dados de clientes de verdade para testar. Invente nomes e valores.</p>

    <h2>Quais regras da Chrome Web Store derrubam uma extensão?</h2>
    <p>Quatro pontos das políticas pegam quem copia o código da IA sem ler:</p>
    <ul>
      <li><strong>Permissões:</strong> peça o acesso mais estreito que faz o produto funcionar. Permissão "para uso futuro" é motivo de recusa.</li>
      <li><strong>Código:</strong> nada de código ofuscado nem de funcionalidade escondida. Compactar o arquivo é permitido.</li>
      <li><strong>Código remoto:</strong> no Manifest V3, o JavaScript que roda precisa estar dentro do pacote.</li>
      <li><strong>Dados:</strong> se a extensão manipula qualquer dado do usuário, precisa de política de privacidade correta e atualizada.</li>
    </ul>
    <p>O último item pega mais gente do que parece. Ler o conteúdo de uma página e mandar para um modelo de IA é tratar dado do usuário. Explique isso dentro da própria extensão antes da primeira coleta e, se atender empresas, passe pelo <a href="/artigos/lgpd-para-pequeno-negocio-que-usa-ia-checklist-de-dados-de-clientes">checklist de LGPD para quem usa IA</a>.</p>
    <div class="callout-box callout-warn"><span class="callout-label">Atenção</span><p>Não coloque chave de API de IA dentro da extensão. A <a href="https://aistudio.google.com/docs/api-key" target="_blank" rel="noopener noreferrer">documentação de chaves do Gemini</a> avisa que chave embutida em código do lado do cliente pode ser extraída e orienta usar um servidor seu como intermediário.</p></div>
    <p>Usuário também anda desconfiado, com razão: já houve <a href="/noticias/extensao-falsa-claude-code-marketplace-cursor-5-mil-usuarios">extensão falsa se passando por ferramenta de IA</a>. Nome claro, sem marca dos outros, e descrição honesta contam pontos.</p>

    <h2>Como enviar a extensão e quanto tempo leva a revisão</h2>
    <p>No painel de desenvolvedor, você aceita o contrato e paga uma taxa de registro cobrada uma única vez. O valor aparece na hora do cadastro. Brasil está na lista de países atendidos, e a verificação em duas etapas é obrigatória para publicar e atualizar.</p>
    <p>Escolha o e-mail com calma, porque ele não pode ser trocado depois. Use um endereço só do produto, que você consulte todo dia.</p>
    <p>Depois, envie o arquivo .zip e preencha a ficha: descrição, capturas de tela da sua própria extensão, justificativa de cada permissão e link da política de privacidade. Conta nova começa com limite de duas extensões publicadas.</p>
    <p>A Google informa que a maior parte das revisões termina em poucos dias e que algumas levam semanas. Conta nova, extensão nova e permissões sensíveis tendem a demorar mais. Passou de três semanas, fale com o suporte ao desenvolvedor.</p>
    <p>Se vier recusa, o e-mail diz qual política foi violada. Corrija o ponto citado antes de reenviar. Quem já publicou <a href="/artigos/publicar-aplicativo-criado-por-ia-no-google-play-custos-e-testes">aplicativo criado por IA no Google Play</a> vai reconhecer a lógica, mas as regras e os painéis são separados.</p>

    <h2>Como cobrar, se a loja não processa o pagamento</h2>
    <p>O pagamento nativo da Chrome Web Store foi descontinuado. No <a href="https://groups.google.com/a/chromium.org/g/chromium-extensions/c/XLeZ6iKiuVI" target="_blank" rel="noopener noreferrer">aviso oficial de 2020</a>, a equipe da loja informou que as cobranças pelo sistema antigo terminariam em fevereiro de 2021 e que o desenvolvedor teria de migrar para outro processador.</p>
    <p>Na prática, você precisa de três peças: um meio de pagamento, um jeito de saber quem pagou (login ou chave de licença) e um servidor pequeno que confirme isso. Confira se o processador aceita assinatura, paga em reais e aceita esse tipo de produto.</p>
    <p>As políticas pedem que a descrição avise quando a função básica é paga, que fique claro que o vendedor é você (e não a Google) e que os termos, com reembolso, estejam publicados.</p>
    <table>
      <thead><tr><th>Modelo</th><th>Quando faz sentido</th><th>Cuidado</th></tr></thead>
      <tbody>
        <tr><td>Grátis com plano pago</td><td>Uso diário, com limite fácil de entender</td><td>Avisar na ficha o que é pago</td></tr>
        <tr><td>Pagamento único</td><td>Função simples, sem custo por uso</td><td>Suporte continua sem receita nova</td></tr>
        <tr><td>Assinatura</td><td>Há servidor ou IA com custo mensal</td><td>Cancelamento simples</td></tr>
        <tr><td>Versão sob encomenda</td><td>Uma empresa quer a ferramenta só para a equipe</td><td>Escopo e manutenção por escrito</td></tr>
      </tbody>
    </table>
    <p>Para a encomenda, um <a href="/artigos/briefing-e-escopo-para-freelancer-com-ia-evite-retrabalho-e-cliente-que-pede-mais">briefing com escopo fechado</a> evita o pedido de "só mais um botão", e a <a href="/artigos/retainer-de-automacao-mensalidade-suporte-e-contrato-para-freelancer">mensalidade de manutenção</a> paga as correções quando o site do cliente muda.</p>
    <p>Anúncio e afiliado têm limite. AdSense não pode ser usado dentro da extensão. Link de afiliado só com aviso visível, benefício direto para o usuário (desconto ou cashback, por exemplo) e uma ação dele antes. Trocar cupom ou inserir código escondido viola a regra.</p>

    <h2>Exemplo: extensão de orçamento para prestador de serviço</h2>
    <p>Imagine a Ana, que faz manutenção de ar-condicionado e já usa o WhatsApp Web. Ela e colegas do ramo copiam o pedido do cliente e montam o orçamento à mão. A extensão do prompt acima resolve isso sem chamar nenhuma IA na hora do uso, então não há custo por clique.</p>
    <p>Premissas inventadas para a conta: plano de R$ 19 por mês, 30 assinantes, 5% de taxa de pagamento e R$ 60 mensais de servidor para checar licenças.</p>
    <ul>
      <li>Receita bruta: 30 × R$ 19 = R$ 570.</li>
      <li>Taxa de 5%: R$ 28,50.</li>
      <li>Servidor: R$ 60.</li>
      <li>Sobra antes de impostos e do seu tempo: R$ 481,50.</li>
    </ul>
    <p>Com 10 assinantes, a mesma conta dá R$ 190 de receita e R$ 120,50 de sobra. Troque os números pelos seus e use o guia para <a href="/artigos/como-precificar-produtos-e-servicos-com-ia">precificar produtos e serviços com IA</a>. Nada aqui promete venda: conseguir os 30 primeiros pagantes costuma dar mais trabalho que escrever o código.</p>
    <p>Sobre imposto, o tratamento muda conforme quem paga, de onde e por qual empresa. Veja como funciona o <a href="/artigos/carne-leao-youtube-adsense-como-declarar-ganhos">carnê-leão em ganhos vindos do exterior</a> e as regras de <a href="/artigos/nanoempreendedor-2027-limite-nota-fiscal-renda-extra-com-ia">nanoempreendedor em 2027</a>, e confirme o seu caso com um contador.</p>

    <h2>Erros comuns de quem publica a primeira extensão</h2>
    <ul class="checklist">
      <li>Pedir acesso a todos os sites quando a função roda em um só.</li>
      <li>Publicar sem ler o código que a IA entregou.</li>
      <li>Deixar chave de API ou senha dentro dos arquivos.</li>
      <li>Prometer na ficha algo que a versão enviada não faz.</li>
      <li>Vender assinatura sem explicar como cancelar e pedir reembolso.</li>
      <li>Largar a extensão parada depois que o site de destino muda de layout.</li>
    </ul>
    <p>Também confira se o Chrome ou o assistente já fazem o que você quer vender. A <a href="/artigos/chatgpt-no-chrome-extensao-oficial-abas-permissoes-e-cuidados">extensão oficial do ChatGPT no Chrome</a> cobre pedidos genéricos sobre a página aberta, então o seu espaço está na tarefa específica de um ofício.</p>
    <p>Comece pequeno: escolha uma tarefa que alguém repete toda semana, carregue a extensão no seu navegador e entregue para três pessoas do ramo usarem antes de pagar a taxa. Para achar outras ideias de renda com o mesmo cuidado, passe pela categoria de <a href="/categoria/monetizacao">monetização com IA</a>.</p>
  `,
  faq: [
    {
      question: "Quanto custa publicar uma extensão na Chrome Web Store?",
      answer: "A documentação da Google informa uma taxa de registro de desenvolvedor paga uma única vez, sem trazer o valor na página de cadastro. Ele aparece no painel na hora do pagamento. Some a isso o que você gastar com servidor, domínio, processador de pagamento e assistente de IA.",
    },
    {
      question: "Preciso saber programar para criar uma extensão com IA?",
      answer: "Para uma função simples, a IA escreve a maior parte do código. Você precisa testar, entender cada permissão pedida e saber o que sai do navegador do usuário. Com cobrança e servidor, vale pagar uma revisão de alguém que programa antes de vender.",
    },
    {
      question: "Dá para vender extensão direto pela Chrome Web Store?",
      answer: "Não pelo sistema de pagamento antigo, que foi descontinuado. A loja distribui a extensão e você cobra por um processador externo, controlando por login ou chave de licença quem tem acesso ao plano pago. A descrição precisa avisar que há cobrança.",
    },
    {
      question: "Quanto tempo demora a revisão da extensão?",
      answer: "Segundo a documentação da Google, a maioria das revisões termina em poucos dias, e algumas podem levar semanas. Conta nova, extensão nova, permissões sensíveis e mudanças grandes no código tendem a alongar o prazo. Depois de três semanas, procure o suporte.",
    },
    {
      question: "Posso colocar anúncio ou link de afiliado na extensão?",
      answer: "AdSense não é permitido dentro de extensões. Link ou código de afiliado é aceito quando aparece com aviso claro, traz benefício direto ao usuário, como desconto ou cashback, e depende de uma ação dele. Inserção escondida ou troca de cupom viola a política.",
    },
  ],
};
