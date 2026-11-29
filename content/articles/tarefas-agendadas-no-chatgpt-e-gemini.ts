import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "tarefas-agendadas-no-chatgpt-e-gemini",
  title: "Tarefas agendadas no ChatGPT e Gemini: como criar e limites",
  seoTitle: "Tarefas agendadas no ChatGPT e no Gemini: guia",
  excerpt:
    "Tarefas agendadas no ChatGPT e no Gemini fazem a IA trabalhar em horário marcado. Veja limites por plano, o passo a passo, prompts prontos e cuidados.",
  metaDescription:
    "Como usar tarefas agendadas no ChatGPT e no Gemini: quantas cada plano permite, como criar, pausar e excluir, o que não funciona e 3 prompts para copiar.",
  category: "futuro",
  articleSubcategory: "agentes-de-ia",
  date: "2026-11-29",
  readTime: 8,
  imageQuery: "smartphone calendar reminder desk",
  seed: 2614,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "Em 29/11/2026, a ajuda da OpenAI informa 3 tarefas ativas nos planos Free e Go, 5 no Plus, 10 no Business e Edu e 15 no Pro e Enterprise.",
    "A ajuda do Google informa até 10 ações agendadas ativas no Gemini, com o Histórico ligado e liberação gradual para contas pessoais.",
    "Um bom pedido diz o que fazer, quando, com qual fonte, em que formato e quando ficar em silêncio, e nunca leva senha nem dado sensível.",
  ],
  content: `
    <p>Tarefas agendadas no ChatGPT e no Gemini são pedidos que a IA executa sozinha no horário que você marcar, uma vez ou de forma repetida. Você escreve o que quer e quando, e depois recebe o resultado com um aviso. Segundo as páginas de ajuda, o ChatGPT gratuito aceita 3 tarefas ativas e o Gemini, até 10.</p>
    <p>Este guia compara os limites, mostra o caminho para criar e apagar cada tarefa e traz três prompts para copiar. As informações vêm das ajudas oficiais da OpenAI e do Google, conferidas em 29/11/2026. É uma análise da documentação, sem relato de uso.</p>

    <h2>O que são tarefas agendadas e como diferem de um lembrete?</h2>
    <p>Um lembrete só toca na hora marcada com o texto que você digitou. A tarefa agendada roda o seu pedido naquele momento e devolve uma resposta nova, como um resumo ou uma lista de verificação. Se você precisa apenas lembrar de ligar para um cliente, o <a href="/artigos/google-tarefas-e-lembretes-no-celular-organizar-a-semana-com-ia-passo-a-passo">Google Tarefas no celular</a> resolve com menos esforço.</p>
    <p>A ajuda da OpenAI também descreve tarefas de monitoramento, que verificam se algo mudou e notificam quando aparece uma atualização relevante. Elas podem usar informações de execuções anteriores e parar quando uma condição definida é atingida. Um exemplo dado pela empresa é pedir aviso quando uma encomenda for entregue.</p>
    <p>Isso é um primeiro degrau de agente: a IA age sem você abrir a conversa. Quem ainda mistura os conceitos pode ver a <a href="/artigos/agente-de-ia-chatbot-ou-automacao-qual-a-diferenca">diferença entre agente, chatbot e automação</a>. Já o <a href="/artigos/agente-de-ia-pessoal-gemini-spark-o-que-delegar-e-o-que-nao">guia sobre o Gemini Spark</a> trata de delegações maiores, que pedem mais cuidado.</p>

    <h2>Quantas tarefas agendadas o ChatGPT e o Gemini permitem?</h2>
    <p>A tabela resume o que cada empresa publica. Os dados foram verificados em 29/11/2026 na <a href="https://help.openai.com/pt-br/articles/10291617-scheduled-tasks-in-chatgpt" target="_blank" rel="noopener noreferrer">ajuda de tarefas agendadas da OpenAI</a> e na <a href="https://support.google.com/gemini/answer/16316416?hl=pt-BR" target="_blank" rel="noopener noreferrer">ajuda de ações agendadas do Gemini</a>.</p>
    <table>
      <thead>
        <tr><th>Item</th><th>ChatGPT</th><th>Gemini</th></tr>
      </thead>
      <tbody>
        <tr><td>Tarefas ativas</td><td>3 (Free e Go), 5 (Plus), 10 (Business e Edu), 15 (Pro e Enterprise)</td><td>Até 10 ao mesmo tempo</td></tr>
        <tr><td>Frequência</td><td>Free: no máximo 1 vez por dia. Planos pagos elegíveis: até 1 vez por hora, com horário exato</td><td>A página não informa o mínimo e cita usos diários e semanais</td></tr>
        <tr><td>Disparo por evento</td><td>Gmail, Slack ou GitHub, em Plus, Pro, Business, Enterprise e Edu</td><td>A página não cita</td></tr>
        <tr><td>Quem tem</td><td>Usuários elegíveis, conforme conta, app e configurações do espaço de trabalho</td><td>Contas pessoais, em liberação gradual, e edições qualificadas do Workspace</td></tr>
        <tr><td>Exigência</td><td>Permissão de notificação para receber avisos no navegador ou celular</td><td>Histórico ligado</td></tr>
      </tbody>
    </table>
    <p>Quando você chega ao teto no ChatGPT, precisa pausar ou excluir uma tarefa ativa antes de criar outra. A OpenAI avisa ainda que uma execução concluída pode consumir a cota do plano, mesmo sem publicar novidade. Vale entender <a href="/artigos/quanto-custa-um-agente-de-ia-tokens-limites-e-a-volta-da-cobranca-por-uso">quanto custa um agente de IA</a> e como funcionam os <a href="/artigos/limites-de-uso-do-gemini-janela-de-5-horas-planos-e-como-economizar">limites de uso do Gemini</a>.</p>

    <h2>Como criar uma tarefa agendada no ChatGPT</h2>
    <p>Há dois caminhos: pedir dentro de uma conversa, dizendo o que fazer e quando, ou usar a área própria. A ajuda lembra que o app de computador pode não mostrar essa área, e nesse caso a indicação é entrar pela versão web.</p>
    <ol>
      <li>Na web, abra <strong>Agendadas</strong> na barra lateral.</li>
      <li>Selecione <strong>Nova tarefa</strong>.</li>
      <li>Escreva a instrução completa e escolha quando ela deve rodar.</li>
      <li>Em <strong>Configurações &gt; Notificações</strong>, escolha aviso por push, e-mail ou os dois.</li>
    </ol>
    <p>Para editar, pausar ou excluir, selecione o título da tarefa na conversa e use o painel que se abre. Em Notificações, a opção <strong>Gerenciar tarefas</strong> leva à lista completa. Apagar a conversa pausa a tarefa, e uma tarefa também pode parar por inatividade ou porque precisa de uma ação sua.</p>
    <h3>O que não funciona</h3>
    <p>As tarefas agendadas não aceitam conversas por voz, GPTs nem conversas bloqueadas, tema do guia sobre <a href="/artigos/chats-bloqueados-no-chatgpt-como-proteger-conversas-e-limites">chats bloqueados no ChatGPT</a>. Uma tarefa criada dentro de um projeto também não acessa os arquivos enviados ou guardados nele. Se a resposta depende de um documento, confira isso antes de confiar no resultado.</p>

    <h2>Como criar uma ação agendada no Gemini</h2>
    <p>No Gemini, o pedido nasce na própria conversa. Antes, confirme que o Histórico está ativado, porque a ajuda diz que o recurso fica indisponível sem ele. Como a liberação é gradual, a função pode ainda não aparecer na sua conta.</p>
    <ol>
      <li>Acesse gemini.google.com.</li>
      <li>Digite o pedido, dizendo quando e com que frequência ele deve rodar.</li>
      <li>Clique em <strong>Enviar</strong>.</li>
      <li>Leia o resumo que o Gemini devolve e confira horário e repetição.</li>
    </ol>
    <p>Para gerenciar, vá à barra lateral e clique em <strong>Programado</strong>. No menu <strong>Mais</strong> ficam as opções Pausar, Retomar e Excluir. Para editar, abra o item, altere o formulário e salve, ou peça a mudança no chat daquela programação.</p>
    <p>O conteúdo é preparado um pouco antes do horário de entrega (a <a href="https://support.google.com/gemini/answer/16316416?hl=en" target="_blank" rel="noopener noreferrer">versão em inglês da ajuda</a> fala em até uma hora antes). Por isso, dados que mudam rápido podem chegar velhos. Ações baseadas em localização usam o lugar onde foram criadas, e ações paradas por um tempo podem ser desativadas automaticamente. Se o pedido usa outro app, ele precisa estar ligado, como explica o guia de <a href="/artigos/apps-conectados-do-gemini-agenda-maps-e-youtube-como-usar">apps conectados do Gemini</a>.</p>

    <h2>3 prompts prontos para tarefas agendadas</h2>
    <p>Um pedido agendado roda sem você por perto para corrigir. Escreva cinco coisas: a ação, o horário com o fuso, a fonte, o formato e a regra de silêncio. Troque os trechos entre colchetes e leia a primeira entrega com atenção.</p>
    <h3>Resumo diário com fonte</h3>
    <pre><code>Todos os dias às 7h30, horário de Brasília, resuma as notícias sobre [tema do seu trabalho] publicadas nas últimas 24 horas. Traga no máximo 5 itens. Em cada um: o fato em uma frase, a data, o nome da fonte e o link. Se não houver notícia nova com link, escreva apenas "sem novidade hoje". Não complete com notícia antiga nem com opinião.</code></pre>
    <h3>Monitoramento de uma página</h3>
    <pre><code>Uma vez por dia, confira a página [endereço oficial]. Só me avise se mudar [prazo, preço ou regra]. No aviso, mostre como era, como ficou e a data da conferência. Pare em [data final]. Se não conseguir abrir a página, diga isso claramente e não presuma que nada mudou.</code></pre>
    <h3>Revisão semanal sem dados sensíveis</h3>
    <pre><code>Toda segunda-feira às 8h, horário de Brasília, monte um roteiro de revisão da semana com até 10 itens: contas a conferir, retornos a clientes, estoque a repor e um gasto que posso cortar. Não peça senha, número de conta nem nome de cliente. Termine perguntando qual item vem primeiro.</code></pre>
    <p>O resumo diário ainda exige checagem, porque um link citado pode não confirmar a frase ao lado. O roteiro para conferir <a href="/artigos/noticias-pelo-chatbot-de-ia-o-que-o-reuters-institute-mostra-e-como-checar-a-fonte">notícias recebidas por chatbot</a> ajuda nessa etapa.</p>

    <h2>Exemplo com números: três tarefas em uma loja de Goiânia</h2>
    <p>Imagine a dona de uma loja de roupas em Goiânia usando o ChatGPT gratuito, com custo de assinatura de R$ 0 e o teto de 3 tarefas. A primeira é um resumo diário sobre o varejo de moda. A segunda acompanha uma vez por dia a página de regras do marketplace onde ela vende. A terceira é a revisão de segunda-feira.</p>
    <p>Os números a seguir são suposições para você trocar pelos seus. Em 30 dias, o resumo gera 30 entregas, o monitoramento avisa 2 vezes e a revisão chega 4 vezes. São 36 entregas e, a 3 minutos de leitura e conferência cada uma, 108 minutos no mês, ou 1 hora e 48 minutos.</p>
    <p>Essa conta mostra que tarefa automática também cobra tempo. Defina um prazo de 14 dias e anote, em cada entrega, se ela levou a alguma decisão. A tarefa que não gerou ação deve virar semanal ou ser excluída. Para encaixar a leitura no dia, veja como <a href="/artigos/como-usar-ia-para-criar-rotina-diaria-produtiva">montar uma rotina diária com IA</a>.</p>
    <p>Se o limite apertar, junte pedidos parecidos antes de pensar em assinatura. Um resumo com duas seções ocupa uma vaga em vez de duas. Quem quiser avaliar um plano pago deve conferir o preço do dia na página oficial.</p>

    <h2>Erros comuns e cuidados antes de confiar</h2>
    <p>A OpenAI orienta a não colocar informações de saúde, dados financeiros, senhas, números de conta ou outros dados pessoais sensíveis no título ou nas instruções. A recomendação faz sentido em qualquer ferramenta. O risco cresce quando a tarefa é compartilhada: quem tem o link de uma conta pessoal pode ler as instruções.</p>
    <p>Ações que enviam mensagem ou alteram dados externos podem exigir aprovação no ChatGPT, e a tarefa fica pausada até você revisar. Não trate essa pausa como defeito. Antes de liberar acessos, defina <a href="/artigos/permissoes-de-agentes-de-ia-o-que-liberar-o-que-travar-e-quando-pedir-aprovacao">o que o agente pode fazer sem perguntar</a>.</p>
    <ul class="checklist">
      <li>O pedido diz horário, fuso, fonte, formato e quando ficar em silêncio.</li>
      <li>Nenhuma senha, documento ou dado de cliente aparece no texto.</li>
      <li>A primeira entrega foi comparada com a fonte original.</li>
      <li>Cotação, estoque ou outro dado que muda rápido é conferido na hora.</li>
      <li>Há uma data no calendário para revisar e apagar tarefas sem uso.</li>
    </ul>
    <div class="callout-box callout-warn"><span class="callout-label">Atenção</span><p>E-mails e páginas lidos pela IA podem trazer instruções escondidas. Entenda o <a href="/artigos/prompt-injection-risco-de-ia-que-le-paginas-e-emails">risco de prompt injection</a> antes de ligar uma tarefa à sua caixa de entrada.</p></div>

    <p>Comece com uma única tarefa de baixo risco, leia as entregas por duas semanas e só então crie a próxima. Se um erro puder causar prejuízo a alguém, veja antes <a href="/artigos/quando-o-agente-de-ia-erra-quem-responde-cdc-contrato-e-o-que-fazer">quem responde quando o agente de IA erra</a>.</p>
  `,
  faq: [
    {
      question: "Tarefas agendadas no ChatGPT são de graça?",
      answer:
        "A ajuda da OpenAI, conferida em 29/11/2026, inclui o plano Free entre os elegíveis, com até 3 tarefas ativas e frequência máxima de uma vez por dia. A disponibilidade depende da conta, do aplicativo e da versão. Disparos por evento, como um e-mail novo, ficam fora dos planos Free e Go.",
    },
    {
      question: "Quantas ações agendadas o Gemini permite?",
      answer:
        "A página oficial informa até 10 ações agendadas ativas ao mesmo tempo. O recurso exige o Histórico ligado e está em liberação gradual para contas Google pessoais. Contas de trabalho ou escola precisam de uma edição do Google Workspace que dê acesso. O limite conta as ações ativas, então revise a lista antes de criar outra.",
    },
    {
      question: "Por que a ação agendada do Gemini não aparece ou parou?",
      answer:
        "Pela ajuda do Google, há três causas prováveis. A liberação é gradual e pode não ter chegado à sua conta. O Histórico pode estar desligado, o que torna o recurso indisponível. E uma ação sem uso por um tempo pode ter sido desativada automaticamente, mas dá para reativá-la.",
    },
    {
      question: "O ChatGPT consegue repetir uma tarefa de hora em hora?",
      answer:
        "Nos planos pagos elegíveis, a ajuda informa tarefas recorrentes com frequência de até uma vez por hora e horários exatos de entrega. No plano Free, o máximo é uma execução por dia. Antes de pedir repetição alta, lembre que execuções podem consumir a cota do plano.",
    },
    {
      question: "Como pausar ou excluir uma tarefa agendada?",
      answer:
        "No ChatGPT, selecione o título da tarefa na conversa e use o painel, ou abra a área Agendadas. No Gemini pela web, clique em Programado na barra lateral, abra o menu Mais e escolha Pausar ou Excluir. Pausar interrompe as execuções sem apagar a programação.",
    },
  ],
};
