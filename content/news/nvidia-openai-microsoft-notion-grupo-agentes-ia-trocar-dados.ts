import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "nvidia-openai-microsoft-notion-grupo-agentes-ia-trocar-dados",
  title: "Nvidia, OpenAI, Microsoft e Notion criam grupo para agentes trocarem dados",
  summary:
    "Segundo a Bloomberg, Nvidia, OpenAI, Microsoft e Notion formaram um grupo para que agentes de IA de empresas diferentes passem dados e contexto entre si.",
  author: "Bruno Danello",
  sourceName: "Bloomberg, Briefs, Yahoo Finance",
  sourceUrl: "https://www.briefs.co/news/nvidia-microsoft-openai-and-notion-form-consortium-to-let-ai/",
  date: "2026-12-08",
  publishedAt: "2026-12-08T16:45:00-03:00",
  imageQuery: "Nvidia headquarters Santa Clara",
  topic: "negocios",
  content: `
    <p>Nvidia, OpenAI, Microsoft e Notion formaram um grupo para facilitar a troca de dados e de contexto entre agentes de inteligência artificial de empresas diferentes. A informação saiu em 7 de dezembro de 2026, numa reportagem da Bloomberg repercutida por <a href="https://www.briefs.co/news/nvidia-microsoft-openai-and-notion-form-consortium-to-let-ai/" target="_blank" rel="noopener noreferrer nofollow">Briefs</a> e pelo <a href="https://finance.yahoo.com/technology/ai/articles/nvidia-openai-microsoft-reportedly-form-183649823.html" target="_blank" rel="noopener noreferrer nofollow">Yahoo Finance</a>. As empresas não confirmaram o anúncio em comunicado próprio nas matérias lidas.</p>

    <h2>O que se sabe</h2>
    <p>O grupo se compromete a ampliar o apoio a padrões novos e já existentes que permitam a um agente levar dados e contexto de um serviço para outro. As quatro empresas enviaram uma carta convidando outras organizações a entrar, segundo a reportagem. O texto da carta não foi reproduzido nas páginas que lemos, e não há prazo para adesão.</p>
    <p>A motivação, nas palavras de Ivan Zhao, fundador do Notion, é prática: "Até agora, não há uma boa forma de garantir que eles sejam realmente interoperáveis". Zhao também disse que a empresa se preocupa com "o que o agente lê e escreve". Na prática, hoje quem troca de agente costuma ter de entregar de novo instruções e documentos. Segundo as reportagens, os agentes do Notion já geram mais dados do que os usuários humanos da plataforma.</p>
    <p>Quem não entrar no grupo ainda poderá ficar compatível por meio de uma API, de acordo com as matérias. Kari Briski, da Nvidia, afirmou que a iniciativa "não vai ser uma empresa", sinalizando que o plano não é criar um negócio novo.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se você usa mais de um assistente, como um agente de código, um de escritório e outro de atendimento, sabe o custo de repetir tudo a cada troca. Um padrão comum reduziria esse retrabalho e diminuiria o risco de ficar preso a uma única empresa só porque seu histórico mora lá. Para freelancers e pequenos negócios, isso significa poder testar ferramentas novas sem perder o que já foi configurado.</p>
    <p>Os blocos que já existem ajudam a entender o cenário. O <a href="/artigos/mcp-model-context-protocol-o-que-e-e-como-conecta-agentes-de-ia">MCP, protocolo que conecta agentes a ferramentas</a>, e as <a href="/artigos/agent-skills-padrao-aberto-o-que-sao-skills-de-agentes-de-ia-e-por-que-importam">Agent Skills como padrão aberto</a> são exemplos de peças que o setor já usa. O Portal da AI também mostrou como o criador do Figma <a href="/noticias/figma-dylan-field-mcp-nao-e-protocolo-perfeito-20-parceiros">avalia que o MCP não é um protocolo perfeito</a>, e como a Anthropic abriu um <a href="/noticias/anthropic-lanca-claude-marketplace-2000-plugins">marketplace com 2 mil plugins</a> e a OpenAI levou <a href="/noticias/openai-chatgpt-plugins-extensoes-app-devday">plugins e extensões ao ChatGPT</a>.</p>
    <p>Na prática, o que muda para o leitor brasileiro hoje é pouco: ainda não há produto, só intenção declarada. Mas vale conferir, ao escolher uma ferramenta de agente, se ela exporta seus dados e aceita padrões abertos. Essa é a pergunta que o grupo tenta transformar em regra.</p>

    <h2>O contexto: muitos padrões, pouca conversa entre eles</h2>
    <p>As matérias lembram que a ideia de padronizar agentes não é nova. Citam o padrão de plugins da OpenAI, apresentado em agosto, o Personal Agent Protocol da Sierra, de outubro, e o OpenShell da Nvidia, de 1º de dezembro. Cada iniciativa resolve um pedaço do problema, mas nenhuma garante, sozinha, que um agente de uma empresa entenda o que outro deixou pronto.</p>
    <p>É daí que vem a leitura do Portal da AI sobre o movimento: o gargalo deixou de ser só a qualidade do modelo e passou a ser o que acontece em volta dele. Memória, instruções, arquivos e permissões ficam presos em cada produto, e isso funciona como uma barreira de saída. Um grupo que junta uma fabricante de chips, a dona do ChatGPT, uma big tech de software e uma plataforma de produtividade tem peso para empurrar o mercado, mas também tem interesses diferentes. Cada uma quer que o padrão favoreça seus próprios produtos, e é por isso que os detalhes técnicos importam mais do que o anúncio.</p>
    <p>Essa é uma análise nossa, não uma afirmação das empresas. As reportagens não dizem que o objetivo seja reduzir a dependência de um fornecedor: dizem que o objetivo é facilitar a troca de dados e de contexto. O efeito prático para o usuário, se o plano der certo, pode acabar sendo o mesmo.</p>

    <h2>O que muda para quem trabalha com agentes</h2>
    <p>Quem monta fluxos de trabalho com agentes, seja para atendimento, código ou rotina de escritório, deve começar a separar o que é seu do que é da ferramenta. Guarde instruções, modelos de prompt e documentos de referência em arquivos que você controla, em formatos simples. Se um padrão comum sair, migrar será bem mais fácil para quem já mantém tudo organizado. Se o padrão não sair, o cuidado continua útil, porque protege seu trabalho caso um serviço mude preço ou regra.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>As reportagens não trazem nome formal para o grupo, estrutura de governança, regras de adesão nem especificação técnica. Também não está claro se o MCP, hoje o padrão mais conhecido, será adotado como base: as páginas falam em apoiar padrões "novos e existentes", sem citar um deles. Quanto à presença de outras empresas, só as quatro foram citadas como membros, e nenhuma matéria diz se Google ou Anthropic receberam o convite ou vão assinar.</p>
    <p>Há ainda divergência de detalhe entre as fontes. Charles Lamanna, da Microsoft, aparece como vice-presidente corporativo em alguns textos e como vice-presidente executivo em outros, e as matérias divergem sobre se o Notion lançou a ideia ou entrou depois. Como as empresas não responderam aos pedidos de comentário, o Portal da AI trata o caso como informação reportada, não como anúncio oficial.</p>

    <h2>O que observar nas próximas semanas</h2>
    <p>Três sinais dirão se a iniciativa é séria: um comunicado oficial com nome e regras, a adesão de Google e Anthropic, e uma especificação técnica pública que dê para testar. Sem esses itens, o risco é virar mais um padrão concorrente numa área que já tem vários. Se eles aparecerem, a portabilidade de dados entre agentes pode se tornar critério de compra, ao lado de preço e qualidade.</p>
  `,
};
