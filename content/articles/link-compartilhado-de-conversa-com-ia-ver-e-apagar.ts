import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "link-compartilhado-de-conversa-com-ia-ver-e-apagar",
  title: "Link compartilhado do ChatGPT, Gemini e Claude: como apagar",
  seoTitle: "Link compartilhado do ChatGPT: como ver e apagar",
  excerpt:
    "Veja como achar e apagar cada link compartilhado no ChatGPT, no Gemini e no Claude, o que quem recebe consegue ler e o que continua exposto depois.",
  metaDescription:
    "Aprenda a revisar e excluir um link compartilhado no ChatGPT, no Gemini e no Claude: menus, o que aparece para quem abre e o que a exclusão não desfaz.",
  category: "iniciantes",
  articleSubcategory: "apps-e-tarefas",
  date: "2026-11-30",
  readTime: 9,
  imageQuery: "smartphone chat message screen",
  seed: 2615,
  kind: "guia",
  author: "Bruno Danello",
  keyPoints: [
    "Em conta pessoal, quem tiver o link consegue abrir a conversa no ChatGPT, no Gemini e no Claude, mesmo sem ter recebido o endereço direto de você.",
    "Os três têm uma tela para apagar ou desligar links: Data controls no ChatGPT, Seus links públicos no Gemini e Privacy no Claude.",
    "Apagar o link corta o acesso dali em diante, mas não recolhe prints, cópias nem conversas que outra pessoa já salvou.",
  ],
  content: `
    <p>Para apagar um link compartilhado de conversa com IA, abra a lista de links nas configurações: Data controls no ChatGPT, Seus links públicos no Gemini ou Privacy no Claude. Apagar bloqueia novas visitas àquele endereço, mas não recolhe o que outra pessoa já leu, copiou ou salvou.</p>
    <p>O botão de compartilhar resolve em segundos o envio de um roteiro de viagem ou de uma dúvida de trabalho. O problema aparece meses depois, quando ninguém lembra quais conversas viraram página aberta. Os passos abaixo foram conferidos nas centrais de ajuda oficiais em 30/11/2026, e os menus podem mudar.</p>

    <h2>O que é um link compartilhado de conversa com IA?</h2>
    <p>É um endereço que abre uma página com o conteúdo de um chat. Quem recebe não entra na sua conta, porém lê o que está naquela página. Em conta pessoal, qualquer pessoa com o endereço consegue abrir, inclusive quem o recebeu repassado por terceiros.</p>
    <p>No ChatGPT, a <a href="https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq" rel="noopener noreferrer" target="_blank">ajuda da OpenAI sobre links compartilhados</a> informa que a cópia de uma conta pessoal traz o conteúdo existente quando o link é criado ou atualizado. Mensagens novas só entram se você escolher atualizar. Em espaços de trabalho (Business, Enterprise e Edu, por exemplo), só membros do mesmo espaço abrem, mas o link pode passar a mostrar mensagens escritas depois.</p>
    <p>Gemini e Claude também congelam a página no momento do compartilhamento em contas comuns. No Claude, desligar e compartilhar de novo atualiza a cópia com as mensagens recentes. Se você ainda está escolhendo entre os três assistentes, o <a href="/artigos/chatgpt-claude-gemini-qual-ia-escolher">comparativo entre ChatGPT, Claude e Gemini</a> ajuda a decidir pelo uso.</p>
    <p>Atenção a um detalhe: endereço difícil de adivinhar continua sendo público. Basta alguém colar o link em um grupo, fórum ou rede social para o alcance sair do seu controle.</p>

    <h2>O que quem recebe consegue ver em cada assistente</h2>
    <p>As regras não são iguais, principalmente para arquivos e imagens. Antes de enviar, confira a tabela e depois abra a prévia ou o próprio link em uma janela anônima do navegador, para ver o que um estranho veria.</p>
    <table>
      <thead>
        <tr><th>Ponto</th><th>ChatGPT (conta pessoal)</th><th>Gemini</th><th>Claude (Free, Pro, Max e Ultra)</th></tr>
      </thead>
      <tbody>
        <tr><td>Quem abre</td><td>Qualquer pessoa com o link</td><td>Qualquer pessoa com o link</td><td>Qualquer pessoa com o link, sem precisar de conta</td></tr>
        <tr><td>Alcance</td><td>Conversa ou uma resposta isolada, conforme a opção</td><td>Conversa na íntegra</td><td>Mensagens enviadas até o compartilhamento</td></tr>
        <tr><td>Arquivos e imagens</td><td>Imagens compatíveis e arquivos enviados podem aparecer</td><td>Imagens podem ser vistas e baixadas</td><td>Arquivo anexado fica de fora, a conversa sobre ele aparece</td></tr>
        <tr><td>Continuar a conversa</td><td>Sim, em cópia privada de quem abriu</td><td>Sim, com exceções (Gems e menores de 18 anos)</td><td>Não, é só leitura</td></tr>
      </tbody>
    </table>
    <p>No Gemini, a <a href="https://support.google.com/gemini/answer/13743730?hl=pt-BR" rel="noopener noreferrer" target="_blank">página de ajuda sobre compartilhar conversas</a> avisa que documentos do Canvas, imagens e vídeos gerados na conversa vão junto. Seu nome e sua conta não são adicionados ao endereço nem à página. Se você usou um Gem, o nome dele aparece, e as instruções entram apenas se você escolher incluir.</p>
    <p>Anonimato de conta não apaga o que está escrito. Nome, telefone, endereço ou salário digitados no chat continuam visíveis. Quem usa o <a href="/artigos/gemini-canvas-como-criar-documentos-apps-e-slides">Gemini Canvas para montar documentos</a> precisa revisar o arquivo gerado, além das mensagens.</p>

    <h2>Como apagar um link compartilhado no ChatGPT</h2>
    <p>Os nomes de menu abaixo estão como aparecem na ajuda oficial em inglês. No aplicativo em português, procure os equivalentes traduzidos.</p>
    <ol>
      <li>Abra Settings (Configurações).</li>
      <li>Entre em Data controls, a área de controle de dados.</li>
      <li>Em Shared links, escolha Manage.</li>
      <li>Para um item, use Delete shared link. Para remover todos, abra More actions e escolha Delete all shared links.</li>
    </ol>
    <p>A lista reúne links de conversas, que começam com chatgpt.com/share/, e de tarefas programadas, que começam com chatgpt.com/s/. O link de uma tarefa mostra título, instruções completas, horário e fuso original. Quem criou <a href="/artigos/tarefas-agendadas-no-chatgpt-e-gemini">tarefas agendadas no ChatGPT ou no Gemini</a> deve revisar essas instruções antes de enviar.</p>
    <p>Três situações enganam. Bloquear um chat não apaga o link que já existia, então os <a href="/artigos/chats-bloqueados-no-chatgpt-como-proteger-conversas-e-limites">chats bloqueados do ChatGPT</a> não substituem a exclusão. Desligar a opção de melhorar o modelo também não mexe nos links. E apagar a conversa original remove o link dela, mas o link de uma tarefa programada ligada ao chat continua disponível até ser apagado à parte.</p>
    <p>Não há data de validade configurável: exclua o link quando o acesso deixar de ser necessário. A exclusão não afeta a conversa original nem a cópia que outra pessoa já salvou.</p>

    <h2>Onde ficam os links públicos do Gemini</h2>
    <p>No computador, acesse gemini.google.com, clique em Configurações, na parte de baixo, e depois em Seus links públicos. No fim da linha desejada, escolha Excluir link público. A opção Excluir todos os links limpa a lista de uma vez.</p>
    <p>No aplicativo para Android, o caminho passa por Menu, sua foto ou inicial do perfil, Configurações e Seus links públicos. Quem usa iPhone encontra uma aba própria na mesma página de ajuda do Google.</p>
    <p>Depois da exclusão, quem tentar abrir o endereço recebe o aviso de que a conversa não existe mais e é levado ao Gemini. O chat segue na sua atividade, não sai do histórico de quem interagiu com ele pelo link e não desaparece de sites onde alguém publicou o endereço.</p>
    <p>O caminho inverso funciona diferente: o link público dura enquanto a conversa estiver salva no histórico. Se qualquer parte dela for excluída, manualmente ou pela exclusão automática, o link também é removido. Para ajustar esses prazos, veja <a href="/artigos/apagar-historico-do-gemini-e-usar-chat-temporario">como apagar o histórico do Gemini</a>.</p>
    <p>Em contas de empresa ou escola, o botão pode não aparecer porque o administrador desativou o recurso. No aplicativo móvel, a ajuda também lista restrições para contas de trabalho ou escolares e para arquivos anexados que não sejam imagens.</p>

    <h2>Como desligar o compartilhamento no Claude</h2>
    <p>Na própria conversa, abra o menu Share, toque no seletor de visibilidade e troque de Public para Private. Nos planos Free, Pro, Max e Ultra, a lista completa fica em Settings, Privacy, com o botão Manage ao lado de Shared chats. Cada item mostra título, data e a opção Unshare, conforme o <a href="https://support.claude.com/en/articles/10593882-share-and-unshare-chats" rel="noopener noreferrer" target="_blank">passo a passo da Anthropic</a>.</p>
    <p>Contas Team e Enterprise não criam links públicos. Por padrão o chat circula dentro da organização, e um administrador pode permitir convites para pessoas específicas de fora.</p>
    <p>Sobre buscadores, o <a href="https://support.claude.com/en/articles/16762437-public-links-for-shared-chats" rel="noopener noreferrer" target="_blank">artigo oficial sobre links públicos do Claude</a> diz que as páginas levam a instrução noindex, que pede para não aparecerem nos resultados. A própria empresa ressalva que não controla cópias, serviços de arquivo nem todos os robôs da internet.</p>
    <div class="callout-box callout-warn">
      <span class="callout-label">Apareceu na busca?</span>
      <p>Desligue o compartilhamento primeiro. Depois, no caso do Google, a Anthropic indica a ferramenta de remoção de conteúdo desatualizado para acelerar a saída do resultado. Cópias em outros sites precisam ser pedidas a cada responsável.</p>
    </div>

    <h2>Exemplo: um orçamento que foi parar no grupo do bairro</h2>
    <p>Considere um caso hipotético. Carla vende bolos em Belo Horizonte e usa a versão gratuita do ChatGPT, em conta pessoal, para calcular preços. Na conversa, ela informou custo de R$ 62 por bolo, preço de R$ 140 e o nome e o telefone de uma cliente com encomenda de R$ 420, três unidades.</p>
    <p>A margem bruta ali é de R$ 78 por bolo, ou cerca de 56% do preço, sem contar gás, energia e entrega. Carla enviou o link à sócia, que o repassou por engano a um grupo com 200 pessoas. Custos, margem e telefone ficaram legíveis para todos.</p>
    <p>A correção segue esta ordem: apagar o link em Data controls, pedir a remoção da mensagem no grupo, avisar a cliente que o telefone circulou e refazer o material sem dados pessoais. Apagar o link impede novos acessos, mas não desfaz prints nem cópias salvas. Quem trata dados de clientes pode usar o <a href="/artigos/lgpd-para-pequeno-negocio-que-usa-ia-checklist-de-dados-de-clientes">checklist de LGPD para pequeno negócio</a> para avaliar o episódio.</p>
    <p>Na próxima vez, ela envia só o texto final por mensagem, com "Cliente A" no lugar do nome e sem a planilha de custos. A sócia recebe o que precisa e o histórico de cálculo continua na conta.</p>

    <h2>Revisão antes de enviar: dois prompts e um checklist</h2>
    <p>A IA pode ajudar a achar trechos sensíveis, desde que você confira tudo com os próprios olhos. Rode o primeiro pedido antes de criar o link. Como o pedido e a resposta passam a fazer parte da conversa, a instrução manda não repetir os dados.</p>
    <pre><code>Revise esta conversa inteira antes de eu compartilhá-la. Liste cada trecho com nome de pessoa, telefone, e-mail, endereço, documento, senha, valor financeiro, dado de saúde ou informação de empresa. Mostre onde aparece, sem repetir o dado completo. Se não encontrar, diga que a conferência manual continua necessária.</code></pre>
    <p>Quando a lista vier cheia, o melhor é não compartilhar aquele chat. Peça um texto limpo e envie só ele, ou abra uma conversa nova com o resultado.</p>
    <pre><code>Escreva uma versão final para enviar a outra pessoa, somente com o resultado útil. Troque nomes por Pessoa A e Pessoa B, retire contatos, documentos e valores internos e não cite as mensagens anteriores.</code></pre>
    <ul class="checklist">
      <li>Reli a conversa do começo ao fim, incluindo arquivos, imagens e documentos gerados.</li>
      <li>Não há senha, dado bancário, informação de saúde nem contato de terceiros.</li>
      <li>Sei se a conta é pessoal ou de trabalho e quem consegue abrir.</li>
      <li>Marquei um dia por mês para revisar a lista de links nos três assistentes.</li>
    </ul>
    <p>Senha enviada por engano pede troca imediata, mesmo com o link já excluído. Em chats de emprego, confira antes <a href="/artigos/colar-dados-da-empresa-no-chatgpt-o-que-o-funcionario-pode-fazer">quais dados da empresa você pode colar no ChatGPT</a>.</p>

    <h2>Erros comuns ao compartilhar chats</h2>
    <p>O primeiro é achar que apagar o link apaga a conversa. No ChatGPT e no Gemini, o chat continua na sua conta depois da exclusão do link, e no Claude a opção Unshare serve para revogar o acesso à cópia compartilhada. Para eliminar o conteúdo, apague também a conversa. Esse engano se soma a outros <a href="/artigos/5-erros-comuns-de-quem-esta-comecando-a-usar-ia">erros de quem está começando com IA</a>.</p>
    <p>O segundo é confundir treino com compartilhamento. A opção de <a href="/artigos/treino-de-ia-com-suas-conversas-como-desligar-no-gemini-e-no-claude">desligar o uso das conversas no treino</a> responde a outra pergunta: o que a empresa pode fazer com os dados. Ela não fecha uma página que você publicou.</p>
    <p>Outro deslize é compartilhar a conversa inteira quando bastava um parágrafo. Copiar o texto final para a mensagem evita expor tentativas, rascunhos e detalhes ditos no meio do caminho.</p>
    <p>Por fim, cuidado com o link que chega até você. Confira o domínio antes de abrir, não digite senha por pedido escrito dentro de uma conversa alheia e desconfie de instruções para baixar programas. O guia para <a href="/artigos/como-usar-ia-para-checar-mensagem-suspeita-e-evitar-golpes">checar mensagem suspeita com IA</a> mostra o que observar.</p>
    <p>Reserve dez minutos hoje para abrir as três listas e apagar o que já cumpriu a função. Depois, ajuste outros hábitos com o texto sobre <a href="/artigos/ia-e-privacidade-o-que-voce-entrega-sem-perceber">o que você entrega à IA sem perceber</a>. Mais guias práticos estão na categoria <a href="/categoria/iniciantes">IA para iniciantes</a>.</p>
  `,
  faq: [
    {
      question: "Como apagar um link compartilhado do ChatGPT?",
      answer:
        "Abra as configurações, entre em Data controls e escolha Manage em Shared links. Exclua um endereço específico ou, em More actions, todos de uma vez. O acesso por aquele link é interrompido, mas a conversa original permanece e cópias já salvas por outras pessoas continuam com elas.",
    },
    {
      question: "Quem tem o link consegue ver minhas outras conversas?",
      answer:
        "As centrais de ajuda descrevem o acesso ao conteúdo compartilhado, não à sua conta. No ChatGPT, a OpenAI informa que o link não dá acesso à conta de quem criou. Quem abre vê a página daquele chat ou resposta, então revise tudo o que está escrito nela.",
    },
    {
      question: "Apagar a conversa também apaga o link?",
      answer:
        "No ChatGPT, excluir a conversa remove o link dela, embora o link de uma tarefa programada precise ser apagado à parte. No Gemini, excluir qualquer parte do chat no histórico remove o link público. No Claude, desligue o compartilhamento pelo menu Share ou pelas configurações de privacidade.",
    },
    {
      question: "Link compartilhado aparece no Google?",
      answer:
        "A OpenAI afirma que as páginas não são destinadas à indexação, e a Anthropic diz que usa a instrução noindex. Nenhum desses cuidados torna o link privado. Quem recebe pode repassar o endereço, publicar em um fórum ou copiar o conteúdo para outro site.",
    },
    {
      question: "Arquivos anexados vão junto com o link?",
      answer:
        "Depende do assistente. No ChatGPT, imagens compatíveis e arquivos enviados podem aparecer na conversa compartilhada. No Gemini, imagens ficam visíveis e podem ser baixadas. No Claude, o arquivo anexado fica de fora, mas a conversa e as respostas sobre ele continuam legíveis.",
    },
  ],
  quiz: [
    {
      question: "Você excluiu um link compartilhado. O que acontece com a cópia que outra pessoa já salvou?",
      options: ["É apagada junto", "Continua com a pessoa", "Volta para a sua conta"],
      answer: 1,
      explanation: "A exclusão corta o acesso futuro pelo link, mas não recolhe o que já foi salvo, copiado ou fotografado.",
    },
    {
      question: "No ChatGPT, bloquear um chat apaga o link que já tinha sido criado?",
      options: ["Sim, na hora", "Só depois de um mês", "Não, o link precisa ser apagado à parte"],
      answer: 2,
      explanation: "Segundo a ajuda da OpenAI, quem pode abrir o link ainda vê o conteúdo compartilhado antes do bloqueio.",
    },
  ],
};
