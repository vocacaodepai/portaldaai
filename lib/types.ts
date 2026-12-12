/**
 * Tipos compartilhados do conteúdo editorial.
 * Os artigos vivem em content/articles/<slug>.ts (um arquivo por artigo) e
 * são reunidos pelo índice gerado em content/articles/index.ts.
 */
export type FaqItem = { question: string; answer: string };

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number; // índice da opção correta
  explanation: string;
};

export const categories = [
  {
    slug: "iniciantes",
    label: "Para Iniciantes",
    description:
      "Guias do zero para quem está começando a usar inteligência artificial no dia a dia, sem jargão técnico.",
  },
  {
    slug: "monetizacao",
    label: "Monetização",
    description:
      "Formas reais de ganhar dinheiro com IA: freelas, produtos digitais, conteúdo, serviços e renda extra.",
  },
  {
    slug: "negocios",
    label: "Negócios com IA",
    description:
      "Como aplicar IA em pequenos negócios para vender mais, atender melhor e gastar menos tempo em tarefas repetitivas.",
  },
  {
    slug: "ferramentas",
    label: "Ferramentas",
    description:
      "Testes, comparativos e reviews das ferramentas de IA que valem seu tempo e seu dinheiro.",
  },
  {
    slug: "carreira",
    label: "Carreira",
    description:
      "Como usar IA para conseguir emprego, crescer na profissão e continuar relevante no mercado.",
  },
  {
    slug: "futuro",
    label: "Futuro do Trabalho",
    description:
      "Tendências, profissões que vão mudar e o que fazer hoje para se preparar para o que vem aí.",
  },
  {
    slug: "guias-e-dicas",
    label: "Guias e Dicas",
    description:
      "Como escolher, usar e cuidar de produtos e ferramentas de tecnologia e IA, com cuidados práticos e links para as nossas indicações.",
  },
  {
    slug: "ai-indica",
    label: "AI Indica",
    description:
      "Reviews com apoio de IA e link direto para comprar, com nota por critério, produtos e ferramentas indicadas de verdade.",
  },
] as const;

export type Category = (typeof categories)[number]["slug"];

/**
 * Subtipo de artigo, usado só pelo subfiltro dentro de cada categoria geral
 * (iniciantes, monetização, negócios, carreira, futuro e guias e dicas — nunca
 * ferramentas nem ai-indica, que têm filtro próprio). Cada entrada aponta pro slug de
 * `categories` a que pertence.
 */
export const articleSubcategories = [
  { slug: "conceitos", label: "Conceitos e fundamentos", category: "iniciantes" },
  { slug: "apps-e-tarefas", label: "Apps e tarefas do dia a dia", category: "iniciantes" },
  { slug: "vida-pratica", label: "Vida prática com IA", category: "iniciantes" },
  { slug: "estudos", label: "Estudos e aprendizado", category: "iniciantes" },

  { slug: "freelance-servicos", label: "Freelas e serviço", category: "monetizacao" },
  { slug: "produtos-digitais", label: "Produtos digitais", category: "monetizacao" },
  { slug: "automacao-e-agentes", label: "Automação e agentes", category: "monetizacao" },
  { slug: "conteudo-e-midia", label: "Conteúdo e mídia", category: "monetizacao" },
  { slug: "negocios-online", label: "Negócios online", category: "monetizacao" },

  { slug: "atendimento", label: "Atendimento ao cliente", category: "negocios" },
  { slug: "retencao-e-experiencia", label: "Retenção e experiência do cliente", category: "negocios" },
  { slug: "financas-e-precificacao", label: "Finanças e precificação", category: "negocios" },
  { slug: "vendas-e-marketing", label: "Vendas e marketing", category: "negocios" },
  { slug: "gestao-e-operacao", label: "Gestão e operação", category: "negocios" },
  { slug: "lancamento-e-estrategia", label: "Lançamento e estratégia", category: "negocios" },

  { slug: "entrevistas-e-recolocacao", label: "Entrevistas e recolocação", category: "carreira" },
  { slug: "curriculo-e-portfolio", label: "Currículo e portfólio", category: "carreira" },
  { slug: "posicionamento-pessoal", label: "Posicionamento e autoridade", category: "carreira" },
  { slug: "mentalidade-e-adaptacao", label: "Mentalidade e adaptação", category: "carreira" },
  { slug: "desenvolvimento-de-habilidades", label: "Desenvolvimento de habilidades", category: "carreira" },
  { slug: "trabalho-e-remuneracao", label: "Trabalho e remuneração", category: "carreira" },

  { slug: "agentes-de-ia", label: "Agentes de IA", category: "futuro" },
  { slug: "trabalho-e-profissoes", label: "Trabalho e profissões", category: "futuro" },
  { slug: "regulacao-e-etica", label: "Regulação, privacidade e ética", category: "futuro" },
  { slug: "tecnologia-emergente", label: "Tecnologia emergente", category: "futuro" },

  { slug: "como-escolher", label: "Como escolher", category: "guias-e-dicas" },
  { slug: "uso-e-cuidados", label: "Uso e cuidados", category: "guias-e-dicas" },
  { slug: "saude-e-conforto", label: "Saúde e conforto", category: "guias-e-dicas" },
  { slug: "compra-segura", label: "Compra segura", category: "guias-e-dicas" },
  { slug: "casa-e-rotina", label: "Casa e rotina", category: "guias-e-dicas" },
] as const;

