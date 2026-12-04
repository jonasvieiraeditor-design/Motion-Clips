// Lista de clientes e vídeos do site. Para adicionar um vídeo, copie um bloco parecido e troque os nomes.
window.SITE = {
  clients: [
      { name: 'Oli Hop', segment: 'Cervejaria', tagline: 'Reels de campanhas e eventos', about: 'Cervejaria que usa o Instagram pra lotar a casa. Edito os reels das campanhas, promoções e datas especiais.', services: ['Reels', 'Campanhas', 'Eventos'], handle: '@olihopcervejaria', insta: 'https://instagram.com/olihopcervejaria',
        clips: [
          { title: 'Quatro por um', preview: 'media/oli-hop-4por1-preview.mp4', poster: 'media/oli-hop-4por1-capa.jpg', full: 'media/oli-hop-4por1-completo.mp4',
            campaign: 'Campanha da promoção Quatro por um. Em vez de anunciar o preço direto, o vídeo é uma conversa entre duas amigas na mesa do bar, e a promoção aparece como a novidade que uma conta pra outra.' },
          { title: 'Halloween', preview: 'media/oli-hop-halloween-preview.mp4', poster: 'media/oli-hop-halloween-capa.jpg', full: 'media/oli-hop-halloween-completo.mp4',
            campaign: 'Chamada pra festa de Halloween de 31 de outubro. O próprio rosto da casa convida o público a ir fantasiado, com textos animados na tela e trechos do show ao vivo pra mostrar o clima da noite.' },
          { title: 'Clube do Aniversariante', preview: 'media/olihop-aniversariante-preview.mp4', poster: 'media/olihop-aniversariante-capa.jpg', full: 'media/olihop-aniversariante-completo.mp4',
            campaign: 'Divulgação do Clube do Aniversariante, com benefício exclusivo pra quem comemora lá e pros convidados: chopp em dobro ou caipirinha. Mistura cenas reais de festa na casa com telas em motion no verde da marca e fecha com o convite direto pra câmera.' },
          { title: 'Chopeiras', preview: 'media/olihop-chopeiras-preview.mp4', poster: 'media/olihop-chopeiras-capa.jpg', full: 'media/olihop-chopeiras-completo.mp4',
            campaign: 'Anúncio das chopeiras de 50 litros pra festas, com o preço promocional em destaque. A apresentadora mostra o produto no balcão, um trecho de humor mostra o problema de servir garrafa por garrafa, e o vídeo termina pedindo pra reservar a chopeira.' }
        ] },
      { name: 'Jhonny Brito', segment: 'Advocacia', tagline: 'Vídeos falados e motion', about: 'Advogado que usa as redes pra explicar direitos de um jeito simples. Edito os vídeos falados dele, com legenda dinâmica e cenas de apoio, e os anúncios em motion.', services: ['Motion', 'Anúncios', 'Vídeos falados'], handle: '@jhonnybrito.adv', insta: 'https://www.instagram.com/jhonnybrito.adv/',
        clips: [
          { title: 'Salário-maternidade', preview: 'media/jhonny-maternidade-preview.mp4', poster: 'media/jhonny-maternidade-capa.jpg', full: 'media/jhonny-maternidade-completo.mp4',
            campaign: 'Anúncio em motion sobre salário-maternidade. Valores e datas entram como texto animado na paleta verde do escritório, o Jhonny aparece pra falar direto com a gestante, e o vídeo fecha chamando pro botão Saiba mais.' },
          { title: 'Adultização nas redes', preview: 'media/jhonny-adultizacao-preview.mp4', poster: 'media/jhonny-adultizacao-capa.jpg', full: 'media/jhonny-adultizacao-completo.mp4',
            campaign: 'Vídeo falado sobre a lei sancionada depois da denúncia do Felca sobre exposição infantil nas redes. A fala dele é intercalada com prints, cenas de jogos e o texto do Artigo 227 da Constituição, pra o pai e a mãe entenderem o assunto sem juridiquês.' },
          { title: 'Pensão automática', preview: 'media/jhonny-pensao-preview.mp4', poster: 'media/jhonny-pensao-capa.jpg', full: 'media/jhonny-pensao-completo.mp4',
            campaign: 'Explicação da proposta aprovada na CCJ que cria a transferência bancária automática da pensão alimentícia. Começa com a notícia na tela e segue com o Jhonny em fundo de estúdio, com palavras-chave destacadas na legenda.' }
        ] },
      { name: 'Bem Me Quero', segment: 'Psicologia', tagline: 'Conteúdo pra clínica', about: 'Clínica de psicologia que usa as redes pra aproximar as pessoas da terapia. Edito vídeos falados com texto na tela em tom acolhedor, trends e vídeos de apresentação do espaço.', services: ['Reels', 'Texto na tela', 'Drone', 'Trends'], handle: '@bemmequerocuidadoeafeto', insta: 'https://www.instagram.com/bemmequerocuidadoeafeto/',
        clips: [
          { title: 'Primeira sessão', preview: 'media/bmq-primeira-sessao-preview.mp4', poster: 'media/bmq-primeira-sessao-capa.jpg', full: 'media/bmq-primeira-sessao-completo.mp4',
            campaign: 'Explica como é a primeira sessão de terapia pra quem tem receio de começar. A psicóloga fala direto pra câmera, e as frases-chave aparecem escritas na tela, com cortes entre planos em pé e sentada.' },
          { title: 'Saúde mental no limite', preview: 'media/bmq-saude-mental-preview.mp4', poster: 'media/bmq-saude-mental-capa.jpg', full: 'media/bmq-saude-mental-completo.mp4',
            campaign: 'Mostra os sinais de que a saúde mental está pedindo ajuda, como irritação com coisas pequenas e dificuldade pra dormir. Mistura a fala dela com telas em motion nos tons da clínica, listando os sinais e o que a psicoterapia ajuda a aprender.' },
          { title: 'Luto e o álbum do Jão', preview: 'media/bmq-album-jao-preview.mp4', poster: 'media/bmq-album-jao-capa.jpg', full: 'media/bmq-album-jao-completo.mp4',
            campaign: 'Aproveita o lançamento do novo álbum do Jão pra falar de perda e luto. A tela é dividida: em cima, cenas do clipe; embaixo, a psicóloga explicando o tema. Assunto do momento puxando um conteúdo que ajuda de verdade.' },
          { title: 'Como chegar na clínica', preview: 'media/bmq-como-chegar-preview.mp4', poster: 'media/bmq-como-chegar-capa.jpg', full: 'media/bmq-como-chegar-completo.mp4',
            campaign: 'Vídeo de localização feito com drone. O caminho até a clínica aparece pelos pontos de referência do bairro, com textos 3D presos nas ruas, e termina mostrando as salas por dentro.' }
        ] },
      { card: false, name: 'Formatura Larissa', segment: 'Formatura', tagline: 'Edição de formatura', about: 'Edição da formatura da Larissa, guardando os momentos da festa com a família e os amigos.', services: ['Edição do evento'], handle: 'Fazer orçamento de evento', insta: '#orcamento',
        clips: [
          { title: 'Formatura', ratio: '16 / 9', preview: 'media/formatura-larissa-preview.mp4', poster: 'media/formatura-larissa-capa.jpg', full: 'media/formatura-larissa-completo.mp4',
            campaign: 'Fiz a edição de uma formatura onde tínhamos como objetivo passar a emoção do momento, mostrar os colegas e familiares presentes e a reação dela se formando.' }
        ] },
      { card: false, name: 'RIFI x NEW Móveis', segment: 'Evento', tagline: 'Vlog de evento', about: 'Vídeo feito para a agência RIFI, cobrindo o evento da NEW Móveis, loja de móveis planejados em Parnaíba.', services: ['Captação', 'Vlog de evento', 'Edição'], handle: '@newmoveisparnaiba', insta: 'https://www.instagram.com/newmoveisparnaiba/',
        clips: [
          { title: 'Vlog do evento', ratio: '16 / 9', preview: 'media/rifi-new-preview.mp4', poster: 'media/rifi-new-capa.jpg', full: 'media/rifi-new-completo.mp4',
            campaign: 'Vlog makeoff do evento: os ambientes da loja, o buffet, os convidados e os bastidores, montados num ritmo leve pra mostrar como foi estar lá.' },
          { title: 'Cozinha: formas curvas', preview: 'media/new-cozinha-preview.mp4', poster: 'media/new-cozinha-capa.jpg', full: 'media/new-cozinha-completo.mp4',
            campaign: 'Vídeo de feed da NEW mostrando um projeto de cozinha. A apresentadora explica o conceito das formas curvas e da continuidade do ambiente, e os cortes vão pros detalhes: gavetas abrindo, divisórias e acabamentos, com legenda limpa e um card verde pra frase principal.' },
          { title: 'Closet: organização interna', preview: 'media/new-closet-preview.mp4', poster: 'media/new-closet-capa.jpg', full: 'media/new-closet-completo.mp4',
            campaign: 'Vídeo de feed sobre a composição interna de um closet. Ela apresenta o projeto, a câmera passeia por cabideiros, gavetas e iluminação, e transições com um círculo verde da marca ligam as cenas até o convite final pro cliente fazer o seu projeto.' }
        ] },
      { card: false, name: 'Motion Clips', segment: 'Canal próprio', tagline: 'Gameplay e cortes', about: 'Meu próprio canal, onde eu gravo, edito e publico. É o meu laboratório pra testar ritmo, efeitos e humor.', services: ['Gravação', 'Edição', 'Efeitos', 'Memes'], handle: '@EDTJonasVieira', insta: 'https://youtube.com/@EDTJonasVieira',
        clips: [
          { title: 'Corte de gameplay', ratio: '16 / 9', preview: 'media/canal-preview.mp4', poster: 'media/canal-capa.jpg', full: 'media/canal-completo.mp4',
            campaign: 'Conteúdo construído a partir de gameplay, com memes e efeitos inseridos no ritmo certo para manter a atenção do público do início ao fim.' }
        ] },
      { card: false, name: 'Jotah Store', segment: 'Tecnologia', tagline: 'Otimização de PC', about: 'Loja do Jotah Optimizer, sistema que tira lag, input lag e stutter do PC pra quem joga. Faço os vídeos explicativos em motion e os shorts de dicas rápidas.', services: ['Motion', 'Explicativo', 'Shorts', 'Gravação de tela'], handle: '@jotahstore', insta: 'https://www.instagram.com/jotahstore/',
        clips: [
          { title: 'Dica rápida: Não incomodar', preview: 'media/jotah-short-preview.mp4', poster: 'media/jotah-short-capa.jpg', full: 'media/jotah-short-completo.mp4',
            campaign: 'Short de dica rápida pra Windows 10 e 11: como ligar o modo Não incomodar pra nenhuma notificação travar o jogo. Gravação de tela com zoom e cursor destacado em cada clique, legenda grande embaixo e fechamento chamando pro Discord.' },
          { title: 'Explicativo do Optimizer', ratio: '16 / 9', preview: 'media/jotah-explicativo-preview.mp4', poster: 'media/jotah-explicativo-capa.jpg', full: 'media/jotah-explicativo-completo.mp4',
            campaign: 'Vídeo explicativo do Jotah Optimizer todo em motion, com interface limpa em azul e branco. Mostra o antes e depois de FPS, explica com transparência o que depende do PC e o que depende do servidor, e fecha pedindo pra pessoa comentar a dúvida dela.' }
        ] },
      { card: false, name: 'Batismo', segment: 'Evento', tagline: 'Cobertura de batismo', about: 'Cobertura de um culto de batismo, registrando o louvor, a palavra e a emoção de quem desceu às águas.', services: ['Edição do evento', 'Legendas', 'Tratamento de cor'], handle: '@ulissesrochab', insta: 'https://www.instagram.com/ulissesrochab/',
        clips: [
          { title: 'Batismo', ratio: '16 / 9', preview: 'media/batismo-preview.mp4', poster: 'media/batismo-capa.jpg', full: 'media/batismo-completo.mp4',
            campaign: 'Edição em clima de filme, com barras de cinema, trechos da pregação legendados e o foco na alegria de cada pessoa saindo da água. O objetivo foi passar a emoção do dia e eternizar esse momento.' }
        ] },
    ],
  reels: [
      { client: 'Oli Hop · Halloween', kind: 'REELS', ci: 0, cl: 1, preview: 'media/oli-hop-halloween-preview.mp4', poster: 'media/oli-hop-halloween-capa.jpg', full: 'media/oli-hop-halloween-completo.mp4' },
      { client: 'Jhonny Brito · Lei Felca', kind: 'REELS', ci: 1, cl: 1, preview: 'media/jhonny-adultizacao-preview.mp4', poster: 'media/jhonny-adultizacao-capa.jpg', full: 'media/jhonny-adultizacao-completo.mp4' },
      { client: 'Bem Me Quero · Como chegar', kind: 'DRONE', ci: 2, cl: 3, preview: 'media/bmq-como-chegar-preview.mp4', poster: 'media/bmq-como-chegar-capa.jpg', full: 'media/bmq-como-chegar-completo.mp4' },
      { client: 'Jotah Store · Dica rápida', kind: 'SHORTS', ci: 6, cl: 0, preview: 'media/jotah-short-preview.mp4', poster: 'media/jotah-short-capa.jpg', full: 'media/jotah-short-completo.mp4' },
    ],
  longs: [
      { client: 'Batismo', kind: 'Evento', ci: 7, cl: 0, ratio: '16 / 9', preview: 'media/batismo-preview.mp4', poster: 'media/batismo-capa.jpg', full: 'media/batismo-completo.mp4' },
      { client: 'Formatura Larissa', kind: 'Formatura', ci: 3, cl: 0, ratio: '16 / 9', preview: 'media/formatura-larissa-preview.mp4', poster: 'media/formatura-larissa-capa.jpg', full: 'media/formatura-larissa-completo.mp4' },
      { client: 'RIFI x NEW Móveis', kind: 'Vlog de evento', ci: 4, cl: 0, ratio: '16 / 9', preview: 'media/rifi-new-preview.mp4', poster: 'media/rifi-new-capa.jpg', full: 'media/rifi-new-completo.mp4' },
      { client: 'Jotah Store', kind: 'Explicativo', ci: 6, cl: 1, ratio: '16 / 9', preview: 'media/jotah-explicativo-preview.mp4', poster: 'media/jotah-explicativo-capa.jpg', full: 'media/jotah-explicativo-completo.mp4' },
      { client: 'Lucas Lira', kind: 'Humor', ratio: '16 / 9', preview: 'media/lucas-lira-preview.mp4', poster: 'media/lucas-lira-capa.jpg', full: 'media/lucas-lira-completo.mp4' },
      { client: 'Motion Clips', kind: 'Gameplay', ci: 5, cl: 0, ratio: '16 / 9', preview: 'media/canal-preview.mp4', poster: 'media/canal-capa.jpg', full: 'media/canal-completo.mp4' },
    ]
};
