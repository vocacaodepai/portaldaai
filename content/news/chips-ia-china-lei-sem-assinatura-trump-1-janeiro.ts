import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "chips-ia-china-lei-sem-assinatura-trump-1-janeiro",
  title: "Trava de chips de IA à China vira lei sem a assinatura de Trump",
  summary:
    "Trump não assinou nem vetou, e a lei passa a valer em 1º de janeiro: os chips de IA mais potentes dos EUA ficam proibidos para a China. Veja o que muda.",
  author: "Bruno Danello",
  sourceName: "Associated Press, CBS News",
  sourceUrl:
    "https://www.yahoo.com/news/politics/articles/trump-says-won-t-sign-215410752.html",
  date: "2026-12-31",
  publishedAt: "2026-12-31T16:29:00-03:00",
  topic: "regulacao",
  imageQuery: "Nvidia data center GPU chip",
  content: `
    <p>A lei dos Estados Unidos que proíbe exportar os chips de inteligência artificial mais potentes para a China entra em vigor nesta sexta-feira, 1º de janeiro de 2027, sem a assinatura de Donald Trump. O presidente anunciou no domingo (27) que não vai assinar o Export Controls Modernization Act of 2026 e que também não vai vetar o texto. Segundo a <a href="https://www.yahoo.com/news/politics/articles/trump-says-won-t-sign-215410752.html" target="_blank" rel="noopener noreferrer nofollow">Associated Press</a>, ele chamou o projeto de "ridiculous" e disse que deixaria a "misguided Legislation" (legislação equivocada, em tradução livre) seguir adiante.</p>

    <h2>O que se sabe</h2>
    <p>Pela Constituição americana, um projeto aprovado pelo Congresso vira lei se o presidente não assinar nem vetar em dez dias, sem contar os domingos. O Congresso enviou o texto à Casa Branca em 21 de dezembro, e a contagem termina na virada do ano. Antes disso, o projeto tinha passado pelo <a href="/noticias/senado-aprova-pacote-controle-exportacao-chips-ia-camara-segunda">Senado por consenso no dia 20</a> e depois pela Câmara, por 331 votos a 0.</p>
    <p>Na quinta-feira anterior ao anúncio, Trump tinha dito que assinaria, de acordo com a AP. No domingo, mudou: afirmou que a lei é desnecessária, porque o governo já teria os poderes de que precisa, e que ela prejudica seriamente a relação com a China. Também disse que Pequim vai abandonar um compromisso de comprar produtos agrícolas americanos, como trigo e soja.</p>
    <p>Os principais pontos, segundo a <a href="https://www.cbsnews.com/news/export-controls-modernization-act-ai-chips-china/" target="_blank" rel="noopener noreferrer nofollow">CBS News</a> e a AP:</p>
    <ul>
      <li>O Departamento de Comércio fica obrigado a negar licenças para vender os processadores de IA mais avançados à China, Belarus, Cuba, Irã, Coreia do Norte e Rússia. Isso inclui a linha Blackwell, da Nvidia, no caso chinês.</li>
      <li>Chips menos avançados ainda podem ser licenciados, como o H200, também da Nvidia.</li>
      <li>Em até um ano, chips e servidores de data center exportados precisam ter um mecanismo para confirmar que não foram desviados, como a verificação de localização.</li>
      <li>O governo terá de criar regras sobre o acesso remoto de clientes chineses, e de alguns outros países, a capacidade de computação avançada.</li>
      <li>A multa máxima sobe de cerca de US$ 374 mil para US$ 1,2 milhão por violação, e o prazo para o governo processar passa de cinco para dez anos.</li>
    </ul>
    <p>O texto também trata das máquinas usadas para fabricar chips: os EUA vão trabalhar com países aliados para que esses equipamentos não cheguem aos países considerados de risco.</p>


    <h2>De onde veio o pacote</h2>
    <p>A lei reúne três propostas que já circulavam no Congresso. A Chip Security Act, do senador republicano Tom Cotton, cuida do rastreamento dos chips exportados. A AI Overwatch Act, apoiada pela democrata Elizabeth Warren e pelo republicano Jim Banks, aperta o controle sobre a venda de processadores avançados à China. A MATCH Act trata dos equipamentos de fabricação e da cooperação com aliados. Os parlamentares tentaram primeiro incluir os controles no projeto anual de defesa. Como ele travou, o pacote foi separado e votado sozinho, nos últimos dias antes do recesso, com apoio dos dois partidos.</p>

    <h2>O que ainda não está confirmado</h2>
    <p>As reportagens não informam quando começa a valer cada exigência, fora o prazo de um ano para o mecanismo contra desvio. Várias regras dependem de regulamentação do Departamento de Comércio, e não se sabe com que rigor um governo que criticou a lei vai aplicá-la.</p>
    <p>A China avisou que pode retaliar. A CBS, citando a Reuters, informa que Pequim avalia restringir a exportação de terras raras, matéria-prima de ímãs e componentes eletrônicos, mas nada foi anunciado oficialmente. Sobre a Nvidia, a avaliação citada pela CBS é que o efeito no resultado tende a ser pequeno, já que a empresa não conta com receita de data center na China em sua projeção atual.</p>

    <h2>Por que isso importa para você</h2>
    <p>Para quem usa ChatGPT, Claude ou Gemini no Brasil, nada muda na sexta. A lei trata de chips, máquinas e acesso a computação, sem tocar nos aplicativos. O Brasil não está na lista dos países barrados.</p>
    <p>O ponto de atenção é para quem compra infraestrutura. Se o seu negócio pretende montar servidores próprios ou contratar uma empresa local que faça isso, a exigência contra desvio deve chegar aos equipamentos exportados ao longo de 2027. Vale perguntar ao fornecedor sobre prazo de entrega, documentação de origem e o que acontece se o equipamento mudar de endereço. O país já convive com outro controle: desde 19 de novembro, uma regra do Departamento de Comércio passou a <a href="/noticias/eua-exigem-licenca-chips-ia-brasil-data-centers">exigir licença para o envio de chips de IA a data centers no Brasil</a>.</p>
    <p>Há ainda o efeito indireto no preço. Se a China responder cortando insumos, o custo de hardware pode subir, e isso costuma chegar às assinaturas e à cobrança por uso de API. Por enquanto é um risco, sem número que permita calcular.</p>
    <p>Na leitura do Portal da AI, o placar ajuda a entender por que Trump não vetou: com aprovação unânime nas duas casas, o Congresso tinha votos de sobra para derrubar um veto. O governo perde margem para negociar a venda de chips avançados como moeda de troca com Pequim, algo que apareceu nas conversas em torno da <a href="/noticias/china-libera-bytedance-alibaba-comprar-chips-nvidia">liberação de compras de chips Nvidia por ByteDance e Alibaba</a> e da <a href="/noticias/nvidia-pausa-chips-ia-china-l20-rtx-pro-reuters">pausa nos envios da Nvidia à China</a>.</p>
    <p>O pano de fundo é o contrabando. Casos como o do <a href="/noticias/nvidia-executivo-contrabando-chips-china-eua">empresário acusado de desviar servidores com chips Nvidia</a> deram força à exigência de rastreamento, e é ela que deve ser acompanhada de perto quando o Departamento de Comércio publicar as regras. Os próximos sinais a observar são a resposta oficial de Pequim e o cronograma dessas regras.</p>
  `,
  faq: [
    {
      question: "Como a lei vale se Trump não assinou?",
      answer:
        "Nos EUA, um projeto aprovado pelo Congresso vira lei se o presidente não assinar nem vetar em dez dias, sem contar domingos. Trump disse em 27 de dezembro que não faria nenhum dos dois, e o texto passa a valer em 1º de janeiro de 2027.",
    },
    {
      question: "A lei proíbe todo chip de IA para a China?",
      answer:
        "Não. Ela manda negar licenças para os processadores mais avançados, como a linha Blackwell da Nvidia. Modelos menos potentes, como o H200, ainda podem ser vendidos com licença do Departamento de Comércio.",
    },
    {
      question: "O que muda para o Brasil?",
      answer:
        "O Brasil não está entre os países barrados e o uso de ferramentas como ChatGPT e Gemini não muda. Quem compra servidores de IA deve acompanhar a exigência de mecanismo contra desvio, que precisa estar em vigor em até um ano.",
    },
  ],
};