export type ArticleSubcategory = (typeof articleSubcategories)[number]["slug"];

/** Dados estruturados de um review de ferramenta (artigos com kind: "review"). */
export type ReviewData = {
  /** Nome da ferramenta avaliada. */
  tool: string;
  /** Nota final de 0 a 10, com uma casa decimal. */
  score: number;
  /** Critérios avaliados, cada um com nota de 0 a 10. */
  criteria: { label: string; score: number }[];
  pros: string[];
  cons: string[];
  /** Preço em texto, ex.: "Grátis" ou "US$ 20/mês". */
  price: string;
  /** Para quem a ferramenta é ideal, em uma frase. */
  bestFor: string;
  /** Site oficial da ferramenta, ou link de compra/afiliado para produtos físicos (https). */
  url: string;
  /** Quantos dias a ferramenta foi testada antes do review. */
  testedDays?: number;
  /** Se há links de afiliado no artigo (exibe o aviso). Padrão: false. */
  affiliate?: boolean;
  /** Texto do botão principal. Padrão: "Conhecer {tool}". */
  ctaLabel?: string;
};

/**
 * Taxonomia de produto, usada só pelo filtro de `/categoria/ai-indica` (não
 * confundir com `categories` acima, que é a categoria editorial do artigo).
 * Cada `productSubcategories` aponta pra um `category` daqui.
 */
export const productCategories = [
  { slug: "cozinha", label: "Cozinha" },
  { slug: "casa-inteligente", label: "Casa Inteligente" },
  { slug: "seguranca", label: "Segurança" },
  { slug: "audio-video", label: "Áudio e Vídeo" },
  { slug: "informatica", label: "Informática e Acessórios" },
  { slug: "saude-bem-estar", label: "Saúde e Bem-estar" },
  { slug: "automotivo", label: "Automotivo" },
  { slug: "casa-utilidades", label: "Casa e Utilidades" },
  { slug: "ferramentas-casa", label: "Ferramentas Domésticas" },
  { slug: "acessorios-celular", label: "Celulares e Acessórios" },
  { slug: "jardim-quintal", label: "Jardim e Quintal" },
  { slug: "pet", label: "Pet" },
  { slug: "escritorio", label: "Escritório" },
  { slug: "bebe", label: "Bebê" },
  { slug: "esporte", label: "Esporte e Lazer" },
  { slug: "viagem", label: "Viagem" },
] as const;

export type ProductCategory = (typeof productCategories)[number]["slug"];

