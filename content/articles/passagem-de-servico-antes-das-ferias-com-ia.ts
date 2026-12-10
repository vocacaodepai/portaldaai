import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "passagem-de-servico-antes-das-ferias-com-ia",
  title: "Passagem de serviço antes das férias: modelo e prompts de IA",
  seoTitle: "Passagem de serviço antes das férias: modelo com IA",
  excerpt: "Monte a passagem de serviço antes das férias com IA: modelo de uma página, três prompts prontos, cronograma e resposta automática no Gmail e no Outlook.",
  metaDescription: "Veja como fazer a passagem de serviço antes das férias com IA: modelo de uma página, prompts prontos, cronograma de entrega e resposta automática no e-mail.",
  category: "carreira",
  articleSubcategory: "trabalho-e-remuneracao",
  date: "2026-12-10",
  readTime: 7,
  imageQuery: "office desk checklist calendar",
  seed: 2413,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "A passagem de serviço cabe em uma página: o que vence, quem assume, onde está o material e o que fazer se der errado.",
    "A IA organiza suas anotações e aponta lacunas, mas você confere cada data, valor e nome antes de enviar ao substituto.",
    "Comece uns 10 dias úteis antes: lista, substituto combinado, acessos, uma conversa e a resposta automática no último dia.",
  ],
  content: `
    <p>A passagem de serviço antes das férias é um documento curto que diz o que vence enquanto você está fora, quem cuida de cada item, onde estão os arquivos e quando vale ligar para alguém. Com um assistente de IA, você transforma anotações soltas nesse documento e descobre o que esqueceu de explicar.</p>
    <p>Abaixo estão um modelo de uma página, três prompts para copiar, o passo a passo da resposta automática e um cronograma dos dias antes da saída.</p>

    <h2>O que entra na passagem de serviço antes das férias?</h2>
    <p>Pense em quem vai receber o documento numa terça-feira cheia, sem tempo de ler três páginas. Essa pessoa precisa achar a tarefa, o prazo e o próximo passo em poucos segundos.</p>
    <ul class="checklist">
      <li>Tarefas com prazo dentro do período em que você estará fora, em ordem de data.</li>
      <li>Um responsável com nome para cada tarefa, que já aceitou assumir.</li>
      <li>Link ou caminho do arquivo, do sistema ou da conversa onde o assunto está.</li>
      <li>Situação atual: o que já foi feito e o que falta.</li>
      <li>O que o substituto pode decidir sozinho e o que sobe para o gestor.</li>
      <li>O que pode esperar sua volta, para ninguém gastar energia à toa.</li>
    </ul>
    <p>Deixe de fora senhas e dados pessoais que o substituto não precisa ver. Se o trabalho exige acesso a um sistema, peça ao TI um acesso próprio para essa pessoa, com antecedência.</p>

    <h2>Como juntar as pendências em 30 minutos</h2>
    <p>Comece pelos lugares onde o trabalho aparece de verdade: caixa de entrada, mensagens fixadas, agenda das próximas semanas e a sua lista de tarefas. Quem usa o <a href="/artigos/google-tarefas-e-lembretes-no-celular-organizar-a-semana-com-ia-passo-a-passo">Google Tarefas para organizar a semana</a> já tem metade do caminho.</p>
    <p>Anote tudo sem arrumar, uma linha por assunto. Olhe também os últimos meses da agenda: tarefa mensal, como fechar relatório ou renovar acesso, costuma sumir da memória porque é automática para você. Se a caixa está lotada, vale antes <a href="/artigos/ia-para-email-organizar-caixa-de-entrada-responder-mais-rapido">organizar os e-mails com ajuda de IA</a>, e quem trabalha no Outlook corporativo pode ter o <a href="/artigos/copilot-no-outlook-organizar-a-caixa-de-entrada-por-comando-regras-e-limites">Copilot para triar mensagens</a>, conforme o plano da empresa.</p>
    <p>Antes de colar qualquer coisa num chatbot, tire nomes de clientes, CPF, valores sigilosos e trechos de contrato. Use a ferramenta liberada pela empresa e veja <a href="/artigos/colar-dados-da-empresa-no-chatgpt-o-que-o-funcionario-pode-fazer">o que o funcionário pode colar no ChatGPT</a>. Dá para trabalhar com apelidos, como "fornecedor A", e trocar pelos nomes reais no arquivo final.</p>

    <h2>Três prompts para montar o documento</h2>
    <p>Eles funcionam em ChatGPT, Gemini, Claude ou Copilot. Rode na ordem, na mesma conversa.</p>
    <h3>1. Organizar as anotações</h3>
    <pre><code>Vou sair de férias de [data de início] a [data de volta]. Abaixo estão minhas anotações soltas sobre o trabalho. Organize em uma tabela com as colunas: tarefa, prazo, situação atual, próximo passo, onde está o material, responsável. Ordene por prazo. Não invente datas, nomes nem valores: onde faltar informação, escreva FALTA. Separe no fim o que pode esperar minha volta.

Anotações: [cole aqui]</code></pre>
    <h3>2. Fazer o papel do substituto</h3>
    <pre><code>Agora aja como o colega que vai me substituir e nunca fez essas tarefas. Para cada linha da tabela, faça as perguntas que você precisaria responder para executar sem me ligar. Priorize as tarefas em que um atraso gera multa, perda de cliente ou parada de operação.</code></pre>
    <h3>3. Fechar em uma página</h3>
    <pre><code>Com as respostas que dei, monte a passagem de serviço em no máximo uma página, em linguagem simples. Comece pelos três itens mais urgentes. Termine com um bloco "Quando me acionar" e outro "Quem decide na minha ausência", usando só o que eu informei.</code></pre>
    <p>O segundo prompt serve para puxar o que só existe na sua cabeça. Se as respostas ficarem vagas, ajuste o pedido com as técnicas do <a href="/artigos/prompt-engineering-como-escrever-comandos-que-funcionam">guia de como escrever comandos que funcionam</a>.</p>
    <p>Quando a tabela sair, confira linha por linha contra a fonte original. A IA pode trocar um prazo ou juntar duas tarefas parecidas, e quem <a href="/artigos/responsabilidade-pela-entrega-do-agente-de-ia-no-trabalho-revisar-registrar-e-se-posicionar-na-equipe">responde pela entrega feita com IA</a> continua sendo você.</p>

    <h2>Modelo de uma página com um exemplo preenchido</h2>
    <p>Exemplo fictício: Marina é analista administrativa e sai de 21/12/2026 a 04/01/2027, 15 dias corridos, com volta na terça, 05/01. Rafael cobre as rotinas dela.</p>
    <table>
      <thead>
        <tr><th>Tarefa</th><th>Prazo</th><th>Quem faz</th><th>Próximo passo e onde está</th></tr>
      </thead>
      <tbody>
        <tr><td>Pagamento de fornecedor, R$ 12.480</td><td>28/12</td><td>Rafael lança, gestora aprova</td><td>Nota e boleto na pasta Financeiro, dezembro</td></tr>
        <tr><td>Relatório mensal de despesas</td><td>04/01</td><td>Rafael</td><td>Duplicar a planilha de novembro e atualizar os lançamentos</td></tr>
        <tr><td>Renovação da limpeza, R$ 3.200 por mês</td><td>15/01</td><td>Marina, na volta</td><td>Proposta já recebida, não responder antes de 05/01</td></tr>
      </tbody>
    </table>
    <p>Repare na primeira linha: Rafael lança, mas não aprova. Alçada é o tipo de detalhe que trava um pagamento em semana de recesso, então confirme com o gestor quem assina na sua ausência. Em tarefa que só você sabe fazer, grave o passo a passo e transforme em um <a href="/artigos/procedimento-operacional-padrao-com-ia-como-documentar-processos">procedimento operacional padrão</a>.</p>
    <p>Marque uma conversa de 20 minutos com quem vai cobrir, uns dois ou três dias antes da saída. Se a reunião for online, o <a href="/artigos/ia-para-reunioes-transcricao-resumo-ata-automatica">resumo automático feito por IA</a> registra as dúvidas, desde que todos saibam da gravação. Depois, mande um e-mail curto com o documento e os combinados, no mesmo formato dos <a href="/artigos/proximos-passos-no-google-meet-email-de-acompanhamento-e-tarefas-depois-da-reuniao">próximos passos de uma reunião</a>.</p>

    <h2>Resposta automática no Gmail, no Outlook e na Agenda</h2>
    <h3>Gmail</h3>
    <p>No computador, clique em Configurações, depois em "Ver todas as configurações" e, na guia Geral, ative a "Resposta automática de férias". Preencha datas, assunto e mensagem e salve. Segundo a <a href="https://support.google.com/mail/answer/25922?hl=pt-BR" rel="noopener noreferrer" target="_blank">ajuda do Gmail</a>, ela começa à meia-noite da data inicial e termina às 23h59 da data final. Na maioria dos casos, cada pessoa recebe o aviso só no primeiro contato.</p>
    <h3>Outlook</h3>
    <p>O caminho muda conforme a versão. No Outlook na Web, vá em Configurações, Conta e Respostas automáticas. No clássico, em Arquivo e Respostas Automáticas. A <a href="https://support.microsoft.com/pt-br/outlook/mail/how-to-set-up-out-of-office-automatic-replies-in-outlook" rel="noopener noreferrer" target="_blank">página de suporte da Microsoft</a> também ensina o caminho no novo Outlook. Ela avisa que contas Gmail, Yahoo, POP ou IMAP não têm respostas automáticas e indica criar uma regra.</p>
    <h3>Google Agenda</h3>
    <p>Em conta de trabalho ou escola, clique em Criar e em "Fora do escritório" e escolha as datas. A <a href="https://support.google.com/calendar/answer/7638168?hl=pt-BR" rel="noopener noreferrer" target="_blank">ajuda da Agenda</a> explica que os convites de reunião no período são recusados. Se o recurso não aparecer, fale com o administrador.</p>
    <p>Um modelo de mensagem, com os dados do exemplo:</p>
    <pre><code>Olá. Estou de férias de 21/12 a 04/01 e volto em 05/01. Assuntos urgentes sobre pagamentos e despesas: Rafael, [e-mail]. Os demais eu respondo na volta.</code></pre>
    <p>Para quem é de fora da empresa, diga menos: o período e um contato geral bastam. Nome de colega, ramal e detalhes da rotina ajudam golpista a montar uma mensagem convincente.</p>

    <h2>Quando fazer cada passo antes de sair</h2>
    <p>Conte para trás a partir do último dia de trabalho. Este cronograma serve para a Marina e pode ser encurtado se a sua função tiver poucas pendências.</p>
    <table>
      <thead>
        <tr><th>Quando</th><th>O que fazer</th><th>No exemplo</th></tr>
      </thead>
      <tbody>
        <tr><td>10 dias úteis antes</td><td>Listar pendências e combinar o substituto com o gestor</td><td>até 04/12</td></tr>
        <tr><td>5 dias úteis antes</td><td>Rodar os prompts e pedir os acessos ao TI</td><td>até 11/12</td></tr>
        <tr><td>2 a 3 dias antes</td><td>Conversar 20 minutos com o substituto e ajustar o documento</td><td>15 ou 16/12</td></tr>
        <tr><td>Último dia</td><td>Enviar a versão final, ligar a resposta automática e avisar quem espera retorno</td><td>18/12</td></tr>
      </tbody>
    </table>
    <p>Se o prazo apertou, faça primeiro a lista do que vence e o nome de quem assume. O restante do documento pode crescer depois.</p>
    <p>Aproveite a mesma semana para conferir o aviso e o pagamento das férias. O guia de <a href="/artigos/ferias-clt-como-planejar-calcular-e-conferir-com-ia-fracionamento-abono-e-prazos">férias CLT com cálculo e prazos</a> explica o que olhar, inclusive as datas deste fim de ano. Se a empresa inteira vai parar, veja <a href="/artigos/ferias-coletivas-no-natal-prazo-de-15-dias-aviso-ao-sindicato-e-pagamento">como funcionam as férias coletivas no Natal</a>.</p>

    <h2>Erros comuns que fazem o telefone tocar</h2>
    <ul>
      <li>Escrever "acompanhar o cliente" sem dizer o que acompanhar, até quando e o que fazer se não houver retorno.</li>
      <li>Indicar um substituto que ainda não sabe que foi indicado.</li>
      <li>Mandar o documento no último dia, sem tempo para perguntas.</li>
      <li>Deixar arquivo importante só no seu computador ou na sua pasta pessoal.</li>
      <li>Emprestar a senha em vez de pedir acesso próprio para o colega.</li>
      <li>Colar a saída da IA sem revisar datas e valores.</li>
    </ul>
    <div class="callout-box callout-tip"><span class="callout-label">Dica</span><p>Defina o que conta como urgência em uma frase, por exemplo: "me ligue só se um pagamento for travado ou um sistema parar". Combine esse critério com o gestor antes de sair.</p></div>
    <p>Se não der para fechar tudo antes de sair, avise o gestor enquanto ainda há tempo de redistribuir. O guia de <a href="/artigos/email-profissional-dificil-com-ia-feedback-prazo-e-recusa-sem-climao">e-mails difíceis escritos com IA</a> ajuda a renegociar prazo sem criar atrito.</p>

    <h2>Na volta, use o mesmo documento</h2>
    <p>Peça ao substituto que anote na própria tabela o que fez e o que ficou aberto. No primeiro dia, leia essas anotações antes de abrir a caixa de entrada: elas mostram onde agir primeiro.</p>
    <p>Guarde o arquivo. Na próxima folga ele já sai quase pronto, e serve de registro do que você toca quando chegar a hora da <a href="/artigos/avaliacao-de-desempenho-no-trabalho-como-ia-ajuda-a-se-destacar">avaliação de desempenho</a>. Hoje, abra a agenda, liste o que vence no seu período fora e rode o primeiro prompt. Há outros roteiros assim na <a href="/categoria/carreira">categoria de carreira</a>.</p>
  `,
  faq: [
    {
      question: "O que é passagem de serviço antes das férias?",
      answer: "É o registro das tarefas que vencem enquanto você está fora, com responsável, prazo, situação atual, local dos arquivos e critério para acionar alguém. Serve para o colega executar sem depender da sua memória. Uma página com tabela costuma bastar para uma função administrativa.",
    },
    {
      question: "Posso usar o ChatGPT para fazer a passagem de serviço?",
      answer: "Pode, se a empresa permitir. Use a ferramenta aprovada, retire nomes de clientes, documentos pessoais e valores sigilosos antes de colar e revise tudo depois. A IA organiza as anotações e faz perguntas sobre lacunas, mas não sabe quais são seus prazos reais.",
    },
    {
      question: "Com quanto tempo de antecedência fazer a passagem de serviço?",
      answer: "Uns 10 dias úteis costumam dar folga para listar as pendências, combinar o substituto, pedir acessos ao TI e tirar dúvidas numa conversa curta. Funções com poucas tarefas resolvem em menos tempo. Evite entregar só no último dia, quando já não há como perguntar.",
    },
    {
      question: "Quem deve ser o substituto nas férias?",
      answer: "A escolha é combinada com o gestor. Procure alguém que tenha acesso aos sistemas e tempo na agenda, e confirme que a pessoa aceitou antes de escrever o nome no documento. Se houver pagamento ou contrato, verifique também quem pode aprovar na sua ausência.",
    },
    {
      question: "O que escrever na resposta automática de férias?",
      answer: "Informe o período, a data de volta e quem procurar em caso urgente. Para contatos externos, prefira um e-mail geral da área e evite detalhar sua rotina. Ative no Gmail ou no Outlook com data de início e de fim, para o aviso desligar sozinho.",
    },
  ],
};
