import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "chatgpt-space-como-criar-paginas-e-compartilhar-com-seguranca",
  title: "ChatGPT Space: como criar páginas e compartilhar com segurança",
  seoTitle: "ChatGPT Space: criar páginas e compartilhar com segurança",
  excerpt:
    "Veja como usar o ChatGPT Space: criar espaço e páginas por comando, dar acesso de leitura, comentário ou edição e entender o que quem recebe consegue ver.",
  metaDescription:
    "ChatGPT Space: aprenda a criar páginas por prompt, compartilhar com leitor, comentarista ou editor e saber o que fica visível, quem tem acesso e quais são os limites.",
  category: "ferramentas",
  date: "2026-12-09",
  readTime: 8,
  imageQuery: "team shared document laptop desk",
  seed: 2621,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "O Space reúne páginas e arquivos dentro do ChatGPT, substitui a Biblioteca nas contas com acesso e chega aos poucos aos assinantes Plus maiores de 18 anos.",
    "Você cria espaços e páginas por comando, e cada pessoa recebe um papel: leitor, comentarista ou editor, sendo que as apresentações só aceitam ver e editar.",
    "Compartilhar uma página dá acesso ao texto dela e às subpáginas, mas não aos seus chats privados, e quem lê pode não abrir os arquivos linkados nela.",
  ],
  content: `
    <p>O ChatGPT Space é a área do ChatGPT onde ficam seus arquivos e páginas editáveis, como um briefing de projeto ou uma ata de reunião. Para usar, você pede ao ChatGPT que crie um espaço, depois uma página dentro dele, e escolhe quem pode ler, comentar ou editar. A liberação no Plus é gradual.</p>

    <p>Este guia foi montado a partir das páginas de ajuda da OpenAI e das notas de versão do ChatGPT, consultadas em 09/12/2026. Não é relato de teste: o objetivo é mostrar o caminho, os pedidos prontos e os pontos de atenção antes de colocar trabalho de verdade ali. Nomes de botões podem aparecer traduzidos de outro jeito na sua tela.</p>

    <h2>O que é o ChatGPT Space e quem pode usar?</h2>

    <p>Segundo a <a href="https://help.openai.com/en/articles/20001544-chatgpt-space-sharing-data-and-controls" target="_blank" rel="noopener noreferrer">página de ajuda sobre compartilhamento e controles do Space</a>, ele é o lugar dos seus arquivos e páginas no ChatGPT e substitui a Biblioteca nas contas que recebem o recurso. Os Projetos continuam existindo separados. Uma <strong>página</strong> é um documento editável. Um <strong>espaço</strong> agrupa páginas relacionadas e pode ter pastas e subpáginas.</p>

    <p>A OpenAI informa que é preciso ter 18 anos ou mais. Criar e editar funciona na web e no app de computador. No iPhone e no Android dá para editar páginas, além de achar, ler e compartilhar. As notas de versão de 20/11/2026 dizem que o recurso chega globalmente ao Plus, enquanto Pro, Business e Enterprise já entram na lista da ajuda. Para o contexto do lançamento, leia a <a href="/noticias/openai-chatgpt-space-pages-office">notícia sobre o Space e as páginas do ChatGPT</a>.</p>

    <p>Apresentações (Slides) estão sendo liberadas para contas elegíveis, e Planilhas aparece como "em breve". Se o Space ainda não apareceu para você, atualize o app e aguarde. Quem está em dúvida se vale assinar o Plus pode comparar na <a href="/artigos/chatgpt-plus-vale-a-pena-review-2026">análise do ChatGPT Plus</a>, sempre conferindo o preço na página oficial.</p>

    <h2>Como criar um espaço e uma página por comando</h2>

    <p>A documentação mostra que o caminho principal é conversar. Você pede o espaço, pede a página e revisa o resultado. Também dá para começar a escrever direto no Space ou usar um modelo na tela inicial dele.</p>

    <ol>
      <li><strong>Abra o ChatGPT na web ou no app de computador</strong> e procure o item Space na barra lateral.</li>
      <li><strong>Peça um espaço com nome.</strong> Exemplo da própria ajuda: criar um espaço chamado "Lançamento do site".</li>
      <li><strong>Peça a primeira página</strong> dentro dele, dizendo objetivo, prazo e próximos passos.</li>
      <li><strong>Abra a página e revise</strong> antes de compartilhar com qualquer pessoa.</li>
      <li><strong>Crie subpáginas</strong> quando o assunto crescer, como "Atas de reunião" dentro da visão geral do projeto.</li>
    </ol>

    <p>Quanto mais claro o pedido, menos retrabalho. A lógica é a mesma do <a href="/artigos/prompt-engineering-como-escrever-comandos-que-funcionam">guia de como escrever comandos que funcionam</a>: diga o contexto, o formato e o que não pode entrar.</p>

    <pre><code>Crie um espaço chamado "Reforma da loja".
Dentro dele, crie uma página "Visão geral" com: objetivo, prazo final,
orçamento máximo e lista de próximos passos. Use só os dados que escrevi
abaixo. Onde faltar informação, escreva "a definir" e não invente valores.</code></pre>

    <h2>Transformar uma conversa em página</h2>

    <p>Um uso simples é guardar o resultado de uma conversa longa. A ajuda sugere abrir a conversa, pedir uma página a partir dela, descrever o que deve entrar e depois abrir a página para revisar. O pedido de exemplo é criar uma página com objetivos, decisões e próximos passos.</p>

    <p>Aqui entra um cuidado que muita gente esquece: a IA pode errar um número ou misturar duas decisões. Releia com a conversa ao lado. Se quiser um método para conferir, veja <a href="/artigos/alucinacao-de-ia-como-checar-se-a-resposta-esta-certa">como checar se a resposta da IA está certa</a>.</p>

    <pre><code>Crie uma página a partir desta conversa com objetivos, decisões
tomadas e próximos passos, cada um com responsável e prazo.
Se uma decisão não ficou clara na conversa, liste em "pendências"
em vez de escolher por mim.</code></pre>

    <h2>Compartilhar: leitor, comentarista ou editor</h2>

    <p>Para compartilhar, abra a opção <strong>Share</strong> da página e, em <strong>Who has access</strong>, escolha o papel de cada pessoa. A ajuda lista Viewer (só lê), Commenter (lê e deixa comentário), Editor (altera o conteúdo junto com você) e <strong>Remove access</strong> para tirar o acesso direto. Os papéis disponíveis dependem de quem recebe o convite, e um convite de equipe pode oferecer só leitura ou edição.</p>

    <table>
      <thead><tr><th>Papel</th><th>O que a pessoa faz</th><th>Quando usar</th></tr></thead>
      <tbody>
        <tr><td>Viewer</td><td>Lê a página</td><td>Cliente, chefe, quem só precisa ver</td></tr>
        <tr><td>Commenter</td><td>Lê e comenta</td><td>Revisão de texto e aprovação de proposta</td></tr>
        <tr><td>Editor</td><td>Altera o conteúdo</td><td>Quem trabalha junto no documento</td></tr>
      </tbody>
    </table>

    <p>Nas apresentações só existem ver e editar. A página de colaboração informa que um papel só de comentário não está disponível em Slides. Quem comenta pode usar os comentários compartilhados e mencionar o ChatGPT para pedir uma alteração, e a ajuda cita ainda o botão <strong>Request edits</strong> para mudar um elemento específico.</p>

    <p>Outra regra pesa na prática: quem lê uma página precisa ter conta paga com acesso ao Space. As notas de versão dizem que pessoas no plano grátis não abrem páginas ou apresentações compartilhadas, e que links públicos não estão disponíveis. Então não conte com mandar o link para um cliente que não tem conta.</p>

    <h2>Acesso herdado: por que remover o convite nem sempre basta</h2>

    <p>A documentação avisa que o acesso a um espaço vale para as páginas dentro dele, e compartilhar uma página dá acesso também às subpáginas. Remover um convite direto não tira o acesso que a pessoa ainda recebe por uma página pai, pelo espaço ou pelo workspace. Mover uma página também pode mudar quem a enxerga, porque ela passa a herdar as regras do novo local. Para mover, é preciso poder editar as duas páginas.</p>

    <p>Na rotina, isso muda a ordem do trabalho. Antes de compartilhar, pense em onde a página mora. Um rascunho interno dentro de um espaço aberto ao cliente pode ficar visível sem você perceber. Se a conta é de empresa, as regras do administrador também valem, e a opção pode sumir do menu por causa delas.</p>

    <ul class="checklist">
      <li>Crie um espaço separado para cada cliente ou projeto.</li>
      <li>Deixe rascunhos internos em outro espaço, fora do que será compartilhado.</li>
      <li>Dê papel de leitor por padrão e só suba para editor quando necessário.</li>
      <li>Depois de compartilhar, abra Who has access e confira a lista.</li>
      <li>Antes de mover uma página, veja quem herda acesso no novo local.</li>
    </ul>

    <h2>Privacidade: o que quem recebe vê e o que não vê</h2>

    <p>A ajuda explica que compartilhar dá acesso ao conteúdo da página, não aos seus chats privados nem à sua Memória. O ponto delicado é outro: se a Memória estiver ligada, o ChatGPT pode usar contexto pessoal ao escrever a página, e o que foi escrito ali fica legível para os leitores. O exemplo oficial é um briefing de projeto que traz informações de uma conversa anterior. Para entender esse recurso, veja o texto sobre <a href="/artigos/memoria-longa-em-ia-assistente-que-lembra-de-voce">memória longa em IA</a>.</p>

    <p>Arquivos funcionam assim: o que você sobe para dentro de uma página segue as permissões dela. Já um link para um arquivo guardado em outro lugar não dá acesso a ele, e os arquivos de serviços externos continuam com as regras do serviço. Só que um resumo copiado para a página fica visível mesmo para quem não abre o original. Por isso, antes de pedir "resuma este contrato na página", pense em quem vai ler.</p>

    <p>Sobre treino de modelos, a documentação diz que, quando um agente lê ou escreve numa página compartilhada, vale a configuração da pessoa que está usando o agente. A sua não decide por outra pessoa. Em conta pessoal, a opção fica em <strong>Settings &gt; Data controls</strong>, em "Improve the model for everyone". A OpenAI diz que não treina com dados de contas Business e Enterprise por padrão. Se você já compartilha conversas, vale rever os <a href="/artigos/link-compartilhado-de-conversa-com-ia-ver-e-apagar">links compartilhados de conversas</a> e os <a href="/artigos/chats-bloqueados-no-chatgpt-como-proteger-conversas-e-limites">chats bloqueados</a>.</p>

    <h2>Um exemplo: proposta de um fotógrafo para um casamento</h2>

    <p>Imagine, como cálculo de planejamento, um fotógrafo de Belo Horizonte que monta 6 propostas por mês. Ele gasta cerca de 40 minutos em cada uma, entre texto, cronograma e ajustes após o retorno do cliente. São 240 minutos, ou 4 horas.</p>

    <p>Se criar um espaço por cliente, uma página de proposta e uma de cronograma, e deixar a noiva comentar no mesmo lugar, a conversa por mensagem solta diminui. Suponha que o tempo caia para 30 minutos por proposta, com uma revisão final dele. Seriam 3 horas no mês, uma hora a menos. Com a hora avaliada em R$ 80, a conta dá cerca de R$ 80 por mês. É uma hipótese para você refazer com seus números, não um resultado medido.</p>

    <p>Detalhe importante: a noiva só abre se tiver conta paga com acesso ao Space. Se não tiver, ele precisa exportar o texto de outro jeito. Para propostas e apresentações em outros formatos, o guia sobre <a href="/artigos/como-criar-apresentacoes-e-slides-profissionais-com-ia">como criar apresentações com IA</a> e a comparação entre <a href="/artigos/gamma-ou-canva-qual-ia-cria-apresentacao-melhor">Gamma e Canva</a> ajudam a decidir.</p>

    <pre><code>Na página "Proposta - Casamento Ana e Pedro", resuma abaixo do título
o pacote em 5 linhas: horas de cobertura, entrega das fotos, prazo
e forma de pagamento. Use apenas o que está na página. Não inclua
preço. Depois, liste 3 perguntas que a cliente provavelmente fará.</code></pre>

    <h2>Pedidos úteis para revisar e atualizar páginas</h2>

    <p>A ajuda traz exemplos de pedidos curtos que servem de modelo. Dá para encurtar a introdução mantendo as recomendações, juntar a ata de uma reunião numa seção "Decisões", comparar duas propostas e registrar as diferenças, ou pedir um gráfico com números de um relatório. O truque é dizer a seção e o que deve ser preservado, como a documentação recomenda.</p>

    <pre><code>Na página "Visão geral", reescreva só a seção "Riscos" em linguagem
mais direta. Mantenha todos os números e prazos como estão. Não altere
as outras seções. Mostre o que mudou em uma lista no fim da resposta.</code></pre>

    <p>Quando mais de uma pessoa edita, combine quem pede alteração ao ChatGPT, para o texto não virar um cabo de guerra. Para atas e resumos de reunião, o modelo do <a href="/artigos/ata-de-reuniao-como-servico-resumo-tarefas-e-envio-automatico-com-ia">serviço de ata com IA</a> mostra uma estrutura de campos que você pode copiar.</p>

    <h2>Erros comuns e quando não usar o Space</h2>

    <p>O primeiro erro é tratar a página como cofre. Ela é compartilhável, então não é o lugar para senha, dado bancário ou documento de terceiros sem permissão. Quem trata dados de clientes deve passar pelo <a href="/artigos/lgpd-para-pequeno-negocio-que-usa-ia-checklist-de-dados-de-clientes">checklist de LGPD para pequenos negócios que usam IA</a> antes de subir material.</p>

    <p>O segundo é dar edição a todo mundo por comodidade. O terceiro é apagar uma página pai sem olhar o que há dentro: a ajuda avisa que excluir move a página e as subpáginas para a lixeira, inclusive as de outras pessoas, e que só o criador ou dono pode excluir. Há também o risco de pedir à IA que leia material de terceiros e seguir instruções escondidas nele, tema do texto sobre <a href="/artigos/prompt-injection-risco-de-ia-que-le-paginas-e-emails">prompt injection</a>.</p>

    <p>Se o recurso não apareceu na sua conta, não há o que forçar: atualize o app e espere. Enquanto isso, defina como vai separar seus espaços e quem receberá cada papel. Para acompanhar outros recursos do ChatGPT, veja como configurar o <a href="/artigos/dots-no-chatgpt-plus-configurar-agente-regras-e-pausa">Dots no ChatGPT Plus</a> e continue na categoria <a href="/categoria/ferramentas">Ferramentas</a>.</p>
  `,
  faq: [
    {
      question: "O ChatGPT Space é gratuito?",
      answer:
        "A ajuda da OpenAI cita Pro, Business, Enterprise e Plus, este último em liberação gradual. As notas de versão dizem que pessoas no plano grátis não conseguem abrir páginas ou apresentações compartilhadas. Confira o preço dos planos na página oficial, porque ele pode mudar.",
    },
    {
      question: "O Space substitui a Biblioteca do ChatGPT?",
      answer:
        "Sim, nas contas que recebem o recurso. A OpenAI diz que o Space substitui a Biblioteca e guarda páginas, apresentações, imagens e arquivos enviados. Os Projetos do ChatGPT continuam separados e seguem existindo. Se o Space não apareceu, a liberação pode ainda não ter chegado à sua conta.",
    },
    {
      question: "Quem recebe uma página consegue ver minhas conversas?",
      answer:
        "Não. Compartilhar dá acesso ao conteúdo da página, não aos seus chats privados nem à sua Memória. O cuidado é outro: se a Memória estiver ligada, o ChatGPT pode escrever na página dados pessoais de conversas antigas, e os leitores passam a ver o que foi escrito ali.",
    },
    {
      question: "Posso mandar um link público para um cliente?",
      answer:
        "Segundo as notas de versão e a página de colaboração, links públicos não estão disponíveis para contas Plus, e quem usa o plano grátis não abre páginas compartilhadas. O cliente precisa de conta paga com acesso ao Space. Para quem não tem, será preciso entregar o conteúdo por outro meio.",
    },
    {
      question: "O Space funciona no celular?",
      answer:
        "Em parte. A OpenAI informa que criar e editar vale para a web e o app de computador. No iPhone e no Android é possível editar páginas e também achar, ler e compartilhar. Para montar um espaço novo com calma, o computador é o caminho mais indicado.",
    },
  ],
};
