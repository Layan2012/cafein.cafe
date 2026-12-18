export const CATEGORIES = ['All', 'Desserts', 'Breakfast', 'Drinks'];

export function formatPrice(amount) {
  const num = Number(amount) || 0;
  return `${Math.round(num)} EGP`;
}

export const PRODUCTS = [
  // =========================================================
  // DESSERTS (10 items)
  // =========================================================
  {
    id: 'dark-ganache-torte',
    name: 'Dark Espresso Torte',
    category: 'Desserts',
    price: 175,
    image: '/images/products/dark-ganache-torte.jpg',
    shortDesc: 'Velvety 70% dark chocolate sponge layered with salted caramel.',
    longDesc:
      'Four rich layers of moist dark cocoa sponge infused with single-origin espresso, folded between silky dark chocolate ganache and warm slow-cooked salted caramel ribbons.',
    ingredients: ['70% Dark Belgian Chocolate', 'Espresso Infusion', 'Salted Caramel', 'Cultured Butter', 'Free-Range Eggs', 'Cocoa Powder'],
  },
  {
    id: 'classic-tiramisu',
    name: 'Velvet Espresso Tiramisu',
    category: 'Desserts',
    price: 165,
    image: '/images/products/classic-tiramisu.jpg',
    shortDesc: 'Espresso-soaked savoiardi with whipped mascarpone and cocoa.',
    longDesc:
      'Traditional Italian mascarpone cream whipped to an airy mousse, layered over delicate ladyfingers steeped in freshly pulled dark roast espresso and dusted with Dutch-process cocoa.',
    ingredients: ['Italian Mascarpone', 'Savoiardi Biscuits', 'Fresh Espresso', 'Heavy Cream', 'Vanilla Bean', 'Dutch Cocoa'],
  },
  {
    id: 'burnt-basque-cheesecake',
    name: 'Burnt Basque Cheesecake',
    category: 'Desserts',
    price: 190,
    image: '/images/products/burnt-basque-cheesecake.jpg',
    shortDesc: 'Caramelized golden crust with an ultra-creamy custard center.',
    longDesc:
      'Baked at high heat for a deeply caramelized, slightly smoky crust that gives way to an irresistibly soft, velvety vanilla-scented cream cheese center.',
    ingredients: ['Artisan Cream Cheese', 'Madagascar Vanilla', 'Heavy Cream', 'Organic Eggs', 'Cane Sugar', 'Sea Salt'],
  },
  {
    id: 'salted-caramel-tart',
    name: 'Salted Caramel Tartlet',
    category: 'Desserts',
    price: 145,
    image: '/images/products/salted-caramel-tart.jpg',
    shortDesc: 'Crisp cocoa pastry shell filled with amber caramel and ganache.',
    longDesc:
      'A buttery dark cocoa pâte sucrée shell poured with gooey amber sea-salt caramel and capped with a glossy dark chocolate mirror glaze.',
    ingredients: ['Cocoa Pastry Dough', 'Amber Caramel', 'Dark Couverture', 'Flaky Sea Salt', 'Cream', 'Sweet Butter'],
  },
  {
    id: 'almond-frangipane-croissant',
    name: 'Toasted Almond Croissant',
    category: 'Desserts',
    price: 120,
    image: '/images/products/almond-frangipane-croissant.jpg',
    shortDesc: 'Twice-baked flaky croissant filled with sweet almond frangipane.',
    longDesc:
      'Hand-laminated French butter croissant soaked lightly in vanilla syrup, generously filled with house-made roasted almond frangipane and crowned with toasted flaked almonds.',
    ingredients: ['French Cultured Butter', 'Almond Flour', 'Sliced Roasted Almonds', 'Stone-Ground Flour', 'Vanilla Syrup', 'Powdered Sugar'],
  },
  {
    id: 'warm-pecan-cinnamon-roll',
    name: 'Brown Butter Cinnamon Roll',
    category: 'Desserts',
    price: 125,
    image: '/images/products/warm-pecan-cinnamon-roll.jpg',
    shortDesc: 'Pillow-soft brioche spiral glazed with warm vanilla cream.',
    longDesc:
      'Overnight-proofed brioche dough swirled with roasted Ceylon cinnamon, dark muscovado brown sugar, and toasted pecans, finished with a tangy browned-butter glaze.',
    ingredients: ['Brioche Dough', 'Ceylon Cinnamon', 'Browned Butter', 'Muscovado Sugar', 'Toasted Pecans', 'Cream Cheese Glaze'],
  },
  {
    id: 'pistachio-eclairs',
    name: 'Dark Cocoa Éclair',
    category: 'Desserts',
    price: 135,
    image: '/images/products/pistachio-eclairs.jpg',
    shortDesc: 'Crisp choux pastry piped with Belgian chocolate pastry cream.',
    longDesc:
      'Golden baked choux pastry filled to order with velvety dark cocoa crème pâtissière and dipped in tempered bittersweet chocolate fondant.',
    ingredients: ['Choux Pastry', 'Belgian Dark Chocolate', 'Whole Milk', 'Egg Yolks', 'Vanilla Pod', 'Unsalted Butter'],
  },
  {
    id: 'brownie-fudge-square',
    name: '70% Cocoa Sea-Salt Brownie',
    category: 'Desserts',
    price: 110,
    image: '/images/products/brownie-fudge-square.jpg',
    shortDesc: 'Crackly-top fudgy chocolate square finished with flaky salt.',
    longDesc:
      'Dense, intensely chocolatey brownie baked with melted couverture chunks and espresso powder to amplify depth, balanced with crisp Maldon sea salt flakes on top.',
    ingredients: ['70% Dark Chocolate', 'Espresso Powder', 'Maldon Sea Salt', 'Brown Sugar', 'Cultured Butter', 'Cocoa Nibs'],
  },
  {
    id: 'creme-brulee-tart',
    name: 'Vanilla Bean Crème Brûlée',
    category: 'Desserts',
    price: 160,
    image: '/images/products/creme-brulee-tart.jpg',
    shortDesc: 'Silky roasted vanilla custard beneath a torched sugar crust.',
    longDesc:
      'Slow-steamed pure cream custard speckled with real Madagascar vanilla beans and torched to order for a crisp, shattering amber caramel top.',
    ingredients: ['Heavy Whipping Cream', 'Madagascar Vanilla Bean', 'Free-Range Egg Yolks', 'Raw Cane Sugar', 'Pinch of Salt'],
  },
  {
    id: 'hazelnut-mille-feuille',
    name: 'Hazelnut Praline Mille-Feuille',
    category: 'Desserts',
    price: 180,
    image: '/images/products/hazelnut-mille-feuille.jpg',
    shortDesc: 'Caramelized puff pastry stacked with Piedmont hazelnut mousseline.',
    longDesc:
      'Three crisp sheets of caramelized inverted puff pastry layered with rich Piedmont hazelnut praline cream and dusted with toasted hazelnut crunch.',
    ingredients: ['Caramelized Puff Pastry', 'Piedmont Hazelnuts', 'Praline Paste', 'Whipped Cream', 'Vanilla Custard', 'Butter'],
  },

  // =========================================================
  // BREAKFAST MEALS (10 items)
  // =========================================================
  {
    id: 'truffle-avocado-sourdough',
    name: 'Avocado & Poached Egg Tartine',
    category: 'Breakfast',
    price: 235,
    image: '/images/products/truffle-avocado-sourdough.jpg',
    shortDesc: 'Charred sourdough topped with sliced avocado and runny egg.',
    longDesc:
      'Thick-cut country sourdough toasted in olive oil, layered with smashed lemon-herb avocado, a perfectly poached farm egg, smoked paprika, and cracked black pepper.',
    ingredients: ['Artisan Sourdough', 'Hass Avocado', 'Poached Farm Egg', 'Cold-Pressed Olive Oil', 'Smoked Paprika', 'Lemon Zest'],
  },
  {
    id: 'smoked-salmon-brioche',
    name: 'Smoked Salmon Brioche Benedict',
    category: 'Breakfast',
    price: 295,
    image: '/images/products/smoked-salmon-brioche.jpg',
    shortDesc: 'Toasted brioche, cold-smoked salmon, poached eggs, hollandaise.',
    longDesc:
      'Warm buttered brioche rounds crowned with silky oak-smoked Atlantic salmon, two soft-poached eggs, house-whisked lemon hollandaise, and fresh dill.',
    ingredients: ['Toasted Brioche', 'Smoked Atlantic Salmon', 'Poached Eggs', 'Lemon Hollandaise', 'Fresh Dill', 'Capers'],
  },
  {
    id: 'brioche-french-toast',
    name: 'Caramelized Brioche French Toast',
    category: 'Breakfast',
    price: 225,
    image: '/images/products/brioche-french-toast.jpg',
    shortDesc: 'Thick-cut custard brioche with berries and warm maple.',
    longDesc:
      'Thick slices of house brioche steeped in cinnamon-vanilla custard, pan-seared in browned butter until golden, and served with seasonal berries and pure maple syrup.',
    ingredients: ['House Brioche', 'Vanilla Custard', 'Pure Maple Syrup', 'Fresh Berries', 'Whipped Mascarpone', 'Cinnamon'],
  },
  {
    id: 'ricotta-berry-pancakes',
    name: 'Whipped Ricotta Stack',
    category: 'Breakfast',
    price: 220,
    image: '/images/products/ricotta-berry-pancakes.jpg',
    shortDesc: 'Cloud-like buttermilk ricotta pancakes with honey butter.',
    longDesc:
      'Three tall, tender pancakes folded with fresh whole-milk ricotta and lemon zest, topped with whipped wildflower honey butter and warm maple drizzle.',
    ingredients: ['Whole-Milk Ricotta', 'Buttermilk', 'Wildflower Honey', 'Maple Syrup', 'Lemon Zest', 'Farm Eggs'],
  },
  {
    id: 'herb-shakshuka-skillet',
    name: 'Spiced Cast-Iron Shakshuka',
    category: 'Breakfast',
    price: 250,
    image: '/images/products/herb-shakshuka-skillet.jpg',
    shortDesc: 'Baked eggs in roasted tomato-pepper sauce with warm sourdough.',
    longDesc:
      'Slow-simmered crushed San Marzano tomatoes, roasted red peppers, caramelized onions, cumin, and smoked paprika topped with two baked eggs, crumbled feta, and crusty bread.',
    ingredients: ['San Marzano Tomatoes', 'Roasted Bell Peppers', 'Baked Eggs', 'Aged Feta Cheese', 'Fresh Parsley', 'Grilled Sourdough'],
  },
  {
    id: 'turkey-gruyere-croissant',
    name: 'Warm Turkey & Gruyère Croissant',
    category: 'Breakfast',
    price: 210,
    image: '/images/products/turkey-gruyere-croissant.jpg',
    shortDesc: 'Flaky butter croissant pressed with smoked turkey and melted Gruyère.',
    longDesc:
      'Freshly baked butter croissant layered with herb-roasted smoked turkey breast, aged Swiss Gruyère cheese, Dijon mustard aioli, and crisp baby arugula.',
    ingredients: ['Butter Croissant', 'Smoked Turkey Breast', 'Aged Gruyère', 'Dijon Aioli', 'Baby Arugula', 'Cracked Pepper'],
  },
  {
    id: 'honey-granola-parfait',
    name: 'Roasted Fig & Granola Bowl',
    category: 'Breakfast',
    price: 185,
    image: '/images/products/honey-granola-parfait.jpg',
    shortDesc: 'Strained Greek yogurt with toasted maple-pecan oat granola.',
    longDesc:
      'Thick strained Greek yogurt swirled with raw blossom honey, topped with crunchy house-toasted oat and almond granola, fresh berries, and chia seeds.',
    ingredients: ['Greek Yogurt', 'Toasted Oat Granola', 'Raw Honey', 'Fresh Berries', 'Roasted Almonds', 'Chia Seeds'],
  },
  {
    id: 'scrambled-truffle-toast',
    name: 'Soft-Folded Truffle Scramble',
    category: 'Breakfast',
    price: 240,
    image: '/images/products/scrambled-truffle-toast.jpg',
    shortDesc: 'Creamy slow-cooked eggs with chives on rustic buttered toast.',
    longDesc:
      'Pasture-raised eggs gently folded in cultured butter until velvety, kissed with black truffle oil, aged parmesan shavings, and fresh chives over toasted sourdough.',
    ingredients: ['Pasture-Raised Eggs', 'Black Truffle Oil', 'Cultured Butter', 'Aged Parmesan', 'Fresh Chives', 'Sourdough Toast'],
  },
  {
    id: 'crispy-waffle-praline',
    name: 'Belgian Liège Praline Waffle',
    category: 'Breakfast',
    price: 215,
    image: '/images/products/crispy-waffle-praline.jpg',
    shortDesc: 'Pearl-sugar crisp waffle with espresso caramel and cream.',
    longDesc:
      'Authentic Belgian Liège waffle studded with caramelized pearl sugar, served warm with whipped vanilla cream, roasted hazelnut crumble, and cocoa drizzle.',
    ingredients: ['Pearl Sugar Dough', 'Vanilla Cream', 'Hazelnut Crumble', 'Dark Cocoa Sauce', 'Cultured Butter', 'Sea Salt'],
  },
  {
    id: 'mediterranean-halloumi-plate',
    name: 'Charred Halloumi & Olive Plate',
    category: 'Breakfast',
    price: 245,
    image: '/images/products/mediterranean-halloumi-plate.jpg',
    shortDesc: 'Grilled halloumi, soft eggs, olives, za’atar and warm flatbread.',
    longDesc:
      'Pan-seared golden halloumi paired with soft-boiled eggs, marinated Kalamata olives, vine tomatoes, cucumber ribbons, wild za’atar olive oil, and warm flatbread.',
    ingredients: ['Grilled Halloumi', 'Soft-Boiled Eggs', 'Kalamata Olives', 'Za’atar & Olive Oil', 'Vine Tomatoes', 'Warm Flatbread'],
  },

  // =========================================================
  // DRINKS (10 items)
  // =========================================================
  {
    id: 'iced-caramel-cloud-latte',
    name: 'Iced Caramel Marble Latte',
    category: 'Drinks',
    price: 125,
    image: '/images/products/iced-caramel-cloud-latte.jpg',
    shortDesc: 'Double espresso swirled over cold milk, ice, and salted caramel.',
    longDesc:
      'Two shots of our dark roast house espresso poured over crystal ice and velvety cold milk, marbled with house-made salted caramel and topped with lightly whipped sweet cream.',
    ingredients: ['Double House Espresso', 'Cold Whole Milk', 'Salted Caramel Syrup', 'Crystal Ice', 'Sweet Cream Foam'],
  },
  {
    id: 'signature-flat-white',
    name: 'Velvet Double Flat White',
    category: 'Drinks',
    price: 95,
    image: '/images/products/signature-flat-white.jpg',
    shortDesc: 'Ristretto double shot crowned with glossy steamed microfoam.',
    longDesc:
      'Rich chocolate-and-hazelnut-toned double ristretto balanced with tightly textured silky steamed milk, served at the ideal drinking temperature.',
    ingredients: ['Double Ristretto Espresso', 'Steamed Microfoam Milk', '100% Arabica House Roast'],
  },
  {
    id: 'iced-spanish-latte',
    name: 'Iced Spanish Condensed Latte',
    category: 'Drinks',
    price: 130,
    image: '/images/products/iced-spanish-latte.jpg',
    shortDesc: 'Bold espresso layered with sweetened condensed milk over ice.',
    longDesc:
      'A café favorite combining bold double espresso with chilled fresh milk and rich caramelized condensed milk for a smooth, lingering sweetness.',
    ingredients: ['Double Shot Espresso', 'Sweetened Condensed Milk', 'Chilled Fresh Milk', 'Ice Cubes'],
  },
  {
    id: 'cold-brew-tonic',
    name: 'Single-Origin Cold Brew',
    category: 'Drinks',
    price: 110,
    image: '/images/products/cold-brew-tonic.jpg',
    shortDesc: '18-hour slow-steeped Ethiopian cold brew with cocoa notes.',
    longDesc:
      'Coarsely ground washed Ethiopian beans steeped in filtered cold water for 18 hours, delivering crisp dark cherry, bergamot, and bittersweet chocolate aromatics.',
    ingredients: ['Ethiopian Single-Origin Coffee', 'Triple-Filtered Water', 'Large Format Ice'],
  },
  {
    id: 'ceremonial-matcha-iced',
    name: 'Iced Ceremonial Matcha Latte',
    category: 'Drinks',
    price: 145,
    image: '/images/products/ceremonial-matcha-iced.jpg',
    shortDesc: 'First-harvest Uji matcha hand-whisked over creamy oat milk.',
    longDesc:
      'Vibrant stone-ground Uji ceremonial-grade matcha bamboo-whisked to a fine emerald crema and poured over chilled creamy oat milk and subtle agave.',
    ingredients: ['Uji Ceremonial Matcha', 'Barista Oat Milk', 'Organic Agave', 'Filtered Ice'],
  },
  {
    id: 'mocha-noir-hot',
    name: '70% Dark Mocha Noir',
    category: 'Drinks',
    price: 125,
    image: '/images/products/mocha-noir-hot.jpg',
    shortDesc: 'Melted Belgian dark chocolate whisked with hot espresso and milk.',
    longDesc:
      'Real 70% dark chocolate ganache melted directly into fresh hot espresso, finished with steamed milk and a fine dusting of raw cacao.',
    ingredients: ['70% Belgian Dark Chocolate', 'Double Espresso', 'Steamed Milk', 'Raw Cacao Dust'],
  },
  {
    id: 'espresso-cortado',
    name: 'Roasted Hazelnut Cortado',
    category: 'Drinks',
    price: 85,
    image: '/images/products/espresso-cortado.jpg',
    shortDesc: 'Equal parts bold espresso and warm textured milk with hazelnut.',
    longDesc:
      'Served in a heavy fluted glass, pairing two intense shots of espresso with equal parts warm milk and a whisper of roasted Piedmont hazelnut essence.',
    ingredients: ['Double Espresso', 'Warm Textured Milk', 'Roasted Hazelnut Essence'],
  },
  {
    id: 'iced-pistachio-creme',
    name: 'Iced Vanilla Bean Shakerato',
    category: 'Drinks',
    price: 135,
    image: '/images/products/iced-pistachio-creme.jpg',
    shortDesc: 'Espresso shaken vigorously with ice and Madagascar vanilla.',
    longDesc:
      'Hot double espresso shaken cocktail-style with ice and house vanilla bean syrup until frothy and velvet-cold, crowned with an airy cold cream float.',
    ingredients: ['Double Espresso', 'Madagascar Vanilla Syrup', 'Cold Cream Float', 'Shaken Ice'],
  },
  {
    id: 'spiced-chai-latte',
    name: 'Cardamom & Cinnamon Chai Latte',
    category: 'Drinks',
    price: 115,
    image: '/images/products/spiced-chai-latte.jpg',
    shortDesc: 'Slow-brewed Assam black tea infused with whole warm spices.',
    longDesc:
      'House-brewed Assam tea simmered with crushed green cardamom, Ceylon cinnamon, star anise, and fresh ginger, finished with velvety steamed milk.',
    ingredients: ['Assam Black Tea', 'Green Cardamom', 'Ceylon Cinnamon', 'Fresh Ginger', 'Steamed Milk', 'Brown Sugar'],
  },
  {
    id: 'velvet-espresso-tonic',
    name: 'Citrus Espresso Tonic',
    category: 'Drinks',
    price: 120,
    image: '/images/products/velvet-espresso-tonic.jpg',
    shortDesc: 'Bright espresso floated over botanical tonic water and orange.',
    longDesc:
      'A sparkling, crisp refresher featuring botanical quinine tonic water over ice, topped with bright espresso and a twist of dehydrated blood orange peel.',
    ingredients: ['Bright Roast Espresso', 'Botanical Tonic Water', 'Orange Peel Twist', 'Crystal Ice'],
  },
];
