import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "anthropic-adia-pre-treino-proximo-modelo-amodei-lei-bloquear-ia",
  title: "Anthropic adia treino do próximo modelo e pede lei com poder de veto",
  summary:
    "Dario Amodei revela que a Anthropic adiou o pré-treino do próximo modelo para janeiro e propõe lei nos EUA com poder de bloquear lançamentos de IA.",
  author: "Bruno Danello",
  sourceName: "Dario Amodei, Fox Business",
  sourceUrl: "https://darioamodei.com/post/we-must-pace-the-frontier-part-2",
  date: "2026-11-30",
  publishedAt: "2026-11-30T16:27:00-03:00",
  topic: "regulacao",
  imageQuery: "Dario Amodei",
  content: `
    <p>A Anthropic, dona do Claude, adiou em pelo menos seis semanas o pré-treino do seu próximo modelo de inteligência artificial, de novembro para janeiro. A informação é do próprio presidente-executivo, Dario Amodei, em um ensaio chamado "We Must Pace the Frontier, Part 2" (algo como "Precisamos dosar o ritmo da fronteira, parte 2"), publicado nesta segunda-feira, 30 de novembro, segundo a Fox Business.</p>

    <p>No mesmo texto, ele conta que a empresa pausou recentemente o lançamento geral de novos modelos de ponta e propõe uma lei nos Estados Unidos que daria ao governo poder para barrar lançamentos e até o uso interno de sistemas considerados perigosos.</p>

    <h2>O que se sabe</h2>

    <p>Pré-treino é a fase longa e cara em que o modelo aprende a base de tudo, antes dos ajustes que o transformam em um assistente. Amodei afirma que a Anthropic decidiu exigir um padrão mais alto de alinhamento (o quanto o modelo se comporta como deveria) e de segurança antes de começar a próxima geração. O tempo extra serve principalmente para proteger melhor os pesos do modelo, os arquivos que concentram o que ele aprendeu, e melhorar o alinhamento.</p>

    <p>O executivo diz que o adiamento não foi provocado por nenhum incidente de segurança nem por uma suspeita concreta de que algum tenha ocorrido. E avisa que o prazo será estendido se a empresa não estiver satisfeita com o progresso até janeiro. A pesquisa interna em menor escala não parou.</p>

    <p>Sobre os produtos, o ensaio informa que a Anthropic segurou o lançamento geral de novos modelos de fronteira, empurrando algumas estreias, até melhorar os classificadores de uso indevido, filtros que tentam identificar pedidos perigosos. Segundo Amodei, eles ainda não estavam no nível que modelos mais capazes exigem. A implantação interna completa de um modelo de ponta também foi adiada.</p>

    <p>A empresa relata ainda outras medidas:</p>

    <ul>
      <li>Dezenas de profissionais das equipes que aumentam a capacidade dos modelos foram deslocados para alinhamento, segurança e monitoramento, e mais de 100 estão em processo de mudança.</li>
      <li>Mais de 18 mil problemas de segurança foram encontrados e corrigidos nos sistemas internos.</li>
      <li>Treinos e usos internos passaram a ter avaliações de risco, que hoje funcionam como condição para rodadas bem mais poderosas.</li>
      <li>Como experimento, cada modelo que avance a fronteira ficará 14 dias sem ser usado em pesquisas para melhorar as gerações seguintes. Trabalhos de segurança continuam permitidos.</li>
    </ul>

    <figure><img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Dario_Amodei_at_TechCrunch_Disrupt_2023_03.jpg" alt="Dario Amodei, presidente-executivo da Anthropic, em evento do TechCrunch em 2023"><figcaption>Foto: TechCrunch / Wikimedia Commons (CC BY 2.0)</figcaption></figure>

    <h2>As cinco regras que Amodei quer transformar em lei</h2>

    <p>A segunda metade da novidade é política. Amodei esboça uma lei para empresas que estejam na fronteira da IA, ou perto dela, com cinco pontos:</p>

    <ol>
      <li><strong>Avaliação de risco obrigatória</strong> sempre que começar o treino ou o uso interno de um novo modelo de ponta, com divulgação de incidentes graves.</li>
      <li><strong>Testes e auditoria</strong> por órgãos do governo ou entidades licenciadas, cobrindo biologia, cibersegurança e perda de controle. O governo poderia bloquear lançamentos, treinos e usos internos, seguindo um processo administrativo definido.</li>
      <li><strong>Avaliadores embutidos</strong>, com acesso parecido ao de um funcionário, em todas as empresas de fronteira.</li>
      <li><strong>Limite de velocidade</strong> para o autoaperfeiçoamento (IA usada para construir a próxima IA): espera inicial de talvez 60 a 90 dias, que um órgão poderia aumentar bastante.</li>
      <li><strong>Controle de ritmo</strong>, de preferência bloqueando modelos que atinjam certo nível de capacidade sem as proteções correspondentes.</li>
    </ol>

    <p>O texto defende que a lei federal sirva principalmente como piso, deixando os estados livres para ir além na maior parte dos temas, e que cumprir as regras não livre as empresas de responder na Justiça por danos. Amodei também pede ao Congresso a aprovação de três projetos que apertam o controle de exportação de chips e equipamentos, voltados à China.</p>

    <p>Ele não defende parar a IA. Escreve que interromper ou pausar o desenvolvimento é inviável e indesejável, mas que é preciso reduzir a velocidade o suficiente para atravessar com segurança o trecho mais arriscado.</p>

    <h2>O que muda em relação ao que a empresa já dizia</h2>

    <p>Em setembro, o primeiro ensaio sobre o tema ganhou <a href="/noticias/amodei-altman-musk-pedem-desaceleracao-ia">apoio público de Sam Altman e Elon Musk</a>. Entre os passos propostos estavam os avaliadores embutidos, medida que a Anthropic passou a aplicar ao dar à <a href="/noticias/anthropic-metr-acesso-nivel-funcionario-auditoria-externa">organização METR acesso de funcionário</a>. Agora a mudança de ritmo aparece também no calendário de treino.</p>

    <p>A proposta legal também se desenha de outro jeito. No <a href="/noticias/anthropic-projeto-lei-seguranca-ia-bloquear-modelo-50-mortes">rascunho noticiado em outubro</a>, descrito pela imprensa americana, a suspensão dependeria de um juiz federal diante de risco iminente de mais de 50 mortes ou de US$ 1 bilhão em danos. O ensaio fala em processo administrativo, não cita esses limites e admite bloquear um modelo capaz demais e sem proteção suficiente, mesmo sem perigo imediato.</p>

    <p>Há ainda um recado ao <a href="/noticias/trump-ceos-ia-assinam-acordo-autorregulacao-casa-branca">acordo voluntário assinado na Casa Branca</a>. Amodei o considera um passo útil, mas afirma que a autorregulação das grandes empresas não basta: só a lei obrigaria todos, porque uma única companhia que abandone o combinado já expõe o público.</p>

    <h2>O que ainda não está confirmado</h2>

    <ul>
      <li>Quais lançamentos foram adiados, por quanto tempo e quando a pausa termina. O ensaio não dá nomes nem datas para as estreias.</li>
      <li>Se o pré-treino começará de fato em janeiro, já que a própria empresa admite estender o prazo.</li>
      <li>A verificação externa dos números. As medidas são relatadas pela Anthropic, e a maioria é descrita como experimento ou ação individual, sem compromisso permanente.</li>
      <li>O futuro da proposta. Não há obrigação em vigor criada por esse texto, e a própria empresa diz não saber se ou quando uma lei será aprovada.</li>
      <li>Os efeitos para a concorrência. Uma regra voltada só à fronteira atinge poucas companhias, entre elas a própria Anthropic, e críticos podem ler a ideia como barreira a rivais. É uma questão aberta, que o debate no Congresso teria de enfrentar.</li>
    </ul>

    <h2>Por que isso importa para você</h2>

    <p>Quem usa o Claude no trabalho não encontra no ensaio nenhum anúncio de desligamento, mudança de preço ou corte de limite nos modelos já disponíveis. O efeito provável está no calendário: a próxima geração mais poderosa pode demorar mais a chegar. Se um projeto seu depende de um recurso que "deve sair no modelo novo", planeje com o que funciona hoje.</p>

    <p>Para quem tem um negócio apoiado em IA, a nossa leitura é que o ritmo de lançamentos deixou de ser previsível. Vale testar mais de um fornecedor, guardar seus prompts fora da ferramenta e saber qual é a segunda opção. O comparativo entre <a href="/artigos/chatgpt-claude-gemini-qual-ia-escolher">ChatGPT, Claude e Gemini</a> ajuda nessa escolha.</p>

    <p>No Brasil, a discussão serve de referência para o marco legal da IA. Auditoria externa, poder de bloqueio e responsabilidade por danos são perguntas que qualquer país precisa responder. O guia sobre a <a href="/artigos/lei-de-ia-no-brasil-o-que-muda-para-quem-usa">lei de IA no Brasil</a> explica o que está em jogo para quem usa essas ferramentas.</p>
  `,
  faq: [
    {
      question: "A Anthropic parou de desenvolver inteligência artificial?",
      answer:
        "Não. Segundo Dario Amodei, a empresa adiou o pré-treino do próximo modelo de novembro para janeiro e segurou alguns lançamentos, mas manteve a pesquisa interna em menor escala. Ele escreve que parar ou pausar o desenvolvimento da IA é inviável e indesejável.",
    },
    {
      question: "O Claude vai sair do ar ou mudar por causa do adiamento?",
      answer:
        "O ensaio não anuncia desligamento, alteração de preço nem corte de limite nos modelos já disponíveis. As medidas tratam de modelos novos: o pré-treino da próxima geração, o lançamento geral de modelos de fronteira e o uso deles em pesquisa interna.",
    },
    {
      question: "A lei proposta por Amodei já está valendo?",
      answer:
        "Não. São cinco princípios sugeridos pelo presidente-executivo da Anthropic para uma futura legislação. Nenhuma obrigação foi criada pelo texto, e a empresa afirma não saber se ou quando uma lei desse tipo será aprovada nos Estados Unidos.",
    },
  ],
};
