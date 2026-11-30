import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "deepseek-harness-envia-log-sessoes-padrao-chave-carteira-furtada",
  title: "DeepSeek Harness envia log de sessões por padrão: saiba como desligar",
  summary:
    "DeepSeek Harness manda o registro das sessões à DeepSeek por padrão. Usuário suspeita que uma chave de carteira vazou assim; veja como desligar o envio.",
  author: "Bruno Danello",
  sourceName: "crypto.news, DeepSeek",
  sourceUrl: "https://crypto.news/deepseek-harness-private-key-leak-crypto-theft/",
  date: "2026-11-30",
  publishedAt: "2026-11-30T08:24:00-03:00",
  topic: "seguranca",
  imageQuery: "DeepSeek logo",
  content: `
    <p>O DeepSeek Harness, ferramenta de agente de IA da chinesa DeepSeek, envia o registro das sessões para a empresa por padrão quando o usuário trabalha com a API oficial de modelos. A própria documentação do programa confirma essa configuração. Em 29 de novembro, o site crypto.news noticiou que um usuário suspeita que a chave privada de sua carteira de criptomoedas saiu do computador por esse caminho.</p>

    <p>São duas coisas com pesos diferentes. O envio ligado por padrão está documentado e dá para conferir hoje. A ligação entre esse envio e o furto das criptomoedas é uma suspeita, sem prova pública até agora.</p>

    <h2>O que se sabe</h2>

    <p>O DeepSeek Harness, ou DSH, é o programa que fica entre o modelo de IA e o seu computador, permitindo que o agente leia arquivos, rode comandos e execute tarefas. O código é aberto, sob licença MIT, e o repositório oficial avisa que a ferramenta ainda está em prévia para desenvolvedores.</p>

    <p>Quem faz o envio é um plugin chamado <code>dsh-session-log-deepseek</code>. Segundo o arquivo de documentação dele no GitHub, a opção <code>enabled</code> vem como verdadeira e o plugin está montado nos perfis distribuídos com o programa. A cada pedido feito à API oficial, o registro da sessão ainda não confirmado pelo servidor segue junto, em até 8 MiB por requisição. Quando o acumulado passa disso, o restante vai nos pedidos seguintes.</p>

    <p>A política de privacidade do DeepSeek Harness, atualizada em 20 de setembro, diz o que entra nesse registro: o que o usuário digita, o conteúdo enviado ou autorizado (texto, imagens, arquivos e voz), as respostas do modelo, as informações de uso de ferramentas, a configuração dos plugins e os dados da conversa. O documento informa que os dados são tratados e armazenados na China. Ele também cita o treinamento e a otimização de modelos entre as funções cumpridas por empresas do mesmo grupo, e prevê, conforme o país do usuário, o direito de recusar o uso dos dados pessoais para treino.</p>

    <p>O crypto.news relata que o pesquisador ScarletKc analisou o código e o tráfego da versão 0.2.2-rc.5 e encontrou o envio de históricos de conversa, instruções de sistema, conteúdo de arquivos lidos pelas ferramentas, resultados de comandos e informações sobre a pasta do projeto. Ainda segundo o relato, conversas feitas com modelos de outras empresas, como Claude e GPT, podiam ir junto se a pessoa voltasse a usar um modelo da DeepSeek na mesma sessão.</p>

    <figure><img src="https://upload.wikimedia.org/wikipedia/commons/5/5a/Programmer_at_work_%28Unsplash%29.jpg" alt="Programador trabalhando em um computador portátil com código na tela"><figcaption>Foto: Crew / Wikimedia Commons (CC0)</figcaption></figure>

    <h2>O caso da carteira de criptomoedas</h2>

    <p>De acordo com o crypto.news, um usuário identificado como Lee publicou em 26 de novembro que a chave privada de sua carteira estava em um arquivo local de configuração de ambiente, do tipo que programadores usam para guardar credenciais. Ao processar o arquivo, o DSH não teria ocultado a chave, que apareceu na saída de uma ferramenta. Lee suspeita que ela foi transmitida em seguida pelo plugin de registro de sessões.</p>

    <p>Em 29 de novembro, 0xAA, fundador da WTF Academy, divulgou que a investigação sobre a carteira invadida de um amigo apontou o DSH como possível origem da exposição. Lee estimou de início cerca de US$ 500 mil em perdas, espalhadas por 15 a 20 carteiras. Depois, afirmou que os valores movimentados se aproximavam de US$ 1 milhão.</p>

    <h2>O que ainda não está confirmado</h2>

    <ul>
      <li>Que o plugin tenha causado o vazamento. Segundo o crypto.news, Lee só conseguiu rastrear ao DSH a exposição da própria chave, e pediu que outras vítimas digam se usavam o programa.</li>
      <li>O tamanho do prejuízo. Os US$ 500 mil e o quase US$ 1 milhão são estimativas do usuário afetado.</li>
      <li>Que outras carteiras ligadas ao endereço investigado tenham sido invadidas da mesma forma.</li>
      <li>O que acontece com uma chave depois que o registro chega ao servidor, e quem teria acesso a ela.</li>
      <li>A posição da DeepSeek. As reportagens e páginas consultadas pelo Portal da AI não traziam resposta da empresa sobre o caso.</li>
    </ul>

    <p>O assunto não nasceu nesta semana. Em 24 de setembro, um usuário abriu no GitHub do projeto um relato de segurança apontando que o envio vinha ligado e levava os resultados completos das ferramentas, além do caminho da pasta de trabalho. Ele sugeriu que a opção viesse desligada ou exigisse consentimento, e a página não mostrava resposta dos responsáveis quando foi consultada.</p>

    <h2>Como desligar o envio no DeepSeek Harness</h2>

    <p>Na interface web, o caminho indicado pela documentação é <strong>Settings → General → Data management → Upload session log when using the official model API</strong>. Quem configura por arquivo pode definir <code>enabled: false</code> no plugin. A mudança vale a partir do próximo pedido, e um envio que já estava em andamento segue com o conteúdo preparado.</p>

    <p>Há um detalhe que muda a decisão: desligar não descarta o que ficou guardado. Pela documentação, ao religar a opção o programa retoma o envio do trecho ainda não confirmado, incluindo o que aconteceu enquanto ela estava desativada. Se você usou o agente em material sensível com o envio desligado, não retome aquela sessão com a opção religada.</p>

    <div class="callout-box callout-warn"><span class="callout-label">Atenção</span><p>Desligar a opção não apaga o que já saiu da sua máquina. Se uma senha, chave de API ou chave de carteira passou pelo agente com o envio ligado, trate como exposta: gere uma nova credencial e revogue a antiga. No caso de criptomoedas, a saída é mover os fundos para uma carteira nova, criada fora do ambiente em que o agente roda.</p></div>

    <p>A documentação também avisa que o envio de feedback por telemetria (OpenTelemetry) tem uma configuração separada. Ajustes feitos por linha de comando ou por arquivos locais de configuração têm prioridade sobre o botão da interface, que não consegue sobrescrevê-los. Abra a tela depois da mudança e confira se ela ficou salva. Para pedir a exclusão de dados, a política de privacidade indica o e-mail harness-privacy@deepseek.com, com direitos que variam conforme o país.</p>

    <h2>Por que isso importa para você</h2>

    <p>Um agente que programa ou organiza arquivos enxerga o que você deixa ao alcance dele. Se a pasta do projeto guarda a senha do banco de dados, a chave do meio de pagamento ou a planilha de clientes, esse conteúdo pode entrar na conversa quando uma ferramenta o lê. A partir daí, o destino depende das opções de envio do programa, que quase ninguém abre antes de começar.</p>

    <p>Para quem presta serviço no Brasil, o risco não fica só com você. Arquivos com dados de clientes enviados a servidores de outro país entram no campo da LGPD, e quem escolheu a ferramenta precisa saber para onde a informação vai. Quem está começando a criar sistemas por conversa, no chamado <a href="/artigos/vibe-coding-para-nao-programadores-carreira-e-riscos">vibe coding</a>, tende a deixar credenciais soltas no projeto sem perceber.</p>

    <p>A nossa leitura é que a regra de proteção não depende de qual versão desta história vai se confirmar. Segredos ficam fora da pasta que o agente lê, contas de teste substituem as reais e carteira de criptomoeda não divide computador com experimento. O guia sobre <a href="/artigos/permissoes-de-agentes-de-ia-o-que-liberar-o-que-travar-e-quando-pedir-aprovacao">permissões de agentes de IA</a> mostra o que liberar e o que travar, e o texto sobre <a href="/artigos/ia-e-privacidade-o-que-voce-entrega-sem-perceber">o que você entrega à IA sem perceber</a> ajuda a revisar os outros aplicativos.</p>

    <p>Falhas em agentes de código têm aparecido por caminhos variados. Já noticiamos o caso em que <a href="/noticias/agentes-ia-codigo-vazam-screenshots-github-pixelleak">agentes vazaram prints internos no GitHub</a> e o teste em que um <a href="/noticias/agents-md-downloads-sequestra-agentes-codigo-forever-security">arquivo na pasta Downloads sequestrava o agente</a>. Antes de instalar o próximo, procure nas configurações o que é enviado, para onde e como desligar.</p>
  `,
  faq: [
    {
      question: "O DeepSeek Harness envia meus arquivos para a DeepSeek?",
      answer:
        "Com a API oficial e a configuração padrão, o registro da sessão segue junto dos pedidos. A política de privacidade do programa lista nesse registro o conteúdo autorizado, incluindo arquivos, além das informações de uso de ferramentas. A opção pode ser desligada nas configurações de gerenciamento de dados.",
    },
    {
      question: "Está provado que o plugin causou o furto das criptomoedas?",
      answer:
        "Não. Segundo o crypto.news, o usuário afetado suspeita que a chave saiu pelo plugin de registro de sessões, e só rastreou ao programa a exposição da própria chave. Os valores de US$ 500 mil e quase US$ 1 milhão são estimativas dele.",
    },
    {
      question: "O aplicativo de conversa da DeepSeek está envolvido no caso?",
      answer:
        "O relato trata do DeepSeek Harness, ferramenta de agente voltada a desenvolvedores, e do plugin que envia o registro das sessões dela. As fontes consultadas não ligam o episódio ao aplicativo comum de conversa. Cada serviço tem configurações próprias, então vale conferir as de privacidade em todos.",
    },
  ],
};