export const productSubcategories = [
  { slug: "cafeteira", label: "Cafeteira", category: "cozinha" },
  { slug: "air-fryer", label: "Air Fryer", category: "cozinha" },
  { slug: "chaleira", label: "Chaleira", category: "cozinha" },
  { slug: "liquidificador", label: "Liquidificador", category: "cozinha" },
  { slug: "sanduicheira", label: "Sanduicheira", category: "cozinha" },
  { slug: "torradeira", label: "Torradeira", category: "cozinha" },
  { slug: "multiprocessador", label: "Multiprocessador", category: "cozinha" },
  { slug: "panela-pressao", label: "Panela de Pressão", category: "cozinha" },
  { slug: "lampada-inteligente", label: "Lâmpada Inteligente", category: "casa-inteligente" },
  { slug: "robo-aspirador", label: "Robô Aspirador", category: "casa-inteligente" },
  { slug: "tomada-inteligente", label: "Tomada Inteligente", category: "casa-inteligente" },
  { slug: "roteador-wifi", label: "Roteador Wi-Fi", category: "casa-inteligente" },
  { slug: "umidificador", label: "Umidificador", category: "casa-inteligente" },
  { slug: "ventilador", label: "Ventilador", category: "casa-inteligente" },
  { slug: "lavadora-alta-pressao", label: "Lavadora de Alta Pressão", category: "casa-inteligente" },
  { slug: "fechadura-digital", label: "Fechadura Digital", category: "seguranca" },
  { slug: "camera-seguranca", label: "Câmera de Segurança", category: "seguranca" },
  { slug: "detector-fumaca", label: "Detector de Fumaça", category: "seguranca" },
  { slug: "webcam", label: "Webcam", category: "audio-video" },
  { slug: "caixa-de-som", label: "Caixa de Som", category: "audio-video" },
  { slug: "fone-bluetooth", label: "Fone Bluetooth", category: "audio-video" },
  { slug: "microfone", label: "Microfone", category: "audio-video" },
  { slug: "carregador", label: "Carregador", category: "informatica" },
  { slug: "mouse", label: "Mouse", category: "informatica" },
  { slug: "power-bank", label: "Power Bank", category: "informatica" },
  { slug: "ssd-externo", label: "SSD Externo", category: "informatica" },
  { slug: "teclado", label: "Teclado", category: "informatica" },
  { slug: "impressora-etiquetas", label: "Impressora de Etiquetas", category: "informatica" },
  { slug: "hub-usb-c", label: "Hub USB-C", category: "informatica" },
  { slug: "balanca-inteligente", label: "Balança Inteligente", category: "saude-bem-estar" },
  { slug: "smartwatch", label: "Smartwatch", category: "saude-bem-estar" },
  { slug: "escova-dental-eletrica", label: "Escova Dental Elétrica", category: "saude-bem-estar" },
  { slug: "monitor", label: "Monitor", category: "informatica" },
  { slug: "aspirador-vertical", label: "Aspirador de Pó Vertical", category: "casa-inteligente" },
  { slug: "projetor-portatil", label: "Projetor Portátil", category: "audio-video" },
  { slug: "campainha-inteligente", label: "Campainha Inteligente", category: "seguranca" },
  { slug: "headset-gamer", label: "Headset Gamer", category: "informatica" },
  { slug: "monitor-pressao", label: "Monitor de Pressão", category: "saude-bem-estar" },
  { slug: "compressor-ar", label: "Compressor de Ar Portátil", category: "automotivo" },
  { slug: "camera-instantanea", label: "Câmera Instantânea", category: "audio-video" },
  { slug: "impressora", label: "Impressora", category: "informatica" },
  { slug: "batedeira", label: "Batedeira", category: "cozinha" },
  { slug: "forno-eletrico", label: "Forno Elétrico", category: "cozinha" },
  { slug: "ferro-de-passar", label: "Ferro de Passar", category: "casa-inteligente" },
  { slug: "secador-cabelo", label: "Secador de Cabelo", category: "saude-bem-estar" },
  { slug: "barbeador", label: "Barbeador e Aparador", category: "saude-bem-estar" },
  { slug: "balanca-cozinha", label: "Balança de Cozinha", category: "cozinha" },
  { slug: "purificador-ar", label: "Purificador de Ar", category: "casa-inteligente" },
  { slug: "tablet", label: "Tablet", category: "informatica" },
  { slug: "repetidor-wifi", label: "Repetidor Wi-Fi", category: "informatica" },
  { slug: "caixa-som-pc", label: "Caixa de Som para PC", category: "audio-video" },
  { slug: "cartao-memoria", label: "Cartão de Memória", category: "informatica" },
  { slug: "hd-externo", label: "HD Externo", category: "informatica" },
  { slug: "pen-drive", label: "Pen Drive", category: "informatica" },
  { slug: "mousepad", label: "Mousepad", category: "informatica" },
  { slug: "panela-arroz", label: "Panela de Arroz Elétrica", category: "cozinha" },
  { slug: "tv-box", label: "TV Box", category: "audio-video" },
  { slug: "mixer", label: "Mixer", category: "cozinha" },
  { slug: "garrafa-termica", label: "Garrafa Térmica", category: "casa-utilidades" },
  { slug: "parafusadeira", label: "Parafusadeira e Furadeira", category: "ferramentas-casa" },
  { slug: "filtro-de-linha", label: "Filtro de Linha", category: "casa-inteligente" },
  { slug: "apresentador-sem-fio", label: "Apresentador sem Fio", category: "informatica" },
  { slug: "cabo-usb-c", label: "Cabo USB-C", category: "informatica" },
  { slug: "luminaria-monitor", label: "Luminária de Monitor", category: "informatica" },
  { slug: "moedor-cafe", label: "Moedor de Café", category: "cozinha" },
  { slug: "pistola-massageadora", label: "Pistola Massageadora", category: "saude-bem-estar" },
  { slug: "cortador-cabelo", label: "Cortador de Cabelo", category: "saude-bem-estar" },
  { slug: "lixeira-sensor", label: "Lixeira com Sensor", category: "casa-utilidades" },
  { slug: "seladora-vacuo", label: "Seladora a Vácuo", category: "cozinha" },
  { slug: "trena-laser", label: "Trena a Laser", category: "ferramentas-casa" },
  { slug: "irrigador-oral", label: "Irrigador Oral", category: "saude-bem-estar" },
  { slug: "luz-emergencia", label: "Luminária de Emergência", category: "casa-utilidades" },
  { slug: "ring-light", label: "Ring Light para Celular", category: "acessorios-celular" },
  { slug: "suporte-celular-veicular", label: "Suporte de Celular Veicular", category: "acessorios-celular" },
  { slug: "localizador-bluetooth", label: "Localizador Bluetooth", category: "acessorios-celular" },
  { slug: "mesa-digitalizadora", label: "Mesa Digitalizadora", category: "informatica" },
  { slug: "prancha-alisadora", label: "Prancha Alisadora", category: "saude-bem-estar" },
  { slug: "camera-veicular", label: "Câmera Veicular", category: "automotivo" },
  { slug: "espremedor", label: "Espremedor de Frutas", category: "cozinha" },
  { slug: "pipoqueira", label: "Pipoqueira", category: "cozinha" },
  { slug: "churrasqueira-eletrica", label: "Churrasqueira Elétrica", category: "cozinha" },
  { slug: "maquina-waffle", label: "Máquina de Waffle", category: "cozinha" },
  { slug: "vaporizador-roupas", label: "Vaporizador de Roupas", category: "casa-utilidades" },
  { slug: "faca-cozinha", label: "Faca de Cozinha", category: "cozinha" },
  { slug: "mangueira-jardim", label: "Mangueira de Jardim", category: "jardim-quintal" },
  { slug: "cooktop-inducao", label: "Cooktop de Indução", category: "cozinha" },
  { slug: "fragmentadora", label: "Fragmentadora de Papel", category: "informatica" },
  { slug: "soprador-aspirador", label: "Soprador e Aspirador de Folhas", category: "jardim-quintal" },
  { slug: "aspirador-carro", label: "Aspirador de Carro", category: "automotivo" },
  { slug: "aspirador-po-agua", label: "Aspirador de Pó e Água", category: "casa-utilidades" },
  { slug: "aspirador-de-mao", label: "Aspirador de Mão à Bateria", category: "casa-utilidades" },
  { slug: "suporte-notebook", label: "Suporte de Notebook", category: "informatica" },
  { slug: "escada-domestica", label: "Escada Doméstica", category: "ferramentas-casa" },
  { slug: "tesoura-poda", label: "Tesoura de Poda", category: "jardim-quintal" },
  { slug: "nobreak", label: "Nobreak", category: "informatica" },
  { slug: "multimetro", label: "Multímetro Digital", category: "ferramentas-casa" },
  { slug: "esmerilhadeira", label: "Esmerilhadeira Angular", category: "ferramentas-casa" },
  { slug: "mop-giratorio", label: "Mop e Esfregão", category: "casa-utilidades" },
  { slug: "cuscuzeira", label: "Cuscuzeira", category: "cozinha" },
  { slug: "escova-pet", label: "Escova e Rasqueadeira Pet", category: "pet" },
  { slug: "soundbar", label: "Soundbar", category: "audio-video" },
  { slug: "switch-rede", label: "Switch de Rede", category: "informatica" },
  { slug: "sensor-temperatura", label: "Sensor de Temperatura e Umidade", category: "casa-inteligente" },
  { slug: "tanquinho", label: "Tanquinho e Lavadora", category: "casa-utilidades" },
  { slug: "panificadora", label: "Panificadora", category: "cozinha" },
  { slug: "alimentador-pet", label: "Alimentador Automático Pet", category: "pet" },
  { slug: "carregador-veicular", label: "Carregador Veicular", category: "automotivo" },
  { slug: "liquidificador-portatil", label: "Liquidificador Portátil", category: "cozinha" },
  { slug: "mini-processador", label: "Mini Processador", category: "cozinha" },
  { slug: "chaves-fenda", label: "Chaves de Fenda", category: "ferramentas-casa" },
  { slug: "carrinho-mao", label: "Carrinho de Mão", category: "jardim-quintal" },
  { slug: "adaptador-wifi-usb", label: "Adaptador Wi-Fi USB", category: "informatica" },
  { slug: "cooler-notebook", label: "Cooler e Base Ventilada", category: "informatica" },
  { slug: "estabilizador-celular", label: "Estabilizador de Celular (Gimbal)", category: "acessorios-celular" },
  { slug: "adaptador-rede-usb", label: "Adaptador de Rede USB", category: "informatica" },
  { slug: "gamepad", label: "Controle e Gamepad", category: "informatica" },
  { slug: "escova-rotativa", label: "Escova Secadora e Rotativa", category: "saude-bem-estar" },
  { slug: "inalador", label: "Inalador e Nebulizador", category: "saude-bem-estar" },
  { slug: "termometro", label: "Termômetro", category: "saude-bem-estar" },
  { slug: "controle-universal", label: "Controle Universal Infravermelho", category: "casa-inteligente" },
  { slug: "micro-ondas", label: "Micro-ondas", category: "cozinha" },
  { slug: "shampoo-automotivo", label: "Shampoo e Lavagem Automotiva", category: "automotivo" },
  { slug: "pote-hermetico", label: "Potes Herméticos", category: "casa-utilidades" },
  { slug: "antena-tv", label: "Antena de TV", category: "audio-video" },
  { slug: "telefone-sem-fio", label: "Telefone sem Fio", category: "escritorio" },
  { slug: "microfone-lapela", label: "Microfone de Lapela sem Fio", category: "audio-video" },
  { slug: "oximetro", label: "Oxímetro de Dedo", category: "saude-bem-estar" },
  { slug: "crepeira", label: "Crepeira e Hot Dog no Palito", category: "cozinha" },
  { slug: "cortador-grama", label: "Cortador de Grama Elétrico", category: "jardim-quintal" },
  { slug: "comedouro-pet", label: "Comedouro e Pote Pet", category: "pet" },
  { slug: "suporte-monitor", label: "Suporte de Monitor", category: "escritorio" },
  { slug: "cera-automotiva", label: "Cera Automotiva", category: "automotivo" },
  { slug: "areia-gato", label: "Areia Higiênica para Gatos", category: "pet" },
  { slug: "frigideira", label: "Frigideira", category: "cozinha" },
  { slug: "aparador-grama", label: "Aparador de Grama", category: "jardim-quintal" },
  { slug: "caixa-transporte", label: "Caixa de Transporte Pet", category: "pet" },
  { slug: "placa-wifi-pcie", label: "Placa Wi-Fi PCIe", category: "informatica" },
  { slug: "adaptador-bluetooth", label: "Adaptador Bluetooth USB", category: "informatica" },
  { slug: "panela-pressao-fogao", label: "Panela de Pressão de Fogão", category: "cozinha" },
  { slug: "tapete-higienico", label: "Tapete Higiênico para Cães", category: "pet" },
  { slug: "extratora", label: "Extratora e Higienizadora", category: "casa-utilidades" },
  { slug: "calculadora-cientifica", label: "Calculadora Científica", category: "escritorio" },
  { slug: "apoio-pes", label: "Apoio para os Pés", category: "escritorio" },
  { slug: "cabo-hdmi", label: "Cabo HDMI", category: "audio-video" },
  { slug: "leitor-cartao", label: "Leitor de Cartão", category: "informatica" },
  { slug: "sensor-porta-janela", label: "Sensor de Porta e Janela", category: "seguranca" },
  { slug: "cadeado", label: "Cadeado", category: "seguranca" },
  { slug: "carregador-pilhas", label: "Carregador de Pilhas", category: "informatica" },
  { slug: "pulverizador", label: "Pulverizador de Jardim", category: "jardim-quintal" },
  { slug: "tabua-corte", label: "Tábua de Corte", category: "cozinha" },
  { slug: "arranhador", label: "Arranhador para Gatos", category: "pet" },
  { slug: "limpa-vidros", label: "Limpa-vidros Automotivo", category: "automotivo" },
  { slug: "adubo-fertilizante", label: "Adubo e Fertilizante", category: "jardim-quintal" },
  { slug: "ralador", label: "Ralador", category: "cozinha" },
  { slug: "sensor-presenca", label: "Sensor de Presença para Iluminação", category: "casa-inteligente" },
  { slug: "varal-chao", label: "Varal de Chão", category: "casa-utilidades" },
  { slug: "kit-jardinagem", label: "Kit de Jardinagem", category: "jardim-quintal" },
  { slug: "escorredor-louca", label: "Escorredor de Louça", category: "cozinha" },
  { slug: "powerline", label: "Adaptador Powerline", category: "informatica" },
  { slug: "receptor-bluetooth", label: "Receptor Bluetooth P2", category: "audio-video" },
  { slug: "vassoura-rodo", label: "Vassoura, Rodo e Pá", category: "casa-utilidades" },
  { slug: "lenco-umedecido-pet", label: "Lenços Umedecidos Pet", category: "pet" },
  { slug: "cama-pet", label: "Cama para Cães e Gatos", category: "pet" },
  { slug: "tabua-passar", label: "Tábua e Mesa de Passar", category: "casa-utilidades" },
  { slug: "secadora-roupas", label: "Secadora de Roupas", category: "casa-utilidades" },
  { slug: "regador", label: "Regador", category: "jardim-quintal" },
  { slug: "fone-com-fio", label: "Fone de Ouvido com Fio", category: "audio-video" },
  { slug: "interruptor-inteligente", label: "Interruptor e Mini Controlador Wi-Fi", category: "casa-inteligente" },
  { slug: "pilhas", label: "Pilhas e Baterias", category: "casa-utilidades" },
  { slug: "shampoo-pet", label: "Shampoo e Higiene Pet", category: "pet" },
  { slug: "lubrificante", label: "Lubrificante e Desengripante", category: "ferramentas-casa" },
  { slug: "kit-churrasco", label: "Kit de Churrasco", category: "cozinha" },
  { slug: "serrote-poda", label: "Serrote de Poda", category: "jardim-quintal" },
  { slug: "martelo", label: "Martelo", category: "ferramentas-casa" },
  { slug: "hub-casa-inteligente", label: "Hub de Casa Inteligente", category: "casa-inteligente" },
  { slug: "carregador-sem-fio", label: "Carregador sem Fio", category: "acessorios-celular" },
  { slug: "assadeira-vidro", label: "Assadeiras e Travessas de Vidro", category: "cozinha" },
  { slug: "caixa-areia-gato", label: "Caixa de Areia para Gatos", category: "pet" },
  { slug: "fita-dupla-face", label: "Fita Dupla Face e Fixação", category: "casa-utilidades" },
  { slug: "caixa-termica", label: "Caixa Térmica (Cooler)", category: "casa-utilidades" },
  { slug: "alicate", label: "Alicate", category: "ferramentas-casa" },
  { slug: "garrafa-hidratacao", label: "Garrafa de Hidratação", category: "casa-utilidades" },
  { slug: "case-hd-ssd", label: "Case para HD e SSD", category: "informatica" },
  { slug: "receptor-satelite", label: "Receptor de TV via Satélite", category: "audio-video" },
  { slug: "petisco-pet", label: "Petiscos e Higiene Bucal Pet", category: "pet" },
  { slug: "racao-umida-gato", label: "Ração Úmida para Gatos", category: "pet" },
  { slug: "pretinho-pneu", label: "Pretinho e Cuidado de Pneus", category: "automotivo" },
  { slug: "brinquedo-pet", label: "Brinquedos para Cães", category: "pet" },
  { slug: "pa-jardim", label: "Pás e Ferramentas de Cova", category: "jardim-quintal" },
  { slug: "descascador", label: "Descascador e Utensílios", category: "cozinha" },
  { slug: "faixa-elastica", label: "Faixas Elásticas de Treino", category: "saude-bem-estar" },
  { slug: "notas-adesivas", label: "Notas Adesivas (Post-it)", category: "escritorio" },
  { slug: "esguicho-mangueira", label: "Esguicho e Hidropistola", category: "jardim-quintal" },
  { slug: "purificador-agua", label: "Purificador de Água", category: "cozinha" },
  { slug: "guia-coleira", label: "Guia e Coleira", category: "pet" },
  { slug: "ssd-interno", label: "SSD Interno NVMe", category: "informatica" },
  { slug: "porteiro-eletronico", label: "Porteiro Eletrônico e Interfone", category: "seguranca" },
  { slug: "video-porteiro", label: "Vídeo Porteiro", category: "seguranca" },
  { slug: "marca-texto", label: "Marca-texto", category: "escritorio" },
  { slug: "glicosimetro", label: "Medidor de Glicose", category: "saude-bem-estar" },
  { slug: "jogo-panelas", label: "Jogo de Panelas", category: "cozinha" },
  { slug: "antimofo", label: "Antimofo e Desumidificador", category: "casa-utilidades" },
  { slug: "racao-seca-cao", label: "Ração Seca para Cães", category: "pet" },
  { slug: "racao-umida-cao", label: "Ração Úmida para Cães", category: "pet" },
  { slug: "frigobar", label: "Frigobar", category: "cozinha" },
  { slug: "maquina-costura", label: "Máquina de Costura", category: "casa-utilidades" },
  { slug: "depilador", label: "Depilador Elétrico", category: "saude-bem-estar" },
  { slug: "chuveiro-eletrico", label: "Chuveiro Elétrico", category: "casa-utilidades" },
  { slug: "fralda-descartavel", label: "Fralda Descartável", category: "saude-bem-estar" },
  { slug: "racao-seca-gato", label: "Ração Seca para Gatos", category: "pet" },
  { slug: "climatizador", label: "Climatizador de Ar", category: "casa-inteligente" },
  { slug: "modelador-cachos", label: "Modelador de Cachos", category: "saude-bem-estar" },
  { slug: "nivel-laser", label: "Nível a Laser", category: "ferramentas-casa" },
  { slug: "repelente-eletrico", label: "Repelente Elétrico", category: "casa-utilidades" },
  { slug: "protetor-solar", label: "Protetor Solar", category: "saude-bem-estar" },
  { slug: "travesseiro", label: "Travesseiro", category: "casa-utilidades" },
  { slug: "headset-escritorio", label: "Headset para Home Office", category: "escritorio" },
  { slug: "combo-teclado-mouse", label: "Combo Teclado e Mouse", category: "informatica" },
  { slug: "fechadura-eletrica", label: "Fechadura Elétrica", category: "seguranca" },
  { slug: "lampada-led", label: "Lâmpada LED", category: "casa-utilidades" },
  { slug: "cola-instantanea", label: "Cola Instantânea", category: "ferramentas-casa" },
  { slug: "pistola-cola-quente", label: "Pistola de Cola Quente", category: "ferramentas-casa" },
  { slug: "antipulgas", label: "Antipulgas e Carrapaticida", category: "pet" },
  { slug: "furadeira-impacto", label: "Furadeira de Impacto", category: "ferramentas-casa" },
  { slug: "bebedouro", label: "Bebedouro", category: "cozinha" },
  { slug: "ventilador-teto", label: "Ventilador de Teto", category: "casa-inteligente" },
  { slug: "caneta-esferografica", label: "Caneta Esferográfica", category: "escritorio" },
  { slug: "cuidado-plasticos-carro", label: "Limpeza e Restauração de Plásticos", category: "automotivo" },
  { slug: "som-automotivo", label: "Som Automotivo", category: "automotivo" },
  { slug: "campainha-sem-fio", label: "Campainha sem Fio", category: "seguranca" },
  { slug: "martelete", label: "Martelete Perfurador", category: "ferramentas-casa" },
  { slug: "lixadeira", label: "Lixadeira", category: "ferramentas-casa" },
  { slug: "fone-para-dormir", label: "Fone para Dormir", category: "audio-video" },
  { slug: "lenco-umedecido-bebe", label: "Lenço Umedecido para Bebê", category: "bebe" },
  { slug: "serum-facial", label: "Sérum Facial", category: "saude-bem-estar" },
  { slug: "garrafao-termico", label: "Garrafão Térmico", category: "casa-utilidades" },
  { slug: "adega-climatizada", label: "Adega Climatizada", category: "cozinha" },
  { slug: "maquina-de-gelo", label: "Máquina de Gelo", category: "casa-utilidades" },
  { slug: "volante-gamer", label: "Volante Gamer", category: "informatica" },
  { slug: "hidratante-corporal", label: "Hidratante Corporal", category: "saude-bem-estar" },
  { slug: "bola-futebol", label: "Bola de Futebol", category: "esporte" },
  { slug: "lapiseira", label: "Lapiseira", category: "escritorio" },
  { slug: "serra-tico-tico", label: "Serra Tico-Tico", category: "ferramentas-casa" },
  { slug: "cadeira-praia", label: "Cadeira de Praia", category: "esporte" },
  { slug: "lava-loucas", label: "Lava-Louças", category: "cozinha" },
  { slug: "mascara-capilar", label: "Máscara Capilar", category: "saude-bem-estar" },
  { slug: "fonte-pet", label: "Fonte de Água para Pets", category: "pet" },
  { slug: "oculos-natacao", label: "Óculos de Natação", category: "esporte" },
  { slug: "centrifuga-sucos", label: "Centrífuga de Sucos", category: "cozinha" },
  { slug: "piscina", label: "Piscina", category: "jardim-quintal" },
  { slug: "fita-led", label: "Fita LED Inteligente", category: "casa-inteligente" },
  { slug: "agenda", label: "Agenda e Planner", category: "escritorio" },
  { slug: "mala-de-bordo", label: "Mala de Bordo", category: "viagem" },
  { slug: "barraca", label: "Barraca de Camping", category: "esporte" },
  { slug: "cafeteira-capsula", label: "Cafeteira de Cápsula", category: "cozinha" },
  { slug: "smart-tv", label: "Smart TV", category: "audio-video" },
  { slug: "escova-cabelo", label: "Escova de Cabelo", category: "saude-bem-estar" },
  { slug: "tripe-celular", label: "Tripé e Bastão de Selfie", category: "acessorios-celular" },
  { slug: "roda-abdominal", label: "Roda Abdominal", category: "esporte" },
  { slug: "cafe-torrado-moido", label: "Café Torrado e Moído", category: "cozinha" },
  { slug: "creme-dental", label: "Creme Dental", category: "saude-bem-estar" },
  { slug: "creme-assadura", label: "Creme para Assaduras", category: "bebe" },
  { slug: "ar-condicionado-portatil", label: "Ar-condicionado Portátil", category: "casa-inteligente" },
  { slug: "smartphone", label: "Smartphone", category: "acessorios-celular" },
  { slug: "bola-volei", label: "Bola de Vôlei", category: "esporte" },
  { slug: "aparelho-barbear", label: "Aparelho de Barbear", category: "saude-bem-estar" },
  { slug: "papel-sulfite", label: "Papel Sulfite", category: "escritorio" },
  { slug: "faqueiro", label: "Faqueiro e Jogo de Talheres", category: "cozinha" },
  { slug: "tapete-yoga", label: "Tapete de Yoga e Pilates", category: "esporte" },
  { slug: "bola-pilates", label: "Bola de Pilates", category: "esporte" },
  { slug: "baba-eletronica", label: "Babá Eletrônica", category: "bebe" },
  { slug: "aparador-pelos", label: "Aparador de Pelos Multifuncional", category: "saude-bem-estar" },
  { slug: "cafeteira-espresso", label: "Cafeteira Espresso", category: "cozinha" },
  { slug: "cadeira-escritorio", label: "Cadeira de Escritório", category: "escritorio" },
  { slug: "colchao-inflavel", label: "Colchão Inflável", category: "viagem" },
  { slug: "organizador-geladeira", label: "Organizador de Geladeira", category: "cozinha" },
  { slug: "protetor-labial", label: "Protetor Labial", category: "saude-bem-estar" },
  { slug: "toalha-secagem-automotiva", label: "Toalha de Secagem Automotiva", category: "automotivo" },
] as const;

