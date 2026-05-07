// A placeholder image URL to be used for all items
const placeholderImage = 'https://d37byfojjwz7vp.cloudfront.net/new_resize_456_20251009182838768132.png';

// Prices converted from INR to USD at an approximate rate of 1 USD = 80 INR
export const menuItems = {
  'Big Yummy': [
    {
      id: '1',
      title: 'Big Yummy Chicken Burger',
      subtitle: 'Our signature chicken burger with special sauce',
      price: '3.74', // 299
      oldPrice: '4.36', // 349
      category: 'nonveg',
      isNew: true,
      calories: '690.2 kcal',
      image: "https://c38blhej2h.execute-api.ap-south-1.amazonaws.com/dev/png/456/20251009183054287805.png",
      hasImageBg: true,
    },
    {
      id: '2',
      title: 'Big Yummy Veg Supreme',
      subtitle: 'Plant-based patty with premium toppings',
      price: '3.49', // 279
      oldPrice: '3.99', // 319
      category: 'veg',
      calories: '520.5 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '33',
      title: 'Big Yummy Tandoori Chicken',
      subtitle: 'Tandoori flavored chicken patty, extra large',
      price: '3.99', // 319
      category: 'nonveg',
      calories: '710 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '34',
      title: 'Big Yummy Paneer Supreme',
      subtitle: 'Double paneer patty with spicy sauce',
      price: '3.74', // 299
      oldPrice: '4.24', // 339
      category: 'veg',
      isNew: true,
      calories: '650 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '35',
      title: 'Big Yummy Mutton Classic',
      subtitle: 'Juicy mutton patty with caramelized onions',
      price: '4.99', // 399
      category: 'nonveg',
      calories: '820 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '36',
      title: 'Big Yummy Vegan Delight',
      subtitle: 'Vegan patty, vegan cheese, and vegan mayo',
      price: '4.36', // 349
      category: 'veg',
      calories: '490 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '37',
      title: 'Big Yummy Double Chicken',
      subtitle: 'Two signature chicken patties, double the fun',
      price: '5.61', // 449
      oldPrice: '6.49', // 519
      category: 'nonveg',
      calories: '980 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '38',
      title: 'Big Yummy Double Veggie',
      subtitle: 'Two veg supreme patties, extra loaded',
      price: '5.24', // 419
      category: 'veg',
      calories: '810 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '39',
      title: 'Big Yummy Fish Fillet',
      subtitle: 'Crispy fish fillet with tartar sauce',
      price: '4.24', // 339
      category: 'nonveg',
      isNew: true,
      calories: '610 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '40',
      title: 'Big Yummy Corn & Spinach',
      subtitle: 'A wholesome patty of corn and spinach',
      price: '3.36', // 269
      category: 'veg',
      calories: '500 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
  'Saver Combos': [
    {
      id: '3',
      title: 'Family Feast (Non-Veg)',
      subtitle: '4 chicken burgers, 2 fries, and drinks',
      price: '11.24', // 899
      oldPrice: '13.74', // 1099
      category: 'nonveg',
      isNew: true,
      calories: '1800 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '4',
      title: 'Veg Saver Meal',
      subtitle: '1 veg burger, 1 fries, 1 drink',
      price: '2.49', // 199
      oldPrice: '3.11', // 249
      category: 'veg',
      calories: '850 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '41',
      title: 'Chicken Duo Combo',
      subtitle: '2 chicken burgers, 2 regular fries',
      price: '6.24', // 499
      oldPrice: '7.49', // 599
      category: 'nonveg',
      calories: '1400 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '42',
      title: 'Veg Duo Combo',
      subtitle: '2 veg supreme burgers, 2 regular fries',
      price: '5.74', // 459
      category: 'veg',
      calories: '1200 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '43',
      title: 'Chicken Wrap Meal',
      subtitle: '1 chicken wrap, 1 fries, 1 drink',
      price: '3.11', // 249
      category: 'nonveg',
      isNew: true,
      calories: '920 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '44',
      title: 'Paneer Wrap Meal',
      subtitle: '1 paneer wrap, 1 fries, 1 drink',
      price: '2.99', // 239
      category: 'veg',
      calories: '880 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '45',
      title: 'Breakfast Combo',
      subtitle: '1 egg burger, 1 hash brown, 1 coffee',
      price: '2.24', // 179
      category: 'nonveg',
      calories: '600 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '46',
      title: 'Veg Breakfast Combo',
      subtitle: '1 veg puff, 1 hash brown, 1 coffee',
      price: '2.11', // 169
      category: 'veg',
      calories: '550 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '47',
      title: 'Kids Meal (Chicken)',
      subtitle: '1 small chicken burger, 1 small fries, 1 toy',
      price: '3.74', // 299
      category: 'nonveg',
      calories: '700 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '48',
      title: 'Kids Meal (Veg)',
      subtitle: '1 small veg burger, 1 small fries, 1 toy',
      price: '3.49', // 279
      category: 'veg',
      calories: '650 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
  'Protein Plus': [
    {
      id: '5',
      title: 'Grilled Chicken Salad',
      subtitle: 'High-protein grilled chicken breast strips',
      price: '4.36', // 349
      oldPrice: '5.00', // 400
      category: 'nonveg',
      calories: '450 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '6',
      title: 'Paneer Power Wrap',
      subtitle: 'Spicy paneer and quinoa in a whole-wheat wrap',
      price: '3.74', // 299
      oldPrice: '4.38', // 350
      category: 'veg',
      isNew: true,
      calories: '550 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '7',
      title: 'Double Egg Fit Burger',
      subtitle: 'Two eggs, chicken patty, no mayo, wheat bun',
      price: '3.61', // 289
      category: 'nonveg',
      calories: '510 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '49',
      title: 'Quinoa Salad (Veg)',
      subtitle: 'Quinoa, chickpeas, bell peppers, light dressing',
      price: '3.49', // 279
      category: 'veg',
      calories: '380 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '50',
      title: 'Chicken Seekh Kebab (6 Pcs)',
      subtitle: 'High-protein, low-fat chicken kebabs',
      price: '3.99', // 319
      category: 'nonveg',
      calories: '420 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '51',
      title: 'Tofu & Broccoli Bowl',
      subtitle: 'Stir-fried tofu and broccoli in soy-ginger sauce',
      price: '4.24', // 339
      category: 'veg',
      calories: '430 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '52',
      title: 'Grilled Fish Steak',
      subtitle: 'Grilled fish fillet with steamed vegetables',
      price: '5.61', // 449
      oldPrice: '6.25', // 500
      category: 'nonveg',
      calories: '480 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '53',
      title: 'Soya Power Burger',
      subtitle: 'High-protein soya patty in a whole-wheat bun',
      price: '3.11', // 249
      category: 'veg',
      calories: '460 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '54',
      title: 'Chicken Breast Strips (Grilled)',
      subtitle: 'Simple, grilled chicken breast strips',
      price: '3.74', // 299
      category: 'nonveg',
      calories: '310 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '55',
      title: 'Mixed Bean Salad',
      subtitle: 'A mix of kidney beans, chickpeas, and lentils',
      price: '3.24', // 259
      category: 'veg',
      calories: '390 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
  'Group Sharing': [
    {
      id: '8',
      title: 'Mega Share Box (Non-Veg)',
      subtitle: '4 chicken burgers, 6 wings, 2 large fries',
      price: '12.49', // 999
      oldPrice: '16.24', // 1299
      category: 'nonveg',
      calories: '3500 kcal',
      image: 'https://c38blhej2h.execute-api.ap-south-1.amazonaws.com/dev/png/456/20250908192340071205.png',
      hasImageBg: true,
    },
    {
      id: '9',
      title: 'Veg Party Pack',
      subtitle: '4 veg supreme, 4 veg puffs, 2 large fries',
      price: '11.24', // 899
      oldPrice: '14.99', // 1199
      category: 'veg',
      isNew: true,
      calories: '3100 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '56',
      title: 'Chicken Wings Bucket (20 Pcs)',
      subtitle: '20 pieces of hot and crispy chicken wings',
      price: '9.99', // 799
      category: 'nonveg',
      calories: '2800 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '57',
      title: 'Veggie Delights Platter',
      subtitle: '6 veg puffs, 6 hash browns, 2 peri peri fries',
      price: '8.74', // 699
      category: 'veg',
      calories: '2500 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '58',
      title: 'The Pizza Combo (Non-Veg)',
      subtitle: '2 non-veg pizzas, 1 garlic bread, 2 cokes',
      price: '10.61', // 849
      oldPrice: '12.49', // 999
      category: 'nonveg',
      calories: '2200 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '59',
      title: 'The Pizza Combo (Veg)',
      subtitle: '2 veg pizzas, 1 garlic bread, 2 cokes',
      price: '9.99', // 799
      oldPrice: '11.86', // 949
      category: 'veg',
      calories: '2000 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '60',
      title: 'Burger Bonanza (6 Pack)',
      subtitle: '6 Aloo Tikki burgers',
      price: '6.24', // 499
      category: 'veg',
      calories: '2100 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '61',
      title: 'Burger Bonanza (6 Pack Chicken)',
      subtitle: '6 Small chicken burgers',
      price: '7.49', // 599
      category: 'nonveg',
      calories: '2400 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '62',
      title: 'Wrap Party (4 Wraps)',
      subtitle: '2 chicken wraps, 2 paneer wraps',
      price: '9.99', // 799
      category: 'nonveg',
      calories: '1900 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '63',
      title: 'Dessert Share Box',
      subtitle: '4 choco lava cakes, 4 brownies',
      price: '7.49', // 599
      category: 'veg',
      isNew: true,
      calories: '3000 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
  'Burgers & Wraps': [
    {
      id: '10',
      title: 'Classic Chicken Wrap',
      subtitle: 'Juicy chicken tikka in a soft tortilla',
      price: '2.74', // 219
      category: 'nonveg',
      calories: '480 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '11',
      title: 'Spicy Paneer Burger',
      subtitle: 'Crispy paneer patty with tangy sauce',
      price: '2.49', // 199
      oldPrice: '2.86', // 229
      category: 'veg',
      calories: '560 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '12',
      title: 'Aloo Tikki Burger',
      subtitle: 'The classic all-time favorite burger',
      price: '1.24', // 99
      category: 'veg',
      calories: '350 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '64',
      title: 'Whopper Chicken',
      subtitle: 'Our signature oversized chicken burger',
      price: '3.99', // 319
      category: 'nonveg',
      isNew: true,
      calories: '710 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '65',
      title: 'Whopper Veg',
      subtitle: 'Our signature oversized veg burger',
      price: '3.74', // 299
      category: 'veg',
      calories: '650 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '66',
      title: 'Mutton Kebab Wrap',
      subtitle: 'Spicy mutton kebabs in a paratha',
      price: '3.61', // 289
      category: 'nonveg',
      calories: '620 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '67',
      title: 'Cheesy Veg Wrap',
      subtitle: 'Mixed veggies and a melting cheese slice',
      price: '2.36', // 189
      category: 'veg',
      calories: '410 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '68',
      title: 'Fish Fillet Burger',
      subtitle: 'Crispy fish fillet with tartar sauce',
      price: '3.11', // 249
      category: 'nonveg',
      calories: '530 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '69',
      title: 'Tandoori Paneer Wrap',
      subtitle: 'Smoky tandoori paneer tikka wrap',
      price: '2.99', // 239
      category: 'veg',
      isNew: true,
      calories: '510 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '70',
      title: 'Double Chicken Burger',
      subtitle: 'Two crispy chicken patties',
      price: '3.61', // 289
      oldPrice: '4.00', // 320
      category: 'nonveg',
      calories: '680 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
  ],
  'Fries & Sides': [
    {
      id: '13',
      title: 'Peri Peri Fries (Large)',
      subtitle: 'Our signature fries with spicy seasoning',
      price: '1.86', // 149
      oldPrice: '2.24', // 179
      category: 'veg',
      isNew: true,
      calories: '480 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '14',
      title: 'Chicken Wings (6 Pcs)',
      subtitle: 'Hot and crispy, tossed in BBQ sauce',
      price: '3.74', // 299
      category: 'nonveg',
      calories: '610 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '15',
      title: 'Veg Pizza Puff (2 Pcs)',
      subtitle: 'Crispy puff with veggie and cheese filling',
      price: '1.61', // 129
      category: 'veg',
      calories: '320 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '71',
      title: 'French Fries (Large)',
      subtitle: 'Classic salted golden fries',
      price: '1.61', // 129
      category: 'veg',
      calories: '450 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '72',
      title: 'Chicken McNuggets (9 Pcs)',
      subtitle: 'Tender, juicy chicken nuggets',
      price: '3.11', // 249
      category: 'nonveg',
      calories: '420 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '73',
      title: 'Cheesy Fries',
      subtitle: 'Fries loaded with warm cheese sauce',
      price: '2.24', // 179
      category: 'veg',
      calories: '530 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '74',
      title: 'Hash Browns (2 Pcs)',
      subtitle: 'Crispy golden potato patties',
      price: '1.11', // 89
      category: 'veg',
      calories: '150 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '75',
      title: 'Onion Rings (8 Pcs)',
      subtitle: 'Crispy fried onion rings',
      price: '1.49', // 119
      category: 'veg',
      calories: '350 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '76',
      title: 'Chicken Strips (4 Pcs)',
      subtitle: 'Tender and crispy chicken tenders',
      price: '2.49', // 199
      oldPrice: '2.86', // 229
      category: 'nonveg',
      calories: '360 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '77',
      title: 'Garlic Bread (4 Pcs)',
      subtitle: 'Toasted bread with garlic butter',
      price: '1.74', // 139
      category: 'veg',
      calories: '280 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
  'Pizzas': [
    {
      id: '16',
      title: 'Margherita Pizza (7")',
      subtitle: 'Classic cheese and tomato pizza',
      price: '3.11', // 249
      category: 'veg',
      calories: '650 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '17',
      title: 'Chicken Pepperoni (7")',
      subtitle: 'Loaded with chicken pepperoni and cheese',
      price: '4.36', // 349
      oldPrice: '4.99', // 399
      category: 'nonveg',
      isNew: true,
      calories: '810 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '78',
      title: 'Veggie Supreme Pizza (7")',
      subtitle: 'Onions, capsicum, olives, and mushrooms',
      price: '3.99', // 319
      category: 'veg',
      calories: '720 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '79',
      title: 'Tandoori Paneer Pizza (7")',
      subtitle: 'Spicy tandoori paneer and onions',
      price: '4.24', // 339
      category: 'veg',
      calories: '780 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '80',
      title: 'BBQ Chicken Pizza (7")',
      subtitle: 'Grilled chicken, onions, and BBQ sauce',
      price: '4.49', // 359
      category: 'nonveg',
      calories: '830 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '81',
      title: 'Spicy Chicken Pizza (7")',
      subtitle: 'Hot chicken, jalapenos, and red peppers',
      price: '4.49', // 359
      category: 'nonveg',
      calories: '850 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '82',
      title: 'Farmhouse Pizza (7")',
      subtitle: 'A medley of garden fresh vegetables',
      price: '3.99', // 319
      category: 'veg',
      calories: '710 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '83',
      title: 'Double Cheese Margherita (7")',
      subtitle: 'Classic margherita with extra cheese',
      price: '3.74', // 299
      oldPrice: '4.11', // 329
      category: 'veg',
      calories: '740 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '84',
      title: 'Chicken Keema Pizza (7")',
      subtitle: 'Spicy chicken keema and onions',
      price: '4.61', // 369
      category: 'nonveg',
      isNew: true,
      calories: '870 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '85',
      title: 'Mushroom Delight Pizza (7")',
      subtitle: 'Loaded with mushrooms and cheese',
      price: '3.86', // 309
      category: 'veg',
      calories: '700 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
  'Pastas': [
    {
      id: '18',
      title: 'Creamy Pesto Pasta (Veg)',
      subtitle: 'Penne in a rich and creamy pesto sauce',
      price: '3.61', // 289
      category: 'veg',
      calories: '590 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '19',
      title: 'Chicken Arrabiata (Non-Veg)',
      subtitle: 'Spicy tomato sauce with chicken chunks',
      price: '4.11', // 329
      category: 'nonveg',
      calories: '640 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '86',
      title: 'Alfredo Pasta (Veg)',
      subtitle: 'Classic white sauce pasta with mushrooms',
      price: '3.74', // 299
      category: 'veg',
      calories: '680 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '87',
      title: 'Alfredo Pasta (Chicken)',
      subtitle: 'Classic white sauce pasta with chicken',
      price: '4.24', // 339
      category: 'nonveg',
      calories: '730 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '88',
      title: 'Spicy Tomato Pasta (Veg)',
      subtitle: 'Penne in a tangy red sauce with veggies',
      price: '3.49', // 279
      category: 'veg',
      calories: '550 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '89',
      title: 'Mac & Cheese (Veg)',
      subtitle: 'The ultimate comfort food',
      price: '3.36', // 269
      oldPrice: '3.74', // 299
      category: 'veg',
      isNew: true,
      calories: '710 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '90',
      title: 'Mac & Cheese (Chicken)',
      subtitle: 'Creamy mac & cheese with chicken bits',
      price: '3.86', // 309
      category: 'nonveg',
      calories: '790 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '91',
      title: 'Aglio Olio (Veg)',
      subtitle: 'Spaghetti tossed in garlic and olive oil',
      price: '3.24', // 259
      category: 'veg',
      calories: '510 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '92',
      title: 'Aglio Olio (Chicken)',
      subtitle: 'Spaghetti with garlic, olive oil, and chicken',
      price: '3.74', // 299
      category: 'nonveg',
      calories: '590 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '93',
      title: 'Mushroom Cream Pasta',
      subtitle: 'Creamy pasta loaded with mushrooms',
      price: '3.86', // 309
      category: 'veg',
      calories: '700 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
  'Burgers': [
    {
      id: '20',
      title: 'Double Cheese Veg Burger',
      subtitle: 'Two veg patties loaded with extra cheese',
      price: '3.24', // 259
      oldPrice: '3.74', // 299
      category: 'veg',
      calories: '680 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '21',
      title: 'Whopper Chicken',
      subtitle: 'Our signature oversized chicken burger',
      price: '3.99', // 319
      category: 'nonveg',
      isNew: true,
      calories: '710 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '94',
      title: 'Classic Chicken Burger',
      subtitle: 'A simple, classic chicken patty burger',
      price: '1.86', // 149
      category: 'nonveg',
      calories: '450 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '95',
      title: 'Classic Veg Burger',
      subtitle: 'A simple, classic veg patty burger',
      price: '1.61', // 129
      category: 'veg',
      calories: '410 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '96',
      title: 'Tandoori Paneer Burger',
      subtitle: 'Smoky tandoori paneer patty in a bun',
      price: '2.99', // 239
      category: 'veg',
      calories: '580 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '97',
      title: 'Tandoori Chicken Burger',
      subtitle: 'Spicy tandoori chicken tikka in a bun',
      price: '3.24', // 259
      category: 'nonveg',
      calories: '610 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '98',
      title: 'Mutton Burger',
      subtitle: 'Juicy mutton patty, perfectly grilled',
      price: '4.36', // 349
      oldPrice: '4.99', // 399
      category: 'nonveg',
      calories: '780 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '99',
      title: 'Corn & Spinach Burger',
      subtitle: 'A wholesome patty of corn and spinach',
      price: '2.49', // 199
      category: 'veg',
      calories: '500 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '100',
      title: 'Spicy Chicken King',
      subtitle: 'Extra spicy chicken patty with jalapenos',
      price: '3.49', // 279
      category: 'nonveg',
      isNew: true,
      calories: '660 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '101',
      title: 'Spicy Veg King',
      subtitle: 'Extra spicy veg patty with jalapenos',
      price: '3.11', // 249
      category: 'veg',
      calories: '610 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
  'Wraps': [
    {
      id: '22',
      title: 'Cheesy Veg Wrap',
      subtitle: 'Mixed veggies and a melting cheese slice',
      price: '2.36', // 189
      category: 'veg',
      calories: '410 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '23',
      title: 'Chicken Seekh Kebab Wrap',
      subtitle: 'Smoky seekh kebabs with mint mayo',
      price: '3.11', // 249
      oldPrice: '3.49', // 279
      category: 'nonveg',
      calories: '530 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '102',
      title: 'Paneer Tikka Wrap',
      subtitle: 'Classic paneer tikka in a soft tortilla',
      price: '2.86', // 229
      category: 'veg',
      isNew: true,
      calories: '490 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '103',
      title: 'Chicken Tikka Wrap',
      subtitle: 'Juicy chicken tikka with onions and mint sauce',
      price: '2.99', // 239
      category: 'nonveg',
      calories: '510 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '104',
      title: 'Aloo Paneer Wrap',
      subtitle: 'Aloo patty and paneer bits in a wrap',
      price: '2.49', // 199
      category: 'veg',
      calories: '460 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '105',
      title: 'Egg & Chicken Wrap',
      subtitle: 'Scrambled egg and chicken chunks',
      price: '2.74', // 219
      category: 'nonveg',
      calories: '540 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '106',
      title: 'Veggie Delight Wrap',
      subtitle: 'A simple wrap with fresh veggies and mayo',
      price: '1.86', // 149
      category: 'veg',
      calories: '320 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '107',
      title: 'Mutton Kebab Wrap',
      subtitle: 'Spicy mutton kebabs in a paratha',
      price: '3.61', // 289
      category: 'nonveg',
      calories: '620 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '108',
      title: 'Chana Masala Wrap',
      subtitle: 'Spicy chana masala in a whole-wheat wrap',
      price: '2.24', // 179
      category: 'veg',
      calories: '430 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '109',
      title: 'Double Chicken Wrap',
      subtitle: 'Extra chicken for the extra hungry',
      price: '3.74', // 299
      oldPrice: '4.25', // 340
      category: 'nonveg',
      calories: '710 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
  ],
  'Beverages': [
    {
      id: '24',
      title: 'Classic Cold Coffee',
      subtitle: 'Thick and creamy cold coffee shake',
      price: '2.49', // 199
      category: 'veg',
      calories: '350 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '25',
      title: 'Iced Lemon Tea',
      subtitle: 'Refreshing and light with a hint of lemon',
      price: '1.61', // 129
      oldPrice: '1.86', // 149
      category: 'veg',
      calories: '110 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '26',
      title: 'Coke (Medium)',
      subtitle: 'Goes with everything',
      price: '1.24', // 99
      category: 'veg',
      calories: '140 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '110',
      title: 'Chocolate Shake',
      subtitle: 'Thick chocolate shake with ice cream',
      price: '2.74', // 219
      category: 'veg',
      calories: '450 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '111',
      title: 'Strawberry Shake',
      subtitle: 'Made with real strawberry pulp',
      price: '2.74', // 219
      category: 'veg',
      isNew: true,
      calories: '430 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '112',
      title: 'Mineral Water',
      subtitle: 'Packaged drinking water',
      price: '0.75', // 60
      category: 'veg',
      calories: '0 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '113',
      title: 'Hot Coffee (Regular)',
      subtitle: 'Freshly brewed hot coffee',
      price: '1.49', // 119
      category: 'veg',
      calories: '90 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '114',
      title: 'Masala Chai',
      subtitle: 'Hot tea with Indian spices',
      price: '1.24', // 99
      category: 'veg',
      calories: '70 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '115',
      title: 'Fresh Lime Soda',
      subtitle: 'Sweet and salty fresh lime soda',
      price: '1.36', // 109
      category: 'veg',
      calories: '120 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '116',
      title: 'Diet Coke (Can)',
      subtitle: 'Zero sugar, zero calories',
      price: '1.36', // 109
      category: 'veg',
      calories: '1 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
  ],
  'Desserts': [
    {
      id: '27',
      title: 'Choco Lava Cake',
      subtitle: 'Warm chocolate cake with a gooey center',
      price: '1.49', // 119
      category: 'veg',
      isNew: true,
      calories: '380 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '28',
      title: 'Oreo Blast Shake',
      subtitle: 'Thick shake blended with Oreo cookies',
      price: '2.74', // 219
      category: 'veg',
      calories: '490 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '117',
      title: 'Hot Fudge Sundae',
      subtitle: 'Soft serve ice cream with hot chocolate fudge',
      price: '1.86', // 149
      category: 'veg',
      calories: '330 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '118',
      title: 'Strawberry Sundae',
      subtitle: 'Soft serve with strawberry sauce',
      price: '1.86', // 149
      category: 'veg',
      calories: '310 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '119',
      title: 'Soft Serve Cone',
      subtitle: 'Classic vanilla soft serve ice cream cone',
      price: '0.99', // 79
      category: 'veg',
      calories: '180 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '120',
      title: 'Chocolate Brownie',
      subtitle: 'Dense and fudgy chocolate brownie',
      price: '1.61', // 129
      oldPrice: '1.86', // 149
      category: 'veg',
      calories: '410 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '121',
      title: 'Apple Pie',
      subtitle: 'Crispy, flaky crust with a hot apple filling',
      price: '1.24', // 99
      category: 'veg',
      calories: '250 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '122',
      title: 'Blueberry Cheesecake',
      subtitle: 'Rich cheesecake with a blueberry topping',
      price: '3.11', // 249
      category: 'veg',
      calories: '460 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '123',
      title: 'Red Velvet Pastry',
      subtitle: 'A slice of classic red velvet pastry',
      price: '2.49', // 199
      category: 'veg',
      calories: '430 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '124',
      title: 'Chocolate Mousse',
      subtitle: 'Light and airy chocolate mousse',
      price: '1.74', // 139
      category: 'veg',
      calories: '320 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
  'Snacks': [
    {
      id: '29',
      title: 'Hash Browns (2 Pcs)',
      subtitle: 'Crispy golden potato patties',
      price: '1.11', // 89
      category: 'veg',
      calories: '150 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '30',
      title: 'Chicken Strips (4 Pcs)',
      subtitle: 'Tender and crispy chicken tenders',
      price: '2.49', // 199
      oldPrice: '2.86', // 229
      category: 'nonveg',
      calories: '360 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '125',
      title: 'Veg Pizza Puff (1 Pc)',
      subtitle: 'Crispy puff with veggie and cheese filling',
      price: '0.86', // 69
      category: 'veg',
      calories: '160 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '126',
      title: 'Chicken McNuggets (6 Pcs)',
      subtitle: 'Tender, juicy chicken nuggets',
      price: '2.49', // 199
      category: 'nonveg',
      calories: '280 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '127',
      title: 'French Fries (Medium)',
      subtitle: 'Classic salted golden fries',
      price: '1.36', // 109
      category: 'veg',
      calories: '350 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '128',
      title: 'Cheesy Veg Nuggets (6 Pcs)',
      subtitle: 'Crispy nuggets with a cheesy vegetable filling',
      price: '1.86', // 149
      category: 'veg',
      isNew: true,
      calories: '310 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '129',
      title: 'Popcorn Chicken (Medium)',
      subtitle: 'Bite-sized crispy chicken pieces',
      price: '2.36', // 189
      category: 'nonveg',
      calories: '400 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '130',
      title: 'Masala Wedges (Medium)',
      subtitle: 'Potato wedges with a spicy masala coating',
      price: '1.49', // 119
      category: 'veg',
      calories: '380 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '131',
      title: 'Fish Fingers (5 Pcs)',
      subtitle: 'Crispy fried fish fingers with tartar dip',
      price: '2.86', // 229
      category: 'nonveg',
      calories: '390 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '132',
      title: 'Onion Rings (6 Pcs)',
      subtitle: 'Crispy fried onion rings',
      price: '1.24', // 99
      category: 'veg',
      calories: '280 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
  'Salads': [
    {
      id: '31',
      title: 'Fresh Garden Salad',
      subtitle: 'Lettuce, tomatoes, cucumbers, and olives',
      price: '2.49', // 199
      category: 'veg',
      calories: '120 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '32',
      title: 'Caesar Salad (Chicken)',
      subtitle: 'Classic caesar with grilled chicken',
      price: '3.74', // 299
      category: 'nonveg',
      isNew: true,
      calories: '410 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '133',
      title: 'Caesar Salad (Veg)',
      subtitle: 'Classic caesar with croutons and parmesan',
      price: '3.11', // 249
      category: 'veg',
      calories: '350 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '134',
      title: 'Greek Salad (Veg)',
      subtitle: 'Feta cheese, olives, cucumbers, and bell peppers',
      price: '3.49', // 279
      category: 'veg',
      calories: '320 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '135',
      title: 'Grilled Paneer Salad',
      subtitle: 'Grilled paneer strips on a bed of lettuce',
      price: '3.61', // 289
      category: 'veg',
      calories: '430 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '136',
      title: 'Smoked Chicken Salad',
      subtitle: 'Smoked chicken, lettuce, and honey mustard',
      price: '3.99', // 319
      category: 'nonveg',
      calories: '450 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '137',
      title: 'Quinoa & Chickpea Salad',
      subtitle: 'Healthy quinoa with protein-rich chickpeas',
      price: '3.74', // 299
      category: 'veg',
      calories: '390 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '138',
      title: 'Egg Salad',
      subtitle: 'Boiled eggs, lettuce, and light mayo',
      price: '2.99', // 239
      category: 'nonveg',
      calories: '360 kcal',
      image: placeholderImage,
      hasImageBg: true,
    },
    {
      id: '139',
      title: 'Pasta Salad (Veg)',
      subtitle: 'Cold pasta salad with veggies and vinaigrette',
      price: '3.36', // 269
      category: 'veg',
      calories: '380 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
    {
      id: '140',
      title: 'Fruit Salad',
      subtitle: 'A fresh mix of seasonal fruits',
      price: '2.74', // 219
      category: 'veg',
      calories: '180 kcal',
      image: placeholderImage,
      hasImageBg: false,
    },
  ],
};