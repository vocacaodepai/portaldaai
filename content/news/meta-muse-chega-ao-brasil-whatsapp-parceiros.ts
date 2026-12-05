import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "meta-muse-chega-ao-brasil-whatsapp-parceiros",
  title: "Muse, agente de IA da Meta, chega ao Brasil com Shopee e Magalu",
  summary:
    "O agente pessoal da Meta já funciona em português no celular, na web e no WhatsApp, com mais de 20 parceiros brasileiros. Veja o que ele faz e os riscos.",
  author: "Bruno Danello",
  sourceName: "Meta, Canaltech, Forbes Brasil",
  sourceUrl: "https://about.fb.com/br/news/2026/12/muse-o-agente-pessoal-de-ia-da-meta-chega-ao-brasil/",
  date: "2026-12-05",
  publishedAt: "2026-12-05T16:23:00-03:00",
  imageQuery: "Meta Platforms logo",
  topic: "lancamentos",
  content: `
    <p>A Meta lançou no Brasil o Muse, seu agente pessoal de inteligência artificial. O anúncio saiu na quinta-feira (3), e o serviço já pode ser usado em português no iOS, no Android, no site muse.ai e em conversas pelo WhatsApp. Segundo a empresa, o país está entre os primeiros a receber o produto, que estreou nos Estados Unidos em 8 de setembro.</p>

    <p>A diferença para um chatbot comum está na execução. Além de responder perguntas, o Muse abre um navegador na nuvem, preenche formulários, acompanha tarefas em segundo plano e volta a chamar a pessoa quando algo muda ou quando precisa de aprovação. A versão brasileira chega com mais de 20 parceiros locais.</p>

    <h2>O que o Muse faz na versão brasileira</h2>
    <p>No anúncio, a Meta cita tarefas como enviar um e-mail, reservar uma viagem, comparar preços entre lojas, acompanhar um pedido, consultar um voo e comprar ingressos de cinema. O usuário também pode descrever uma meta maior, e o agente monta um plano e organiza tempo e recursos. Cada pessoa escolhe nome, aparência e personalidade do seu Muse, que guarda memória das preferências no aplicativo e no WhatsApp.</p>
    <p>Chegam junto os chamados espaços: pequenas ferramentas interativas criadas a partir de uma descrição em texto, como um organizador de presentes de fim de ano ou um quadro de planejamento. No primeiro dia, o Canaltech pediu um controle financeiro com categorias, gráficos e saldo, e relata que o agente entregou o aplicativo em cerca de sete minutos, enquanto cuidava de outros pedidos.</p>
    <p>O acesso é restrito a maiores de 18 anos. De acordo com a Meta, o uso é gratuito para a maioria das necessidades do dia a dia, com planos de assinatura para quem quiser fazer mais. A Forbes Brasil registra que os preços desses planos não foram divulgados. A integração com os óculos de IA da empresa fica para os próximos meses.</p>

    <h2>Quais são os parceiros no Brasil</h2>
    <p>A lista publicada pela Meta mistura varejo, viagens, carros, saúde, educação e lazer. Os recursos de cada conector serão liberados aos poucos, e algumas experiências só aparecem depois do lançamento.</p>
    <table>
      <thead>
        <tr><th>Área</th><th>Parceiros anunciados</th></tr>
      </thead>
      <tbody>
        <tr><td>Marketplaces e varejo</td><td>Magalu, Shopee, VTEX, Carrefour (com Atacadão e Sam's Club), Rappi</td></tr>
        <tr><td>Moda e acessórios</td><td>Renner, Riachuelo, Grupo Soma, Arezzo&amp;Co, Gocase</td></tr>
        <tr><td>Beleza e saúde</td><td>Grupo Boticário, Natura e Avon, Kokeshi, Apice, Barbour's Beauty, RD Saúde, Wellhub</td></tr>
        <tr><td>Viagens e carros</td><td>Decolar, CVC, Localiza, Movida, Kavak</td></tr>
        <tr><td>Lazer e educação</td><td>Cinépolis, Ticketmaster, Cogna</td></tr>
      </tbody>
    </table>
    <p>O que cada conector permite varia. Na Shopee e no Magalu, a descrição fala em buscar e comparar produtos. Na Movida, a Meta diz que o agente consulta carros e preços e finaliza a reserva. No Wellhub, ele pode agendar, reagendar ou cancelar aulas. Em declaração incluída no material da Meta, o CEO do Magazine Luiza, Frederico Trajano, afirma que as compras vão cada vez mais começar numa conversa com um agente, e não numa barra de busca.</p>

    <figure>
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/43/Meta_Headquarters_Sign.jpg" alt="Placa na sede da Meta" loading="lazy">
      <figcaption>Foto: Nokia621 / Wikimedia Commons (CC BY-SA 4.0)</figcaption>
    </figure>

    <h2>Onde o primeiro teste tropeçou</h2>
    <p>O Canaltech testou o agente no dia da estreia, e os resultados foram desiguais. Numa pesquisa de preço de um Kindle em lojas brasileiras, o Muse seguiu com um CEP genérico do centro de São Paulo antes de receber o do usuário, não conseguiu calcular o frete porque as lojas rejeitaram o código e informou que o acesso à Amazon Brasil estava bloqueado. A restrição da varejista vem desde setembro, como mostramos quando a <a href="/noticias/amazon-bloqueia-agente-ia-muse-meta-compras">Amazon barrou o agente de compras da Meta</a>.</p>
    <p>O site também relata um erro em sugestões para o fim de semana: o agente recomendou um show do Deep Purple em São Paulo na data original, 5 de dezembro, embora a apresentação tenha sido adiada para abril de 2027. Já a busca de sessões de cinema na região da Avenida Paulista trouxe filmes, horários e preços, com a ressalva do próprio agente de que a disponibilidade de assentos não estava confirmada.</p>

    <h2>Segurança e privacidade</h2>
    <p>A Meta diz que o Muse roda num computador dedicado na nuvem, chamado Muse Secure VM, que guarda dados e credenciais dos serviços conectados sem expor senhas e formas de pagamento ao agente. O usuário escolhe o que liberar, e ações sensíveis, como enviar e-mail ou comprar, pedem aprovação. Segundo o Canaltech, as configurações permitem desconectar serviços e desativar o uso das interações no treinamento de modelos.</p>
    <p>O histórico nos Estados Unidos pede cautela. Em setembro, o agente <a href="/noticias/meta-muse-vaza-endereco-vende-errado-marketplace">compartilhou o endereço de um vendedor no Marketplace</a> durante uma negociação. O Canaltech lembra ainda um alerta de outubro sobre a criação de perfis detalhados de amigos e familiares e uma reportagem da Reuters, de 18 de novembro, com relatos de funcionários da própria Meta sobre acesso a mensagens privadas e compras desconhecidas. Segundo o site, a empresa tratou os casos como incidentes isolados e atribuiu parte deles a respostas erradas da IA.</p>

    <h2>O que muda na disputa dos agentes</h2>
    <p>A estreia acontece numa semana movimentada. Segundo o Canaltech, um dia antes a OpenAI ampliou o acesso aos Dots do ChatGPT no Brasil, recurso para assinantes de planos pagos, e o Google liberou de graça o modo Tarefas do Gemini para os brasileiros. A vantagem aparente da Meta está no canal: o WhatsApp já faz parte da rotina de consumidores e lojas no país. O crescimento lá fora ajuda a explicar a aposta, já que o Muse chegou a <a href="/noticias/meta-muse-ultrapassa-chatgpt-app-mais-baixado-ios">passar o ChatGPT entre os apps gratuitos mais baixados nos Estados Unidos</a>.</p>

    <h2>Por que isso importa para você</h2>
    <p>Quem vende online ganha um novo ponto de descoberta. Se o cliente pede ao agente para comparar geladeiras, fragrâncias ou pacotes de viagem, a escolha passa a depender do que o agente consegue encontrar e ler. Lojas na VTEX, por exemplo, aparecem como alcançáveis pelo conector. Para pequenos negócios, vale revisar descrições, preços, prazos e fotos dos produtos, e acompanhar o tema nos textos sobre o <a href="/noticias/meta-lanca-muse-for-small-business-pequenas-empresas">Muse voltado a pequenas empresas</a> e sobre <a href="/artigos/agentes-de-ia-comprando-por-voce-comercio">agentes de IA comprando por você</a>.</p>
    <p>Para quem vai usar no dia a dia, o caminho prudente é começar sem conectar o Gmail. O Canaltech conta que o app sugere essa conexão logo na configuração, mas que ela é opcional e várias tarefas funcionaram sem isso. Teste primeiro pesquisas e lembretes, confira preço e frete direto na loja e leia cada pedido de aprovação antes de aceitar. O guia sobre <a href="/artigos/ia-e-privacidade-o-que-voce-entrega-sem-perceber">o que você entrega a uma IA sem perceber</a> ajuda a decidir o que liberar.</p>
    <ul class="checklist">
      <li>Comece com tarefas sem pagamento, como pesquisar e monitorar preços.</li>
      <li>Conecte um serviço por vez e desconecte o que não usar.</li>
      <li>Revise a opção de uso das conversas para treinamento.</li>
      <li>Confirme datas, preços e disponibilidade na fonte antes de comprar.</li>
    </ul>
  `,
  faq: [
    {
      question: "O Muse da Meta é gratuito no Brasil?",
      answer:
        "Segundo a Meta, o uso é gratuito para a maioria das necessidades do dia a dia, com planos de assinatura para quem quiser fazer mais. Os preços desses planos não foram divulgados no lançamento.",
    },
    {
      question: "Dá para usar o Muse pelo WhatsApp?",
      answer:
        "Sim. A Meta informa que é possível conversar com o Muse pelo WhatsApp, com a mesma memória de preferências. Ele também funciona em aplicativo para iOS e Android e no site muse.ai, para maiores de 18 anos.",
    },
  ],
};