export type ProductSubcategory = (typeof productSubcategories)[number]["slug"];

export type Article = {
  slug: string;
  title: string;
  /** Título curto para a tag <title> (até ~60 caracteres). Padrão: title. */
  seoTitle?: string;
  excerpt: string;
  /** Meta description (120-160 caracteres). Padrão: excerpt. */
  metaDescription?: string;
  category: Category;
  /**
   * Subtipo dentro da categoria geral (iniciantes, monetização, negócios,
   * carreira, futuro — nunca ferramentas/ai-indica), pro subfiltro em
   * /categoria/[slug]. Ver `articleSubcategories` acima.
   */
  articleSubcategory?: ArticleSubcategory;
  /** Taxonomia de produto (só artigos de `category: "ai-indica"`), para o filtro em /categoria/ai-indica. */
  productCategory?: ProductCategory;
  productSubcategory?: ProductSubcategory;
  /**
   * Nota editorial de 0 a 10 (uma casa decimal) do produto recomendado,
   * usada pra mostrar o selo de nota no card de todo artigo `ai-indica`,
   * comparativo ou review único. Em `kind: "review"`, normalmente igual a
   * `review.score`; em comparativo (`kind: "guia"`), é a nota do produto
   * que a gente indica no fim do texto (não existe campo `review` nesse
   * caso, por comparar mais de um produto).
   */
  productScore?: number;
  date: string; // ISO (AAAA-MM-DD)
  /** Data da última atualização editorial (AAAA-MM-DD). */
  updated?: string;
  /** Minutos de leitura declarados; o site recalcula pelo texto (ver readingTime). */
  readTime: number;
  imageQuery: string;
  seed: number;
  /**
   * Foto real do produto (self-hosted em /public/images/products), usada no lugar do
   * banco de imagens só para reviews de produto físico (categoria ai-indica).
   */
  coverImage?: { url: string; width: number; height: number; credit: string; creditUrl: string };
  content: string; // HTML
  /** Tipo do artigo. Padrão: "guia". */
  kind?: "guia" | "review";
  /** Voz autoral do blog. Padrão: Bruno Danello, exceto quando informado. */
  author?: string;
  /** Resumo em 3 pontos exibido logo após a capa. */
  keyPoints?: string[];
  /** Dados do review (só para kind: "review"). */
  review?: ReviewData;
  /** Perguntas frequentes exibidas em acordeão ao fim do artigo. */
  faq?: FaqItem[];
  /** Quiz curto pra fixar o aprendizado, exibido ao fim do artigo. */
  quiz?: QuizQuestion[];
  /**
   * Tira a página do índice do Google (robots: noindex, follow) e do sitemap,
   * sem apagar a URL (continua no ar e nas listagens). Só marcar com decisão
   * do dono, a partir dos dados do Search Console. Padrão: false.
   */
  noindex?: boolean;
};

