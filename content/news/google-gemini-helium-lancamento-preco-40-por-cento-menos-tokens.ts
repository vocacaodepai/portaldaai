import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "google-gemini-helium-lancamento-preco-40-por-cento-menos-tokens",
  title: "Gemini Helium chega com o preço do Hydrogen e gasta 40% menos tokens",
  summary:
    "O Google lançou o Gemini Helium: US$ 1,50 por milhão de tokens de entrada, contexto de 1 milhão e acesso grátis no app. Veja o que mudou e o que é dado do Google.",
  author: "Bruno Danello",
  sourceName: "Google, Google AI Studio",
  sourceUrl:
    "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
  date: "2026-12-20",
  publishedAt: "2026-12-20T08:55:00-03:00",
  topic: "lancamentos",
  imageQuery: "Google Gemini logo",
  content: `
    <p>O Google lançou na sexta-feira, 18 de dezembro, o Gemini Helium, um modelo pensado para trabalho de alto volume, como agentes que chamam ferramentas o dia inteiro. O preço na API ficou igual ao do antecessor: US$ 1,50 por milhão de tokens de entrada e US$ 7,50 por milhão de saída. A mudança está no consumo: no ajuste padrão, o Google afirma que o Helium iguala a nota máxima do Hydrogen gastando mais de 40% menos tokens de saída.</p>
    <p>O anúncio foi assinado por Koray Kavukcuoglu, vice-presidente sênior do Google DeepMind e arquiteto-chefe de IA da empresa. A liberação é global e começou no mesmo dia, na API, no app Gemini e em parte dos produtos do Google.</p>

    <figure>
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/45/Gemini_language_model_logo.png" alt="Logotipo do Gemini, família de modelos de IA do Google" loading="lazy" />
      <figcaption>Foto: Google / Wikimedia Commons (domínio público)</figcaption>
    </figure>

    <h2>O que se sabe</h2>
    <p>O Google descreve o Helium como inteligência de ponta com velocidade e eficiência, para fluxos de trabalho de alta frequência e chamadas de ferramentas. Ele roda bem como subagente: um modelo maior, como o <a href="/noticias/google-lanca-gemini-4-neon-preco-api-programacao">Gemini Neon</a>, divide o trabalho e o Helium executa as partes em paralelo. É também o modelo padrão do novo agente do Gemini.</p>
    <p>Na documentação do Google AI Studio, ele aparece como sucessor do <a href="/noticias/google-lanca-gemini-4-hydrogen-gratis-busca-app-preco">Gemini 4 Hydrogen</a>, lançado em novembro. A janela de contexto é de 1 milhão de tokens, com limite padrão de 64 mil tokens por requisição, e há cinco níveis de raciocínio: mínimo, baixo, médio, alto (o padrão) e xhigh, o mais profundo. Segundo o Google, em capacidades de segurança cibernética, biologia e ciência, o Helium fica no patamar do <a href="/noticias/google-gemini-4-argon-lancamento-preco">Gemini Argon</a>.</p>

    <h2>Preço na API e o que vale para o seu bolso</h2>
    <p>A tabela do Google AI Studio traz os valores por milhão de tokens, idênticos aos do Hydrogen em todas as faixas:</p>
    <ul>
      <li>Padrão (pago): US$ 1,50 de entrada e US$ 7,50 de saída;</li>
      <li>Batch e Flex: US$ 0,75 de entrada e US$ 3,75 de saída;</li>
      <li>Prioridade: US$ 2,70 de entrada e US$ 13,50 de saída;</li>
      <li>Cache de contexto: US$ 0,075 no padrão e US$ 0,135 na prioridade.</li>
    </ul>
    <p>O preço de saída inclui os tokens de raciocínio: a página avisa que todo token processado é cobrado, inclusive o do pensamento do modelo. Por isso a promessa de gastar menos pesa mais do que parece. Se a resposta usa 40% menos tokens com a mesma qualidade, a conta de quem roda milhares de chamadas por dia cai sem o preço de tabela mudar. Para uma conta em reais, o valor depende do dólar do dia e do imposto da sua fatura de nuvem.</p>
    <p>Existe ainda um plano gratuito na API, com entrada, saída e cache sem custo. O detalhe que importa para empresas: na camada gratuita, o Google informa que o conteúdo enviado pode ser usado para melhorar seus produtos. Na camada paga, não.</p>

    <h2>Onde dá para usar o Helium</h2>
    <p>Segundo o Google, a liberação cobre estes pontos:</p>
    <ul>
      <li><strong>Desenvolvedores:</strong> Gemini API, Google AI Studio e Google Antigravity;</li>
      <li><strong>App Gemini:</strong> todos os usuários, e quem não paga recebe o Helium pela seleção automática, quando o sistema entende que ele é o mais adequado ao pedido;</li>
      <li><strong>Modo IA da Busca:</strong> assinantes do Google AI Pro e do Ultra;</li>
      <li><strong>Google Workspace:</strong> alguns recursos para assinantes de planos empresariais elegíveis, e outros para quem tem AI Pro e Ultra;</li>
      <li><strong>Agente do Gemini:</strong> o Helium é o modelo padrão.</li>
    </ul>
    <p>Quem já usa o agente do Gemini no trabalho, tema da nossa notícia sobre o <a href="/noticias/google-agente-gemini-workspace-claude-minis-empresas">agente Gemini com opção de usar o Claude</a>, passa a ter o Helium por baixo sem precisar escolher nada.</p>

    <h2>Os números de desempenho são do próprio Google</h2>
    <p>Na versão 5.1 do índice de inteligência da Artificial Analysis, o Google informa 55 pontos para o Helium no nível xhigh, contra 50 do Hydrogen. No Code Arena WebDev, da Arena, a nota subiu de 1.699 para 1.755. No Agent Arena, no nível xhigh, o Google diz que o modelo termina as tarefas em 43% menos tempo e 17% menos custo, a US$ 1,25 por tarefa contra US$ 2,42, sem nomear o modelo usado na comparação.</p>
    <p>Em testes de agentes e de contexto longo, os números do Google são estes:</p>
    <ul>
      <li>Agents' Last Exam: 74,3%, contra 67,3% do Hydrogen;</li>
      <li>HLE-Diamond: 64,7%, contra 58,8%;</li>
      <li>GraphWalks, com 256 mil a 1 milhão de tokens: 86,8%, contra 58,5%;</li>
      <li>SWE-sweep, com o Antigravity e subagentes: 18,9%, contra 13,5%.</li>
    </ul>
    <p>Em testes internos de programação, a empresa diz que o custo estimado cai de 20% a 30% no nível médio e que as respostas ficam até duas vezes mais rápidas no xhigh. Desenvolvedores teriam cancelado ou revertido 40% menos edições do modelo. Não confunda esse 40% com o dos tokens de saída: são duas medidas diferentes.</p>
    <p>A maior parte da comparação é contra o Hydrogen, e o texto do Google não coloca o Helium ao lado de modelos de outras empresas. Parte dos números vem de benchmarks de terceiros, outra parte é interna, e a página traz depoimentos de clientes escolhidos pelo próprio Google. Não vimos teste independente até agora.</p>

    <h2>O que o Google diz sobre segurança</h2>
    <p>A empresa afirma que ataques de injeção de comandos, em que uma página ou arquivo tenta enganar o agente, tiveram sucesso em 1,3% dos casos no benchmark da Gray Swan, contra 3,7% do Hydrogen. Em testes de biologia feitos pela mesma empresa, os ataques bem-sucedidos foram cerca de três vezes menos frequentes. O modelo também teria recusado menos perguntas legítimas de ciência de nível de pós-graduação: 3,9%, contra 6,3%. Em tarefas impossíveis, ele contornaria as restrições metade das vezes. Todos esses números são do Google e dos parceiros que ele cita. Os links para o cartão do modelo e para o relatório de segurança estão no anúncio, e não os analisamos nesta matéria.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>O Google não detalhou os limites de uso do Helium no app Gemini para quem não paga, nem em quais países o Modo IA e os recursos do Workspace chegam primeiro. A informação de que o Helium vai substituir o Hydrogen por completo aparece só em sites secundários: o Google fala em "sucessor", mas não em data de desligamento do modelo anterior. Também não há preço do AI Pro em reais no anúncio.</p>
    <p>A economia de 40% em tokens vale para o nível de raciocínio padrão. Em tarefas que exigem o xhigh, o consumo e o custo podem ser outros, e a conta real depende do seu tipo de trabalho.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se você paga API do Gemini para automatizar atendimento, planilhas ou resumos, o Helium é o primeiro candidato para testar: o preço de tabela não muda e a promessa é de resposta mais curta e mais rápida. Rode as suas dez tarefas mais comuns nos dois modelos e compare o custo total, não só a nota nos benchmarks.</p>
    <p>Para quem usa só o app, a mudança é silenciosa: o Gemini passa a escolher o modelo sozinho. Se está em dúvida entre assinar o Gemini, o ChatGPT ou o Claude, veja o comparativo <a href="/artigos/chatgpt-claude-gemini-qual-ia-escolher">ChatGPT, Claude ou Gemini: qual IA escolher</a>. E, para tirar mais de um modelo rápido, vale revisar <a href="/artigos/prompt-engineering-como-escrever-comandos-que-funcionam">como escrever comandos que funcionam</a>: pedido claro gasta menos tokens, em qualquer plano.</p>
  `,
  faq: [
    {
      question: "O que é o Gemini Helium?",
      answer:
        "É um modelo do Google lançado em 18 de dezembro de 2026, voltado a trabalho de alto volume e agentes. Sucede o Gemini 4 Hydrogen, tem contexto de 1 milhão de tokens e é o modelo padrão do novo agente do Gemini.",
    },
    {
      question: "Quanto custa o Gemini Helium na API?",
      answer:
        "No plano padrão pago, US$ 1,50 por milhão de tokens de entrada e US$ 7,50 por milhão de saída, o mesmo do Hydrogen. Batch e Flex custam metade, e a faixa de prioridade custa US$ 2,70 e US$ 13,50. Há também uma camada gratuita na API.",
    },
    {
      question: "Dá para usar o Gemini Helium de graça?",
      answer:
        "Sim, em parte. Na API existe camada gratuita, em que o Google pode usar o conteúdo para melhorar produtos. No app Gemini, quem não paga recebe o Helium pela seleção automática, quando o sistema o considera adequado ao pedido.",
    },
    {
      question: "O Helium é melhor que o Hydrogen?",
      answer:
        "Pelos números do próprio Google, sim: nota maior em vários testes e mais de 40% menos tokens de saída no ajuste padrão. Mas a comparação é feita sobretudo contra o Hydrogen, e não há teste independente até agora.",
    },
  ],
};
