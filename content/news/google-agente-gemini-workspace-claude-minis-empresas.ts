import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "google-agente-gemini-workspace-claude-minis-empresas",
  title: "Google leva agente Gemini a empresas, com opção de usar o Claude",
  summary:
    "O agente Gemini chega ao Google Workspace e a planos para equipes, com agentes auxiliares chamados minis. Veja quem recebe e os limites da fase beta.",
  author: "Bruno Danello",
  sourceName: "Google Cloud, Google Workspace",
  sourceUrl: "https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent",
  date: "2026-12-10",
  publishedAt: "2026-12-10T08:32:00-03:00",
  imageQuery: "Googleplex headquarters",
  topic: "lancamentos",
  content: `
    <p>O Google começou em 9 de dezembro de 2026 a liberar o agente Gemini para empresas de todos os tamanhos, em etapas, na web e no celular. O <a href="https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent" target="_blank" rel="noopener noreferrer nofollow">comunicado do Google Cloud</a>, assinado pelo presidente da divisão, Thomas Kurian, também abre a porta para modelos concorrentes: o administrador pode ativar o Claude Opus 5.5 e o Claude Sonnet 5.5, da Anthropic.</p>

    <p>O agente recebe um objetivo, em vez de um passo a passo, e executa o trabalho por vários aplicativos. O Google já o tinha apresentado em outubro para clientes de acesso antecipado. A novidade agora é a chegada ao Google Workspace, o pacote com Gmail, Drive, Documentos e Planilhas usado por muitos pequenos negócios.</p>

    <figure><img src="https://upload.wikimedia.org/wikipedia/commons/3/32/Googleplex_HQ_%28cropped%29.jpg" alt="Prédio da sede do Google, o Googleplex, em Mountain View, na Califórnia" loading="lazy" /><figcaption>Foto: Asoundd / Wikimedia Commons (CC BY-SA 4.0)</figcaption></figure>

    <h2>O que o agente Gemini faz no Workspace</h2>
    <p>No Gmail, um e-mail urgente de cliente pode ser entregue ao agente com um clique. Ele busca o cronograma no Drive e deixa a resposta pronta para você revisar. Outros exemplos do Google: juntar um mês de conversas com fornecedores numa planilha de orçamento e transformar duas semanas de mensagens de um projeto em apresentação.</p>
    <p>Para marcar uma reunião com gente de fora, o agente identifica os participantes, redige o convite e para antes de enviar. Depois da sua aprovação, acompanha as respostas, procura um horário e pede um novo "ok" antes de disparar o convite da agenda. Tarefas agendadas continuam rodando na nuvem com o computador fechado.</p>

    <h2>Minis: agentes auxiliares com e-mail próprio</h2>
    <p>O anúncio traz os "minis", agentes menores dedicados a uma função ou projeto. O mini pessoal trabalha só para você, acessa apenas o que você liberar e não envia mensagem para fora sem sua aprovação. O mini de equipe funciona como um colega: ganha conta e e-mail próprios (algo como nome@agents.suaempresa.com), agenda e espaço no Drive.</p>
    <p>Ele começa sem acesso a nenhum dado privado e só enxerga as pastas, conversas e salas que alguém compartilhar. Os minis estão em prévia. Segundo o blog do Workspace, os de equipe vêm primeiro e os pessoais chegam em ondas nas próximas semanas.</p>

    <h2>Quem recebe e quanto custa</h2>
    <p>De acordo com o <a href="https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace" target="_blank" rel="noopener noreferrer nofollow">blog do Google Workspace</a>, a liberação começa pelos clientes novos que assinam sozinhos:</p>
    <table>
      <thead><tr><th>Situação da conta</th><th>O que recebe</th></tr></thead>
      <tbody>
        <tr><td>Cliente novo no Business Standard ou Business Plus</td><td>Agente dentro dos apps do Workspace, na web e no celular</td></tr>
        <tr><td>Cliente novo no Business Starter</td><td>Só o agente avulso, na web e no celular</td></tr>
        <tr><td>Cliente atual de planos Business e Enterprise elegíveis</td><td>Chega nas próximas semanas, ou antes pelo programa Gemini Beta</td></tr>
        <tr><td>Enterprise Starter, Education e contas pessoais Google One</td><td>Ficam fora desta primeira fase</td></tr>
      </tbody>
    </table>
    <p>Quem usa outro pacote de escritório pode assinar o Team Standard, com teste grátis de 30 dias para até cinco usuários, ou o Team Premium, com cinco vezes mais uso. Os posts não trazem preços nem dizem se há cobrança extra no Workspace. Também não citam o Brasil nem informam os idiomas atendidos.</p>

    <h2>Claude e OpenAI dentro do produto do Google</h2>
    <p>A escolha de modelos depende do administrador, que precisa ativar os externos. O Claude já pode ser habilitado pelo Google Cloud, e modelos da OpenAI devem entrar em prévia dentro do agente na semana seguinte ao anúncio. O Google já tinha levado <a href="/noticias/openai-modelos-google-cloud-model-garden-codex">modelos da OpenAI ao seu catálogo de nuvem</a> em outubro.</p>
    <p>O roteamento automático descrito no comunicado alterna entre modelos Gemini 4: passos repetitivos vão para os mais baratos e a análise complexa vai para os mais fortes. O texto não diz que o agente escolhe sozinho o Claude ou um modelo da OpenAI, nem como esse uso é cobrado. Para conhecer os dois modelos citados, veja o que mudou no <a href="/noticias/anthropic-lanca-claude-opus-5-5-mais-barato-rapido">Claude Opus 5.5</a> e no <a href="/noticias/anthropic-lanca-claude-sonnet-5-5">Claude Sonnet 5.5</a>.</p>

    <h2>Os limites da fase beta que o administrador precisa ler</h2>
    <p>A <a href="https://knowledge.workspace.google.com/p/gemini-agent-beta" target="_blank" rel="noopener noreferrer nofollow">página de ajuda sobre o beta</a> dos agentes pessoais e de equipe é mais cautelosa que o anúncio. Ela diz que essa fase não tem garantia de disponibilidade nem suporte técnico e que os agentes não são indicados para operações críticas ou repositórios sensíveis. Há outras restrições temporárias:</p>
    <ul>
      <li>As regras contra vazamento de dados (DLP) do Workspace não examinam os pedidos, a memória, as respostas dos agentes nem os dados de conectores de terceiros.</li>
      <li>O Google Vault, usado para guarda e auditoria, não cobre as tarefas e o histórico desses agentes.</li>
      <li>Mesmo com o Workspace Intelligence desligado para Gmail ou Drive, os agentes ainda podem acessar esses dados para responder.</li>
      <li>Desativar o Gemini Beta não apaga nem interrompe os agentes já criados, e não existe um botão único para suspender todos.</li>
      <li>Não há armazenamento ou processamento de dados por região.</li>
    </ul>
    <p>O blog do Workspace afirma que o conteúdo das contas não passa por revisão humana nem treina os modelos Gemini sem permissão explícita. Essa frase fala dos modelos do Google. Antes de ativar o Claude, peça por escrito as condições de tratamento de dados que valem para ele.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se a sua empresa já paga o Workspace, o agente pode aparecer sem ninguém ter contratado um projeto de IA. Isso ajuda em tarefas como cobrar resposta de fornecedor ou montar relatório semanal, mas pede uma decisão sobre acesso antes do primeiro uso. Um agente que lê sua caixa de entrada vê contratos, dados de clientes e senhas esquecidas em e-mails antigos.</p>
    <p>Um roteiro prudente para começar:</p>
    <ol>
      <li>Teste com uma tarefa de baixo risco, como resumir um projeto já encerrado.</li>
      <li>Mantenha a aprovação manual para tudo que sai da empresa.</li>
      <li>No mini de equipe, compartilhe uma pasta específica, nunca o Drive inteiro.</li>
      <li>Defina uma pessoa responsável por cada agente e revise a lista todo mês.</li>
    </ol>
    <p>O guia sobre <a href="/artigos/agente-de-ia-pessoal-gemini-spark-o-que-delegar-e-o-que-nao">o que delegar a um agente de IA</a> ajuda no primeiro item, e o texto sobre <a href="/artigos/colar-dados-da-empresa-no-chatgpt-o-que-o-funcionario-pode-fazer">dados da empresa em ferramentas de IA</a> serve de base para a regra interna. Quem presta serviço de automação para pequenos negócios também ganha assunto para conversar com clientes, como no caso dos <a href="/artigos/agentes-no-workspace-studio-servico-de-automacao-para-pequenas-empresas">agentes no Workspace Studio</a>.</p>

    <h2>O que acompanhar nas próximas semanas</h2>
    <p>O primeiro marco é a prévia dos modelos da OpenAI. O Google também previu a liberação dos minis ao longo de dez dias e limites de uso maiores para as novas funções durante o beta, até 31 de janeiro de 2027. Controles extras de residência de dados e conformidade para setores regulados ficam para o começo de 2027. Faltam o preço em reais, o suporte em português e a data em que cada conta brasileira vai ver o agente.</p>
  `,
};
