import { Recipe } from '../types/recipe';

export const recipes: Recipe[] = [
  // Capítulo 1: Refeições para Cães (1-10)
  {
    id: 1,
    title: 'Guisado Clássico de Carne',
    chapter: 'Refeições para Cães',
    petType: 'dog',
    category: 'meal',
    ingredients: [
      '500g de carne moída magra',
      '1 batata-doce média (cubos)',
      '1 cenoura (cubos)',
      '1/2 xícara de vagem picada',
      'Água'
    ],
    instructions: 'Refogue a carne (sem óleo). Adicione os legumes e água para cobrir. Cozinhe em fogo baixo por 20-25 min. Deixe esfriar.'
  },
  {
    id: 2,
    title: 'Frango com Arroz e Legumes',
    chapter: 'Refeições para Cães',
    petType: 'dog',
    category: 'meal',
    ingredients: [
      '500g de peito de frango (cubos)',
      '1 xícara de arroz integral cozido',
      '1 cenoura ralada',
      '1 abobrinha ralada',
      '1 colher de sopa de azeite de oliva'
    ],
    instructions: 'Cozinhe o frango no azeite. Adicione os legumes ralados e refogue. Misture o arroz cozido. Deixe esfriar.'
  },
  {
    id: 3,
    title: 'Banquete de Salmão e Quinoa',
    chapter: 'Refeições para Cães',
    petType: 'dog',
    category: 'meal',
    ingredients: [
      '300g de filé de salmão (sem pele/espinhas)',
      '1 xícara de quinoa cozida',
      '1 xícara de espinafre'
    ],
    instructions: 'Asse ou cozinhe o salmão no vapor. Desfie. Em uma tigela, misture o salmão, a quinoa e o espinafre (que murchará com o calor). Esfrie antes de servir.'
  },
  {
    id: 4,
    title: 'Peru com Abóbora',
    chapter: 'Refeições para Cães',
    petType: 'dog',
    category: 'meal',
    ingredients: [
      '500g de peru moído',
      '1 xícara de purê de abóbora (natural, sem açúcar)',
      '1/2 xícara de ervilhas (cozidas)'
    ],
    instructions: 'Cozinhe o peru moído. Escorra a gordura. Misture com o purê de abóbora e as ervilhas cozidas. Sirva morno ou frio.'
  },
  {
    id: 5,
    title: 'Omelete de Fígado (Rico em Nutrientes)',
    chapter: 'Refeições para Cães',
    petType: 'dog',
    category: 'meal',
    ingredients: [
      '100g de fígado de galinha (bem cozido)',
      '2 ovos',
      '1 colher de sopa de salsa fresca picada'
    ],
    instructions: 'Pique o fígado cozido. Bata os ovos e misture o fígado e a salsa. Faça um omelete em uma frigideira antiaderente (sem óleo). Corte e sirva frio.'
  },
  {
    id: 6,
    title: 'Risoto de Cevada (Cozimento Lento)',
    chapter: 'Refeições para Cães',
    petType: 'dog',
    category: 'meal',
    ingredients: [
      '500g de carne em cubos (ex: músculo)',
      '1/2 xícara de cevada',
      '2 cenouras (cubos)',
      '4 xícaras de água ou caldo de ossos (sem sal)'
    ],
    instructions: 'Coloque tudo na panela de cozimento lento (slow cooker). Cozinhe em baixa temperatura por 6-8 horas.'
  },
  {
    id: 7,
    title: 'Caçarola de Atum e Batata-Doce',
    chapter: 'Refeições para Cães',
    petType: 'dog',
    category: 'meal',
    ingredients: [
      '1 lata de atum em água (sem sal)',
      '1 batata-doce grande (cozida e amassada)',
      '1/2 xícara de brócolis (cozido e picado)'
    ],
    instructions: 'Misture todos os ingredientes. Sirva como um "purê" rústico.'
  },
  {
    id: 8,
    title: 'Cordeiro com Grão-de-Bico',
    chapter: 'Refeições para Cães',
    petType: 'dog',
    category: 'meal',
    ingredients: [
      '400g de cordeiro moído',
      '1/2 xícara de grão-de-bico (cozido e amassado)',
      '1/2 xícara de abobrinha ralada'
    ],
    instructions: 'Cozinhe o cordeiro moído. Misture com o grão-de-bico e a abobrinha.'
  },
  {
    id: 9,
    title: 'Vaca com Beterraba',
    chapter: 'Refeições para Cães',
    petType: 'dog',
    category: 'meal',
    ingredients: [
      '500g de carne moída',
      '1 beterraba pequena (cozida e ralada)',
      '1 xícara de aveia em flocos',
      '1 ovo'
    ],
    instructions: 'Misture tudo cru. Asse como um "bolo de carne" a 180°C por 30 min. Esfrie e corte.'
  },
  {
    id: 10,
    title: 'Frango Refrescante com Hortelã',
    chapter: 'Refeições para Cães',
    petType: 'dog',
    category: 'meal',
    ingredients: [
      '500g de frango moído',
      '1/2 xícara de iogurte natural (sem lactose)',
      '1 colher de sopa de hortelã fresca picada'
    ],
    instructions: 'Cozinhe o frango. Deixe esfriar. Misture o iogurte e a hortelã imediatamente antes de servir.'
  },
  // Capítulo 2: Refeições para Gatos (11-15)
  {
    id: 11,
    title: 'Patê de Sardinha Rápido',
    chapter: 'Refeições para Gatos',
    petType: 'cat',
    category: 'meal',
    ingredients: [
      '1 lata de sardinha em água (sem sal)',
      '1 colher de chá de azeite de oliva'
    ],
    instructions: 'Escorra a sardinha. Amasse bem com o azeite até formar um patê.'
  },
  {
    id: 12,
    title: 'Frango e Abóbora Suave',
    chapter: 'Refeições para Gatos',
    petType: 'cat',
    category: 'meal',
    ingredients: [
      '100g de peito de frango (cozido e desfiado)',
      '2 colheres de sopa de purê de abóbora (natural)'
    ],
    instructions: 'Triture o frango no processador. Misture com o purê de abóbora.'
  },
  {
    id: 13,
    title: 'Delícia de Atum e Ovo',
    chapter: 'Refeições para Gatos',
    petType: 'cat',
    category: 'meal',
    ingredients: [
      '1 lata de atum em água (sem sal)',
      '1 ovo cozido (amassado)'
    ],
    instructions: 'Escorra o atum. Misture bem com o ovo amassado.'
  },
  {
    id: 14,
    title: 'Caldo de Salmão Nutritivo',
    chapter: 'Refeições para Gatos',
    petType: 'cat',
    category: 'meal',
    ingredients: [
      '1 filé de salmão',
      '2 xícaras de água'
    ],
    instructions: 'Ferva o salmão na água (sem sal) até cozinhar. Retire o salmão (use na receita 3). O caldo restante é um ótimo hidratante para gatos. Sirva morno.'
  },
  {
    id: 15,
    title: 'Coração de Galinha (Petisco de Treino)',
    chapter: 'Refeições para Gatos',
    petType: 'cat',
    category: 'meal',
    ingredients: [
      '100g de corações de galinha'
    ],
    instructions: 'Ferva os corações em água por 15 minutos. Esfrie e corte em pedaços pequenos.'
  },
  // Capítulo 3: Petiscos Assados (16-30)
  {
    id: 16,
    title: 'Biscoitos de Abóbora e Pasta de Amendoim',
    chapter: 'Petiscos Assados',
    petType: 'dog',
    category: 'baked',
    ingredients: [
      '1 xícara de purê de abóbora',
      '1/2 xícara de pasta de amendoim (SEM XILITOL)',
      '2 xícaras de farinha de aveia',
      '1 ovo'
    ],
    instructions: 'Misture tudo até formar uma massa. Abra e corte. Asse a 180°C por 20-25 min.'
  },
  {
    id: 17,
    title: 'Snacks de Fígado Seco',
    chapter: 'Petiscos Assados',
    petType: 'both',
    category: 'baked',
    ingredients: [
      '200g de fígado bovino ou de galinha'
    ],
    instructions: 'Fatie o fígado o mais fino possível. Coloque em uma assadeira forrada. Asse na menor temperatura possível (ex: 100°C) por 2-3 horas, até ficar seco e crocante.'
  },
  {
    id: 18,
    title: 'Biscoitos de Atum',
    chapter: 'Petiscos Assados',
    petType: 'cat',
    category: 'baked',
    ingredients: [
      '1 lata de atum em água (sem sal)',
      '1 xícara de farinha de aveia',
      '1 ovo'
    ],
    instructions: 'Misture tudo no processador. Faça bolinhas pequenas. Asse a 180°C por 12-15 min.'
  },
  {
    id: 19,
    title: 'Palitos de Batata-Doce',
    chapter: 'Petiscos Assados',
    petType: 'dog',
    category: 'baked',
    ingredients: [
      '1 batata-doce grande'
    ],
    instructions: 'Corte a batata em palitos finos. Asse a 120°C por 1h30, virando na metade, até desidratar.'
  },
  {
    id: 20,
    title: 'Biscoitos de Maçã e Cenoura',
    chapter: 'Petiscos Assados',
    petType: 'dog',
    category: 'baked',
    ingredients: [
      '1 xícara de cenoura ralada',
      '1 maçã ralada (sem sementes)',
      '1 ovo',
      '2 xícaras de farinha integral'
    ],
    instructions: 'Misture os ingredientes. Adicione água se necessário. Abra, corte e asse a 180°C por 20 min.'
  },
  {
    id: 21,
    title: '"Queijadinhas" de Frango',
    chapter: 'Petiscos Assados',
    petType: 'both',
    category: 'baked',
    ingredients: [
      '200g de frango moído',
      '1/4 xícara de queijo cottage (sem lactose)',
      '1 ovo'
    ],
    instructions: 'Misture tudo. Coloque em mini forminhas de muffin. Asse a 180°C por 15 min.'
  },
  {
    id: 22,
    title: 'Biscoitos de Banana e Aveia',
    chapter: 'Petiscos Assados',
    petType: 'dog',
    category: 'baked',
    ingredients: [
      '1 banana madura (amassada)',
      '1 xícara de aveia em flocos',
      '1 colher de sopa de óleo de coco'
    ],
    instructions: 'Misture tudo. Molde pequenos biscoitos. Asse a 180°C por 15 min.'
  },
  {
    id: 23,
    title: 'Tiras de Frango Seco (Jerky)',
    chapter: 'Petiscos Assados',
    petType: 'dog',
    category: 'baked',
    ingredients: [
      '2 peitos de frango'
    ],
    instructions: 'Corte o frango em tiras muito finas. Asse na menor temperatura possível (100°C) por 2-3 horas, até secar.'
  },
  {
    id: 24,
    title: 'Crackers de Salmão',
    chapter: 'Petiscos Assados',
    petType: 'cat',
    category: 'baked',
    ingredients: [
      '100g de salmão cozido',
      '1/2 xícara de farinha de arroz',
      '1 colher de chá de catnip (opcional)'
    ],
    instructions: 'Processe o salmão. Misture com a farinha e catnip. Adicione água aos poucos até dar liga. Abra fino e asse a 180°C por 10 min.'
  },
  {
    id: 25,
    title: 'Biscoitos de Mirtilo',
    chapter: 'Petiscos Assados',
    petType: 'dog',
    category: 'baked',
    ingredients: [
      '1/2 xícara de mirtilos (amassados)',
      '1 ovo',
      '1 colher de sopa de mel',
      '1.5 xícara de farinha de aveia'
    ],
    instructions: 'Misture tudo. Abra, corte e asse a 180°C por 15 min.'
  },
  {
    id: 26,
    title: 'Snacks de Couve',
    chapter: 'Petiscos Assados',
    petType: 'dog',
    category: 'baked',
    ingredients: [
      'Folhas de couve',
      '1 colher de chá de azeite'
    ],
    instructions: 'Rasgue a couve (sem o talo). Misture com o azeite. Asse a 150°C por 10-12 min, até ficar crocante.'
  },
  {
    id: 27,
    title: 'Biscoitos de Hortelã (Hálito Fresco)',
    chapter: 'Petiscos Assados',
    petType: 'dog',
    category: 'baked',
    ingredients: [
      '1 xícara de aveia',
      '1/4 xícara de salsa fresca picada',
      '1/4 xícara de hortelã fresca picada',
      '1 ovo'
    ],
    instructions: 'Processe tudo. Abra, corte e asse a 180°C por 20 min.'
  },
  {
    id: 28,
    title: 'Rolinhos de Peixe',
    chapter: 'Petiscos Assados',
    petType: 'cat',
    category: 'baked',
    ingredients: [
      '1 filé de tilápia (ou outro peixe branco)'
    ],
    instructions: 'Asse o filé por 10 min. Enrole-o firmemente e corte em fatias (como sushi).'
  },
  {
    id: 29,
    title: 'Biscoitos de Coco',
    chapter: 'Petiscos Assados',
    petType: 'dog',
    category: 'baked',
    ingredients: [
      '1/2 xícara de óleo de coco',
      '1 ovo',
      '2 xícaras de farinha de arroz'
    ],
    instructions: 'Misture tudo (o óleo de coco deve estar em estado pastoso). Abra, corte e asse a 170°C por 15 min.'
  },
  {
    id: 30,
    title: 'Mini Pizzas',
    chapter: 'Petiscos Assados',
    petType: 'dog',
    category: 'baked',
    ingredients: [
      '(Massa) 1/2 xícara de farinha de arroz',
      '1/4 xícara de purê de batata',
      '(Topo) 1 colher de molho de tomate (sem alho/cebola)',
      'Pitada de queijo sem lactose'
    ],
    instructions: 'Misture a massa e forme discos. Asse por 10 min. Coloque o topo e asse por mais 5 min.'
  },
  // Capítulo 4: Petiscos Congelados (31-40)
  {
    id: 31,
    title: 'Picolé de Melancia',
    chapter: 'Petiscos Congelados',
    petType: 'dog',
    category: 'frozen',
    ingredients: [
      'Melancia (sem sementes)',
      'Um pouco de água de coco (opcional)'
    ],
    instructions: 'Bata no liquidificador. Coloque em formas de gelo e congele.'
  },
  {
    id: 32,
    title: '"Sorvete" de Banana e Amendoim',
    chapter: 'Petiscos Congelados',
    petType: 'dog',
    category: 'frozen',
    ingredients: [
      '2 bananas maduras (congeladas)',
      '2 colheres de sopa de pasta de amendoim (SEM XILITOL)'
    ],
    instructions: 'Processe os ingredientes até ficar com textura de sorvete. Sirva imediatamente.'
  },
  {
    id: 33,
    title: 'Cubos de Caldo de Ossos',
    chapter: 'Petiscos Congelados',
    petType: 'both',
    category: 'frozen',
    ingredients: [
      'Caldo de ossos (caseiro, sem sal ou comprado específico para pets)'
    ],
    instructions: 'Despeje em formas de gelo e congele. Ótimo para hidratar no calor.'
  },
  {
    id: 34,
    title: 'Picolé de Iogurte e Frutas',
    chapter: 'Petiscos Congelados',
    petType: 'dog',
    category: 'frozen',
    ingredients: [
      '1 xícara de iogurte natural (sem lactose)',
      '1/2 xícara de morangos ou mirtilos'
    ],
    instructions: 'Bata no liquidificador. Congele em forminhas.'
  },
  {
    id: 35,
    title: 'Surpresa de Atum',
    chapter: 'Petiscos Congelados',
    petType: 'cat',
    category: 'frozen',
    ingredients: [
      'A água de 1 lata de atum (sem sal)'
    ],
    instructions: 'Congele a água em forminhas de gelo.'
  },
  {
    id: 36,
    title: 'Palito de Cenoura Congelado',
    chapter: 'Petiscos Congelados',
    petType: 'dog',
    category: 'frozen',
    ingredients: [
      'Cenouras grandes'
    ],
    instructions: 'Congele a cenoura inteira. Ótimo para dentes de filhotes.'
  },
  {
    id: 37,
    title: 'Cubos de Abóbora',
    chapter: 'Petiscos Congelados',
    petType: 'both',
    category: 'frozen',
    ingredients: [
      'Purê de abóbora (natural)'
    ],
    instructions: 'Congele o purê em formas de gelo. Ajuda na digestão.'
  },
  {
    id: 38,
    title: '"Iogurte" Grego de Coco',
    chapter: 'Petiscos Congelados',
    petType: 'dog',
    category: 'frozen',
    ingredients: [
      '1 xícara de leite de coco (de lata, puro)',
      '1/2 xícara de frutas (ex: manga)'
    ],
    instructions: 'Bata e congele em forminhas.'
  },
  {
    id: 39,
    title: 'Picolé de Frango',
    chapter: 'Petiscos Congelados',
    petType: 'both',
    category: 'frozen',
    ingredients: [
      'Água do cozimento de 1 peito de frango (sem sal)'
    ],
    instructions: 'Congele o caldo em formas de picolé. Pode colocar um biscoito fino como "palito".'
  },
  {
    id: 40,
    title: 'Snacks de Ervilha Congelada',
    chapter: 'Petiscos Congelados',
    petType: 'dog',
    category: 'frozen',
    ingredients: [
      'Ervilhas congeladas'
    ],
    instructions: 'Sirva diretamente do freezer (com moderação).'
  },
  // Capítulo 5: Ocasiões Especiais (41-50)
  {
    id: 41,
    title: 'Bolo de Aniversário de Carne',
    chapter: 'Ocasiões Especiais',
    petType: 'dog',
    category: 'special',
    ingredients: [
      '500g de carne moída',
      '1 ovo',
      '1/4 xícara de aveia',
      '1/2 xícara de cenoura ralada',
      'Cobertura: Purê de batata-doce ou iogurte grego (sem lactose)'
    ],
    instructions: 'Misture tudo. Coloque em forma de bolo pequena. Asse a 180°C por 35-40 min.'
  },
  {
    id: 42,
    title: '"Pupcakes" de Banana',
    chapter: 'Ocasiões Especiais',
    petType: 'dog',
    category: 'special',
    ingredients: [
      '1 banana amassada',
      '1 ovo',
      '1/2 xícara de farinha de aveia',
      '1 colher de chá de mel'
    ],
    instructions: 'Misture tudo. Coloque em forminhas de mini muffin. Asse a 180°C por 15 min.'
  },
  {
    id: 43,
    title: 'Bolo de Atum',
    chapter: 'Ocasiões Especiais',
    petType: 'cat',
    category: 'special',
    ingredients: [
      '1 lata de atum (sem sal)',
      '1 ovo',
      '1 colher de sopa de farinha de arroz'
    ],
    instructions: 'Misture tudo. Coloque em uma forma pequena (ramekin). Asse a 180°C por 12-15 min.'
  },
  {
    id: 44,
    title: 'Muffins de Maçã e Canela',
    chapter: 'Ocasiões Especiais',
    petType: 'dog',
    category: 'special',
    ingredients: [
      '1 maçã ralada (sem sementes)',
      '1 ovo',
      '1 xícara de farinha integral',
      '1/2 colher de chá de canela'
    ],
    instructions: 'Misture tudo. Asse em forminhas de muffin a 180°C por 20 min.'
  },
  {
    id: 45,
    title: '"Brigadeiros" de Fígado',
    chapter: 'Ocasiões Especiais',
    petType: 'dog',
    category: 'special',
    ingredients: [
      '100g de fígado cozido',
      '1/2 xícara de batata-doce cozida'
    ],
    instructions: 'Processe os dois até formar uma pasta grossa. Enrole em bolinhas.'
  },
  {
    id: 46,
    title: 'Bolo de Sardinha',
    chapter: 'Ocasiões Especiais',
    petType: 'cat',
    category: 'special',
    ingredients: [
      '1 lata de sardinha (em água)',
      '1 ovo',
      '1 colher de sopa de catnip (opcional)'
    ],
    instructions: 'Misture tudo e asse em uma forminha a 180°C por 15 min.'
  },
  {
    id: 47,
    title: 'Donuts de Abóbora',
    chapter: 'Ocasiões Especiais',
    petType: 'dog',
    category: 'special',
    ingredients: [
      '1 xícara de purê de abóbora',
      '1 ovo',
      '1 xícara de farinha de aveia'
    ],
    instructions: 'Misture. Coloque em forma de mini donuts. Asse a 180°C por 20 min.'
  },
  {
    id: 48,
    title: 'Trufas de Alfarroba',
    chapter: 'Ocasiões Especiais',
    petType: 'dog',
    category: 'special',
    ingredients: [
      '1/2 xícara de pasta de amendoim (SEM XILITOL)',
      '1/2 xícara de pó de alfarroba (substituto seguro do chocolate)',
      '1/4 xícara de óleo de coco'
    ],
    instructions: 'Misture, enrole e leve à geladeira para firmar.'
  },
  {
    id: 49,
    title: '"Petit Gâteau" de Carne',
    chapter: 'Ocasiões Especiais',
    petType: 'dog',
    category: 'special',
    ingredients: [
      '100g de carne moída',
      '1 ovo'
    ],
    instructions: 'Misture. Coloque em um ramekin. Asse a 200°C por 8-10 min (para ficar firme por fora e úmido por dentro).'
  },
  {
    id: 50,
    title: 'Patê Festivo de Peru',
    chapter: 'Ocasiões Especiais',
    petType: 'cat',
    category: 'special',
    ingredients: [
      '100g de peru moído (cozido)',
      '1 colher de sopa de caldo de peru (sem sal)',
      '1 colher de chá de salsa'
    ],
    instructions: 'Processe tudo até ficar um patê liso.'
  }
];
