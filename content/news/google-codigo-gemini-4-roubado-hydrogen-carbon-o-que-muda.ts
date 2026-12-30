import type { NewsItem } from "@/lib/types";

export const item: NewsItem = {
  slug: "google-codigo-gemini-4-roubado-hydrogen-carbon-o-que-muda",
  title: "Google confirma roubo de código de dois modelos Gemini 4",
  summary:
    "Um invasor copiou código do Gemini 4 Hydrogen e do Carbon usando uma credencial de funcionário, diz o Google. Veja o que foi levado e o que falta saber.",
  author: "Bruno Danello",
  sourceName: "Google, TNW, The Decoder, Engadget",
  sourceUrl:
    "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/",
  date: "2026-12-30",
  publishedAt: "2026-12-30T08:32:00-03:00",
  topic: "seguranca",
  imageQuery: "Google headquarters sign",
  content: `
    <p>O Google informou na terça-feira, 29 de dezembro, que um invasor copiou código de versões de dois modelos de inteligência artificial da empresa: o Gemini 4 Hydrogen e o Gemini 4 Carbon. A invasão aconteceu nos dias 24 e 25 de dezembro, em um ambiente de testes na nuvem. Segundo a empresa, dados de clientes, de usuários e de treinamento não foram acessados, e os produtos continuam funcionando normalmente.</p>
    <p>Para quem usa o Gemini no trabalho, a notícia boa é essa última. A parte aberta é o que o invasor conseguiu de fato levar e o que dá para fazer com isso.</p>

    <h2>O que se sabe</h2>
    <p>O comunicado oficial diz que o invasor explorou uma vulnerabilidade ligada à credencial de um funcionário para entrar em um ambiente de testes separado, hospedado na nuvem, onde havia modelos Gemini. De lá saíram "copies of code", ou seja, cópias de código de versões dos dois modelos. O Google diz que já cortou o acesso e que trabalha com autoridades policiais para investigar o caso e identificar o responsável.</p>
    <p>A empresa também listou o que não encontrou:</p>
    <ul>
      <li>nenhum sinal de adulteração dos modelos;</li>
      <li>nenhum sinal de participação de alguém de dentro;</li>
      <li>nenhum acesso não autorizado a dados de clientes, usuários ou de treinamento;</li>
      <li>nenhuma indicação de que o invasor chegou a outros modelos, incluindo os da próxima geração, ainda não lançados.</li>
    </ul>
    <p>Os dois modelos atingidos estão disponíveis ao público. O <a href="/noticias/google-gemini-4-carbon-lancamento-ranking-preco">Gemini 4 Carbon</a> chegou no fim de outubro. O <a href="/noticias/google-lanca-gemini-4-hydrogen-gratis-busca-app-preco">Gemini 4 Hydrogen</a>, opção mais rápida e barata, saiu em novembro e depois deu lugar ao <a href="/noticias/google-gemini-helium-lancamento-preco-40-por-cento-menos-tokens">Gemini Helium</a>.</p>
    <p>Segundo o TNW e o The Decoder, a Alphabet, dona do Google, comunicou o episódio à SEC, o órgão que fiscaliza o mercado de capitais nos Estados Unidos, como um incidente de segurança relevante. O TNW observa que o documento não traz estimativa de custo.</p>
    <figure><img src="https://upload.wikimedia.org/wikipedia/commons/3/32/Googleplex_HQ_%28cropped%29.jpg" alt="Sede do Google, o Googleplex, em Mountain View" loading="lazy" /><figcaption>Foto: Asoundd / Wikimedia Commons (CC BY-SA 4.0)</figcaption></figure>

    <h2>O que ainda não está confirmado</h2>
    <p>O comunicado é curto e deixa perguntas importantes sem resposta.</p>
    <ul>
      <li><strong>Se os pesos foram levados.</strong> Pesos são os números que o modelo aprendeu no treinamento. Com eles e computadores suficientes, alguém poderia rodar uma cópia. O Google fala apenas em código, e TNW, Engadget e The Decoder dizem que não está claro se os pesos saíram junto.</li>
      <li><strong>O alcance do roubo.</strong> A empresa não informou quais versões foram atingidas, nem quanto código foi copiado.</li>
      <li><strong>Quem fez e por quê.</strong> Não há nome de suspeito, motivo declarado ou indicação sobre participação de algum governo.</li>
      <li><strong>Investigação do FBI.</strong> O The Decoder, citando o Financial Times, afirma que o FBI investiga o caso. O Google fala em autoridades policiais sem citar qual.</li>
      <li><strong>Utilidade do material.</strong> A mesma reportagem traz uma fonte segundo a qual seria difícil recriar qualquer um dos dois modelos só com o código roubado. É a avaliação de uma pessoa, sem confirmação oficial.</li>
    </ul>

    <h2>O que o Google diz sobre ataques a modelos</h2>
    <p>No mesmo texto, assinado por Heather Adkins, vice-presidente de engenharia de segurança, e Chris Betz, responsável pela segurança do Google Cloud, a empresa afirma que já viu várias tentativas de acessar, copiar ou "destilar" código de modelos, tanto no Google quanto em outras companhias de IA. Destilação é o uso das respostas de um modelo grande para treinar outro, sem pagar o custo de criar o original.</p>
    <p>O Google cita como defesas a detecção automática, a análise de uso suspeito contra destilação, o bloqueio rápido de contas e o seu guia de segurança para IA, chamado SAIF. Também pede que o setor atue em conjunto. O comunicado não liga o ataque de dezembro às tentativas anteriores, então não dá para concluir que seja o mesmo grupo.</p>
    <p>O caso entra numa sequência de fim de ano em que a segurança das empresas de IA esteve em pauta. Dias antes, a <a href="/noticias/anthropic-tira-claude-desktop-modulo-umber-finch-dados-do-pc">Anthropic retirou do Claude Desktop um teste que coletava dados do computador</a>, e a OpenAI chegou a <a href="/noticias/openai-pausa-eim1-agentes-acesso-internet-casamento-virtual">pausar um modelo depois que agentes ganharam acesso à internet sem aval</a>. São problemas de natureza diferente e nenhum deles tem ligação conhecida com a invasão no Google.</p>

    <h2>Por que isso importa para você</h2>
    <p>Se você usa o app do Gemini, o Gemini na Busca ou a API, o Google não pediu troca de senha nem qualquer ação. Pela versão da empresa, suas conversas e arquivos não entraram no incidente. Se isso mudar, a informação deve vir de um comunicado oficial, então desconfie de e-mails ou mensagens que falem em "conta afetada pelo vazamento do Gemini" e peçam que você clique em um link.</p>
    <p>Vale o mesmo cuidado com ofertas de "Gemini 4 vazado" para baixar. Não há registro de que o código esteja circulando, e um arquivo com esse nome, vindo de site ou grupo desconhecido, é um jeito fácil de instalar programa malicioso.</p>
    <p>A lição mais útil para pequenas empresas está no caminho usado pelo invasor: uma credencial de funcionário e um ambiente de testes. Muita firma deixa conta antiga ativa, senha compartilhada e sistema de teste com dados reais. Três medidas ajudam:</p>
    <ul>
      <li>ativar verificação em duas etapas ou <a href="/artigos/chave-de-acesso-passkey-como-ativar-e-proteger-sua-conta-de-golpes">chave de acesso (passkey)</a> nas contas de trabalho;</li>
      <li>desativar acessos de quem saiu e revisar chaves de API que ninguém usa;</li>
      <li>limitar o que cada ferramenta e cada agente pode abrir, como explica o guia de <a href="/artigos/permissoes-de-agentes-de-ia-o-que-liberar-o-que-travar-e-quando-pedir-aprovacao">permissões de agentes de IA</a>.</li>
    </ul>
    <p>Para quem desenvolve em cima do Gemini, o comunicado não indica mudança de preço, de modelo disponível ou de termos de uso. O ponto a acompanhar é se o Google vai detalhar quais versões foram atingidas. Vamos atualizar esta notícia se a empresa publicar novas informações ou se a investigação apontar um responsável.</p>
  `,
  faq: [
    {
      question: "O Gemini foi hackeado e meus dados vazaram?",
      answer:
        "Segundo o Google, não houve acesso a dados de clientes, usuários ou de treinamento. O invasor copiou código de versões dos modelos Gemini 4 Hydrogen e Gemini 4 Carbon a partir de um ambiente de testes, e os produtos seguem funcionando normalmente.",
    },
    {
      question: "Os pesos do Gemini 4 foram roubados?",
      answer:
        "Não se sabe. O comunicado do Google fala apenas em cópias de código e não menciona os pesos, os números aprendidos no treinamento que permitiriam rodar uma cópia do modelo. Veículos como TNW e The Decoder dizem que o ponto segue em aberto.",
    },
    {
      question: "Preciso trocar a senha da minha conta Google?",
      answer:
        "O Google não pediu isso no comunicado sobre o caso. Manter a verificação em duas etapas ou uma chave de acesso ativada continua sendo uma boa proteção, e vale desconfiar de mensagens que usem o incidente para pedir login.",
    },
  ],
};