export type NewsFaqItem = FaqItem;
export type NewsQuizQuestion = QuizQuestion;

/** Tópicos de notícia, usados só pelo filtro em /noticias (não confundir com `categories` dos artigos). */
export const newsTopics = [
  { slug: "lancamentos", label: "Lançamentos" },
  { slug: "regulacao", label: "Regulação" },
  { slug: "mercado-trabalho", label: "Mercado de trabalho" },
  { slug: "seguranca", label: "Segurança" },
  { slug: "negocios", label: "Negócios" },
] as const;

export type NewsTopic = (typeof newsTopics)[number]["slug"];

export type NewsItem = {
  slug: string;
  title: string;
  /** Resumo curto (também vira meta description, cortada em ~158 caracteres). */
  summary: string;
  author: string;
  sourceName: string;
  sourceUrl: string;
  date: string; // ISO (AAAA-MM-DD)
  /**
   * Horário exato de publicação (ISO 8601 com offset, ex.:
   * "2026-10-05T14:32:00-03:00"), mostrado ao lado da data na listagem.
   * Opcional: notícia sem `publishedAt` mostra só a data, como sempre foi.
   */
  publishedAt?: string;
  /**
   * Horário real da última atualização relevante do texto (ISO 8601 com
   * offset, ex.: "2026-11-16T18:05:00-03:00"), para notícia de última hora
   * que ganha fato novo. Vira dateModified no JSON-LD, "Atualizado às HH:MM"
   * no topo da notícia e o lastModified dela no sitemap. Opcional.
   */
  updatedAt?: string;
  /**
   * Texto completo da notícia (HTML), escrito a partir da fonte e exibido em
   * /noticias/[slug]. Opcional só nas notícias antigas; todo item novo deve ter.
   */
  content?: string;
  /**
   * Texto livre descrevendo a foto da capa (ex.: "Sam Altman portrait",
   * "OpenAI logo"), passado pela mesma cascata do CoverImage (Wikimedia
   * Commons primeiro). Opcional: notícia sem imageQuery não mostra capa,
   * mantendo o comportamento antigo.
   */
  imageQuery?: string;
  /**
   * Capa própria (self-hosted em /public/images/news), usada no lugar da busca
   * por imageQuery. Reservada a arte original feita pelo Portal da AI, caso
   * excepcional pedido pelo editor; o padrão continua sendo foto real.
   */
  coverImage?: { url: string; width: number; height: number; credit: string; creditUrl: string };
  /** Tópico usado só pelo filtro em /noticias. Opcional nas notícias antigas. */
  topic?: NewsTopic;
  /** Perguntas frequentes exibidas em acordeão ao fim da matéria. */
  faq?: NewsFaqItem[];
  /** Quiz curto pra fixar o aprendizado, exibido ao fim da matéria. */
  quiz?: NewsQuizQuestion[];
  /**
   * Tira a página do índice do Google (robots: noindex, follow) e do sitemap,
   * sem apagar a URL (continua no ar e nas listagens). Só marcar com decisão
   * do dono, a partir dos dados do Search Console. Padrão: false.
   */
  noindex?: boolean;
};
