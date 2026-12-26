const bcrypt = require('bcryptjs');
const crypto = require('node:crypto');
const { db } = require('./db');
const { calculateBill } = require('./utils/billing');

const IMG = {
  hero: '/images/hero-cafe.jpg',
  hotCoffee: '/images/cat-coffee-hot.jpg',
  coldCoffee: '/images/cat-coffee-cold.jpg',
  pizza: '/images/cat-pizza.jpg',
  burger: '/images/cat-burger.jpg',
  sandwich: '/images/cat-sandwich.jpg',
  wrap: '/images/cat-wrap.jpg',
  pasta: '/images/cat-pasta.jpg',
  sides: '/images/cat-fries-sides.jpg',
  shake: '/images/cat-shake.jpg',
  mocktail: '/images/cat-mocktail.jpg',
  dessert: '/images/cat-dessert.jpg',
  salad: '/images/cat-salad.jpg',
  maggi: '/images/cat-maggi.jpg',
  nachos: '/images/cat-nachos.jpg',
  combo: '/images/cat-combo.jpg',
};

const PIZZA_ADDONS = [
  { label: 'Extra Cheese', prices: { Regular: 40, Medium: 60, Large: 80 } },
  { label: 'Extra Topping', prices: { Regular: 30, Medium: 40, Large: 50 } },
];

const CATEGORIES = [
  { slug: 'combos', name: 'Combo Offers', group_type: 'combos', description: 'Value-packed feasts made for solo cravings & group hangouts.', image_url: IMG.combo, sort_order: 1 },
  { slug: 'hot-coffee', name: 'Hot Coffee', group_type: 'beverages', description: 'Freshly brewed aromatic hot & black coffee crafted to warm every sip.', image_url: IMG.hotCoffee, sort_order: 2 },
  { slug: 'cold-coffee', name: 'Cold Coffee', group_type: 'beverages', description: 'Velvety chilled café-style cold coffee blended to creamy perfection.', image_url: IMG.coldCoffee, sort_order: 3 },
  { slug: 'pizza', name: 'Pizza', group_type: 'food', description: 'Hand-stretched cheesy pizzas from Simple Veg to Chef’s Crown signatures.', image_url: IMG.pizza, sort_order: 4 },
  { slug: 'burgers', name: 'Burgers', group_type: 'food', description: 'Crispy loaded burgers layered with melting cheese and fresh greens.', image_url: IMG.burger, sort_order: 5 },
  { slug: 'sandwiches', name: 'Sandwiches', group_type: 'food', description: 'Golden-toasted café sandwiches stuffed with veggies, corn & paneer.', image_url: IMG.sandwich, sort_order: 6 },
  { slug: 'wraps', name: 'Wraps', group_type: 'food', description: 'Warm rolled tortillas filled with spiced paneer, aloo tikki & sauces.', image_url: IMG.wrap, sort_order: 7 },
  { slug: 'pasta', name: 'Pasta', group_type: 'food', description: 'Al dente penne tossed in creamy white, tangy red, or tandoori sauce.', image_url: IMG.pasta, sort_order: 8 },
  { slug: 'maggi', name: 'Maggi', group_type: 'snacks', description: 'Everyone’s comfort classic—plain, veggie-loaded, or extra cheesy.', image_url: IMG.maggi, sort_order: 9 },
  { slug: 'nachos', name: 'Nachos', group_type: 'snacks', description: 'Crunchy tortilla chips served with dip or loaded with molten cheese.', image_url: IMG.nachos, sort_order: 10 },
  { slug: 'salads', name: 'Salads', group_type: 'food', description: 'Crisp garden bowls with paneer, sweetcorn, peas & fresh fruits.', image_url: IMG.salad, sort_order: 11 },
  { slug: 'sides', name: 'Side Orders', group_type: 'snacks', description: 'Fries, garlic bread, calzones, tacos & bite-sized café favorites.', image_url: IMG.sides, sort_order: 12 },
  { slug: 'desserts', name: 'Desserts', group_type: 'desserts', description: 'Warm molten chocolate indulgence to finish your café visit right.', image_url: IMG.dessert, sort_order: 13 },
  { slug: 'shakes', name: 'Shakes', group_type: 'beverages', description: 'Thick creamy milkshakes blended with classic café flavors.', image_url: IMG.shake, sort_order: 14 },
  { slug: 'mocktails', name: 'Mocktails', group_type: 'beverages', description: 'Chilled sparkling coolers to beat the heat with zesty freshness.', image_url: IMG.mocktail, sort_order: 15 },
];

const pizzaVariants = (r, m, l) => [
  { label: 'Regular', price: r },
  { label: 'Medium', price: m },
  { label: 'Large', price: l },
];

const MENU_ITEMS = [
  // COMBOS (from menu front photo)
  { category_slug: 'combos', subcategory: 'Value Combos', name: 'Solo Saver Combo', description: 'Crispy Burger + Golden Fries + Chilled Coke', price: 91, image_url: IMG.combo, is_bestseller: 1 },
  { category_slug: 'combos', subcategory: 'Value Combos', name: 'Duo Feast Combo', description: 'Pizza + Aloo Tikki Burger + Fries + 2 Chilled Cokes', price: 299, image_url: IMG.combo, is_bestseller: 1 },
  { category_slug: 'combos', subcategory: 'Group Combos', name: 'Friends Squad Combo', description: 'Medium Pizza + 2 Sandwiches + 4 Chilled Cokes', price: 491, image_url: IMG.combo, is_bestseller: 1 },
  { category_slug: 'combos', subcategory: 'Party Combos', name: 'Party Pack Combo', description: 'Large Pizza + 2 Aloo Tikki Burgers + 2 Wraps + 6 Chilled Cokes', price: 779, image_url: IMG.combo, is_bestseller: 0 },

  // COFFEE (from menu back photo)
  { category_slug: 'hot-coffee', subcategory: 'Fresh Brew', name: 'Hot Coffee', description: 'Signature frothy hot café coffee brewed with aromatic roasted beans.', price: 50, image_url: IMG.hotCoffee, is_bestseller: 1 },
  { category_slug: 'hot-coffee', subcategory: 'Fresh Brew', name: 'Black Coffee', description: 'Bold, clean freshly brewed espresso-style black coffee.', price: 30, image_url: IMG.hotCoffee, is_bestseller: 0 },
  { category_slug: 'cold-coffee', subcategory: 'Iced Brew', name: 'Cold Coffee', description: 'Rich chilled coffee blended with milk, ice, and velvety froth.', price: 90, image_url: IMG.coldCoffee, is_bestseller: 1 },

  // PIZZA — Simple Veg (R: 109 / M: 199 / L: 299)
  { category_slug: 'pizza', subcategory: 'Simple Veg.', name: 'Solo Melt', description: 'Only Cheese — pure golden mozzarella bliss on hand-tossed crust.', price: 109, variants: pizzaVariants(109, 199, 299), addons: PIZZA_ADDONS, image_url: IMG.pizza, is_bestseller: 1 },
  { category_slug: 'pizza', subcategory: 'Simple Veg.', name: 'Corny Bite', description: 'Cheese & Sweetcorn — sweet juicy corn over creamy melted cheese.', price: 109, variants: pizzaVariants(109, 199, 299), addons: PIZZA_ADDONS, image_url: IMG.pizza },
  { category_slug: 'pizza', subcategory: 'Simple Veg.', name: 'Cheese Tomato', description: 'Tomato & Cheese — juicy ripe tomatoes topped with rich mozzarella.', price: 109, variants: pizzaVariants(109, 199, 299), addons: PIZZA_ADDONS, image_url: IMG.pizza },
  { category_slug: 'pizza', subcategory: 'Simple Veg.', name: 'Mushroom Magic', description: 'Cheese & Mushroom — savory sliced mushrooms baked in gooey cheese.', price: 109, variants: pizzaVariants(109, 199, 299), addons: PIZZA_ADDONS, image_url: IMG.pizza },

  // PIZZA — Veg. Treat (R: 149 / M: 269 / L: 419)
  { category_slug: 'pizza', subcategory: 'Veg. Treat', name: 'Veggie Garden', description: 'Onion, Capsicum, Tomato, Mushroom loaded fresh on cheesy crust.', price: 149, variants: pizzaVariants(149, 269, 419), addons: PIZZA_ADDONS, image_url: IMG.pizza, is_bestseller: 1 },
  { category_slug: 'pizza', subcategory: 'Veg. Treat', name: 'Corny Bite (Veg. Treat)', description: 'Onion, Sweetcorn, Mushroom tossed with herbed mozzarella.', price: 149, variants: pizzaVariants(149, 269, 419), addons: PIZZA_ADDONS, image_url: IMG.pizza },
  { category_slug: 'pizza', subcategory: 'Veg. Treat', name: 'Cheese Tomato (Veg. Treat)', description: 'Onion, Capsicum, Tomato over tangy pizza sauce and cheese.', price: 149, variants: pizzaVariants(149, 269, 419), addons: PIZZA_ADDONS, image_url: IMG.pizza },
  { category_slug: 'pizza', subcategory: 'Veg. Treat', name: 'Mushroom Magic (Veg. Treat)', description: 'Onion, Capsicum, Tomato, Jalapeno for a fresh zesty crunch.', price: 149, variants: pizzaVariants(149, 269, 419), addons: PIZZA_ADDONS, image_url: IMG.pizza },

  // PIZZA — Spicy & Zesty (R: 179 / M: 310 / L: 470)
  { category_slug: 'pizza', subcategory: 'Spicy & Zesty', name: 'Paneer Palette', description: 'Capsicum, Paneer, Red Paprika baked to smoky perfection.', price: 179, variants: pizzaVariants(179, 310, 470), addons: PIZZA_ADDONS, image_url: IMG.pizza, is_bestseller: 1 },
  { category_slug: 'pizza', subcategory: 'Spicy & Zesty', name: 'Achari Twist', description: 'Onion, Capsicum, Paneer, Achari Sauce — tangy desi spice burst.', price: 179, variants: pizzaVariants(179, 310, 470), addons: PIZZA_ADDONS, image_url: IMG.pizza },
  { category_slug: 'pizza', subcategory: 'Spicy & Zesty', name: 'Zesty Trio', description: 'Capsicum, Mushroom, Jalapeno, Sweet Corn with herb seasoning.', price: 179, variants: pizzaVariants(179, 310, 470), addons: PIZZA_ADDONS, image_url: IMG.pizza },
  { category_slug: 'pizza', subcategory: 'Spicy & Zesty', name: 'The OG Classic', description: 'Sweet Corn, Red Paprika, Jalapeno — vibrant spicy crowd favorite.', price: 179, variants: pizzaVariants(179, 310, 470), addons: PIZZA_ADDONS, image_url: IMG.pizza },
  { category_slug: 'pizza', subcategory: 'Spicy & Zesty', name: 'Paneer Fire Cracker', description: 'Onion, Red Paprika, Paneer with fiery paprika glaze.', price: 179, variants: pizzaVariants(179, 310, 470), addons: PIZZA_ADDONS, image_url: IMG.pizza },
  { category_slug: 'pizza', subcategory: 'Spicy & Zesty', name: 'Burn To Hell Pizza', description: 'Capsicum, Red Paprika, Green Chilli, Jalapeno — true spice lovers pick!', price: 179, variants: pizzaVariants(179, 310, 470), addons: PIZZA_ADDONS, image_url: IMG.pizza },

  // PIZZA — Royal Reserve (R: 200 / M: 350 / L: 499)
  { category_slug: 'pizza', subcategory: 'Royal Reserve', name: 'Slice of Punjab', description: 'Onion, Capsicum, Tomato, Jalapeno, Paneer, Sweet Corn.', price: 200, variants: pizzaVariants(200, 350, 499), addons: PIZZA_ADDONS, image_url: IMG.pizza, is_bestseller: 1 },
  { category_slug: 'pizza', subcategory: 'Royal Reserve', name: 'Paneer-e Tandoori', description: 'Onion, Capsicum, Sweet Corn, Mushroom, Paneer with Tandoori Flavour.', price: 200, variants: pizzaVariants(200, 350, 499), addons: PIZZA_ADDONS, image_url: IMG.pizza, is_bestseller: 1 },
  { category_slug: 'pizza', subcategory: 'Royal Reserve', name: 'Veggie Beast', description: 'Capsicum, Red Paprika, Jalapeno, Paneer, Black Olive.', price: 200, variants: pizzaVariants(200, 350, 499), addons: PIZZA_ADDONS, image_url: IMG.pizza },

  // PIZZA — Chef's Crown (R: 220 / M: 423 / L: 550)
  { category_slug: 'pizza', subcategory: "Chef's Crown", name: 'Supreme Squad', description: 'Onion, Capsicum, Tomato, Paneer, Red Paprika & Extra Cheese.', price: 220, variants: pizzaVariants(220, 423, 550), addons: PIZZA_ADDONS, image_url: IMG.pizza, is_bestseller: 1 },
  { category_slug: 'pizza', subcategory: "Chef's Crown", name: 'Laden Hub', description: 'Paneer, Tomato, Corn, Mushroom, Capsicum, Jalapeno & Extra Cheese.', price: 220, variants: pizzaVariants(220, 423, 550), addons: PIZZA_ADDONS, image_url: IMG.pizza },
  { category_slug: 'pizza', subcategory: "Chef's Crown", name: 'Paneer Makhani Zaika', description: 'Onion, Jalapeno, Paneer, Mushroom, Makhani Sauce & Extra Cheese.', price: 220, variants: pizzaVariants(220, 423, 550), addons: PIZZA_ADDONS, image_url: IMG.pizza, is_bestseller: 1 },

  // PIZZA — Pizza Mania
  { category_slug: 'pizza', subcategory: 'Pizza Mania', name: 'Single Topping', description: 'Onion, Capsicum, Tomato, or Sweet Corn on personal crust.', price: 69, addons: PIZZA_ADDONS, image_url: IMG.pizza },
  { category_slug: 'pizza', subcategory: 'Pizza Mania', name: 'Double Topping', description: 'Onion, Capsicum, Tomato, Sweet Corn, Paneer & Jalapeno.', price: 79, addons: PIZZA_ADDONS, image_url: IMG.pizza },

  // BURGER
  { category_slug: 'burgers', subcategory: 'Classic Burgers', name: 'Aloo Tikki', description: 'Crispy golden spiced potato patty with fresh veggies & creamy mayo.', price: 40, image_url: IMG.burger, is_bestseller: 1 },
  { category_slug: 'burgers', subcategory: 'Classic Burgers', name: 'Veg. Burger', description: 'Crunchy garden vegetable patty layered with crisp lettuce and sauce.', price: 50, image_url: IMG.burger },
  { category_slug: 'burgers', subcategory: 'Classic Burgers', name: 'Cheese Burger', description: 'Crispy patty crowned with melted cheddar cheese and tangy house dressing.', price: 60, image_url: IMG.burger },
  { category_slug: 'burgers', subcategory: 'Classic Burgers', name: 'Spicy Burger', description: 'Fiery chipotle-slathered crispy patty for lovers of bold heat.', price: 69, image_url: IMG.burger },
  { category_slug: 'burgers', subcategory: 'Signature Burgers', name: 'Paneer Burger', description: 'Herb-crusted cottage cheese fillet with fresh veggies and creamy dip.', price: 89, image_url: IMG.burger, is_bestseller: 1 },
  { category_slug: 'burgers', subcategory: 'Signature Burgers', name: 'Supreme Burger', description: 'Loaded double-layer café burger with cheese, crisp greens & sauces.', price: 100, image_url: IMG.burger },
  { category_slug: 'burgers', subcategory: 'Signature Burgers', name: 'Royal Burger', description: 'Our grand signature stacked burger with premium paneer, cheese & herbs.', price: 120, image_url: IMG.burger, is_bestseller: 1 },

  // SANDWICH
  { category_slug: 'sandwiches', subcategory: 'Grilled Sandwiches', name: 'Veg. Sandwich', description: 'Toasted café bread stuffed with crisp cucumber, tomato, onion & chutney.', price: 79, image_url: IMG.sandwich },
  { category_slug: 'sandwiches', subcategory: 'Grilled Sandwiches', name: 'Potato Sandwich', description: 'Spiced masala potato filling grilled golden with butter and herbs.', price: 89, image_url: IMG.sandwich },
  { category_slug: 'sandwiches', subcategory: 'Grilled Sandwiches', name: 'Cheese Corn Sandwich', description: 'Sweet juicy corn folded in rich molten cheese and oregano.', price: 100, image_url: IMG.sandwich, is_bestseller: 1 },
  { category_slug: 'sandwiches', subcategory: 'Grilled Sandwiches', name: 'Paneer Sandwich', description: 'Soft grilled paneer cubes marinated in café spices and creamy sauce.', price: 120, image_url: IMG.sandwich, is_bestseller: 1 },
  { category_slug: 'sandwiches', subcategory: 'Grilled Sandwiches', name: 'Mix with Veggies Sandwich', description: 'Hearty medley of roasted garden veggies, sauces & melted cheese.', price: 130, image_url: IMG.sandwich },
  { category_slug: 'sandwiches', subcategory: 'Club Specials', name: 'Jumbo Sandwich', description: 'Triple-decker toasted club sandwich packed for big appetites.', price: 150, image_url: IMG.sandwich },

  // WRAPS
  { category_slug: 'wraps', subcategory: 'Toasted Tortilla Wraps', name: 'Aloo Tikki Wrap', description: 'Crispy aloo tikki rolled with shredded slaw, onions & mint mayo.', price: 99, image_url: IMG.wrap },
  { category_slug: 'wraps', subcategory: 'Toasted Tortilla Wraps', name: 'Mexican Wrap', description: 'Zesty Mexican salsa, veggies, jalapenos & creamy chipotle wrap.', price: 99, image_url: IMG.wrap },
  { category_slug: 'wraps', subcategory: 'Toasted Tortilla Wraps', name: 'Paneer Wrap', description: 'Smoky spiced paneer strips with crunchy peppers in warm tortilla.', price: 110, image_url: IMG.wrap, is_bestseller: 1 },
  { category_slug: 'wraps', subcategory: 'Toasted Tortilla Wraps', name: 'Cheese Corn Wrap', description: 'Creamy sweetcorn & molten mozzarella rolled and toasted golden.', price: 110, image_url: IMG.wrap },

  // SALAD
  { category_slug: 'salads', subcategory: 'Fresh Bowls', name: 'Veg. Salad', description: 'Crisp seasonal greens, tomatoes, cucumbers & light herb dressing.', price: 110, image_url: IMG.salad },
  { category_slug: 'salads', subcategory: 'Fresh Bowls', name: 'Paneer Salad', description: 'Tossed spiced paneer cubes over crunchy garden greens.', price: 130, image_url: IMG.salad, is_bestseller: 0 },
  { category_slug: 'salads', subcategory: 'Fresh Bowls', name: 'Corn Peasy Crunch Salad', description: 'Sweet corn, green peas, peppers & crunchy house vinaigrette.', price: 150, image_url: IMG.salad },
  { category_slug: 'salads', subcategory: 'Fresh Bowls', name: 'Mix Fruit Salad', description: 'Chilled bowl of fresh seasonal fruits tossed with honey & mint.', price: 160, image_url: IMG.salad },

  // PASTA
  { category_slug: 'pasta', subcategory: 'Artisan Penne', name: 'White Sauce', description: 'Silky parmesan garlic alfredo penne finished with oregano & herbs.', price: 99, image_url: IMG.pasta, is_bestseller: 1 },
  { category_slug: 'pasta', subcategory: 'Artisan Penne', name: 'Red Sauce', description: 'Tangy roasted tomato arrabbiata penne with basil & chilli flakes.', price: 99, image_url: IMG.pasta },
  { category_slug: 'pasta', subcategory: 'Artisan Penne', name: 'Mix Pasta', description: 'Best of both worlds—pink rose sauce penne bursting with veggies.', price: 119, image_url: IMG.pasta, is_bestseller: 1 },
  { category_slug: 'pasta', subcategory: 'Fusion Penne', name: 'Tandoori Pasta', description: 'Rich smoky tandoori cream sauce penne topped with melted cheese.', price: 129, image_url: IMG.pasta },
  { category_slug: 'pasta', subcategory: 'Fusion Penne', name: 'Paneer Pasta', description: 'Creamy herb pasta loaded with golden grilled paneer chunks.', price: 139, image_url: IMG.pasta },

  // MAGGI
  { category_slug: 'maggi', subcategory: 'Hot Bowls', name: 'Plain Maggi', description: 'Classic comforting steaming masala noodles cooked just right.', price: 40, image_url: IMG.maggi },
  { category_slug: 'maggi', subcategory: 'Hot Bowls', name: 'Veg. Maggi', description: 'Sautéed capsicum, onion, tomato & corn tossed with masala noodles.', price: 60, image_url: IMG.maggi, is_bestseller: 1 },
  { category_slug: 'maggi', subcategory: 'Hot Bowls', name: 'Cheese Maggi', description: 'Indulgent masala noodles blanketed in rich melted mozzarella & cheddar.', price: 70, image_url: IMG.maggi, is_bestseller: 1 },

  // NACHOS
  { category_slug: 'nachos', subcategory: 'Crunchy Platters', name: 'Simple Nachos With Dip', description: 'Crispy golden salted tortilla chips paired with creamy cheese dip.', price: 80, image_url: IMG.nachos },
  { category_slug: 'nachos', subcategory: 'Crunchy Platters', name: 'Loaded Nachos', description: 'Layered with molten cheese, jalapenos, fresh salsa & sour cream.', price: 120, image_url: IMG.nachos, is_bestseller: 1 },

  // SIDE ORDERS
  { category_slug: 'sides', subcategory: 'Fries & Bites', name: 'French Fries', description: 'Golden crispy salted potato fries served with classic ketchup.', price: 72, image_url: IMG.sides },
  { category_slug: 'sides', subcategory: 'Fries & Bites', name: 'Masala Fries', description: 'Crunchy fries tossed in aromatic chatpata Indian café masala.', price: 82, image_url: IMG.sides },
  { category_slug: 'sides', subcategory: 'Fries & Bites', name: 'Peri Peri Fries', description: 'Zesty fiery peri-peri seasoned golden fries with creamy dip.', price: 119, image_url: IMG.sides, is_bestseller: 1 },
  { category_slug: 'sides', subcategory: 'Fries & Bites', name: 'Cheese Fries', description: 'Crispy fries smothered generously in warm molten cheese sauce.', price: 126, image_url: IMG.sides, is_bestseller: 1 },
  { category_slug: 'sides', subcategory: 'Bakery & Pockets', name: 'Veggie Finger', description: 'Crunchy golden herb-seasoned vegetable sticks with dip.', price: 110, image_url: IMG.sides },
  { category_slug: 'sides', subcategory: 'Bakery & Pockets', name: 'Stuffed Garlic Bread', description: 'Freshly baked buttery garlic loaf stuffed with corn, cheese & jalapeno.', price: 110, image_url: IMG.sides, is_bestseller: 1 },
  { category_slug: 'sides', subcategory: 'Bakery & Pockets', name: 'Cheese Calzone', description: 'Folded oven-baked pocket oozing seasoned veggies and cheese.', price: 130, image_url: IMG.sides },
  { category_slug: 'sides', subcategory: 'Bakery & Pockets', name: 'Paneer Pocket', description: 'Golden crisp puff pocket packed with spiced paneer & herbs.', price: 110, image_url: IMG.sides },
  { category_slug: 'sides', subcategory: 'Bakery & Pockets', name: 'Potato Balls', description: 'Crispy bite-sized cheesy potato pops fried golden brown.', price: 100, image_url: IMG.sides },
  { category_slug: 'sides', subcategory: 'Bakery & Pockets', name: 'Taco', description: 'Crisp folded taco shell stuffed with spiced veggies & creamy sauce.', price: 99, image_url: IMG.sides },

  // DESSERTS
  { category_slug: 'desserts', subcategory: 'Warm Chocolate', name: 'Choco Lava', description: 'Warm baked dark chocolate cake with an irresistible molten fudge core.', price: 60, image_url: IMG.dessert, is_bestseller: 1 },

  // SHAKES
  { category_slug: 'shakes', subcategory: 'Thick Shakes', name: 'Strawberry', description: 'Velvety pink strawberry milkshake topped with creamy foam.', price: 99, image_url: IMG.shake },
  { category_slug: 'shakes', subcategory: 'Thick Shakes', name: 'Butterscotch', description: 'Caramelized butterscotch crunch blended in chilled thick milk.', price: 99, image_url: IMG.shake },
  { category_slug: 'shakes', subcategory: 'Thick Shakes', name: 'Vanilla', description: 'Classic smooth Madagascar-style vanilla bean thick shake.', price: 99, image_url: IMG.shake },
  { category_slug: 'shakes', subcategory: 'Thick Shakes', name: 'Black Currant', description: 'Sweet-tart purple black currant delight chilled to perfection.', price: 99, image_url: IMG.shake },
  { category_slug: 'shakes', subcategory: 'Thick Shakes', name: 'Chocolate', description: 'Rich dark cocoa indulgence blended thick and creamy.', price: 99, image_url: IMG.shake, is_bestseller: 1 },
  { category_slug: 'shakes', subcategory: 'Thick Shakes', name: 'Blueberry', description: 'Smooth berry-burst shake crafted with luscious blueberry swirl.', price: 99, image_url: IMG.shake },
  { category_slug: 'shakes', subcategory: 'Thick Shakes', name: 'Oreo', description: 'Crushed Oreo cookies folded into thick chocolate vanilla cream.', price: 99, image_url: IMG.shake, is_bestseller: 1 },

  // MOCKTAILS
  { category_slug: 'mocktails', subcategory: 'Coolers', name: 'Mint', description: 'Fresh muddled mint leaves, zesty lime, sparkling fizz over ice.', price: 99, image_url: IMG.mocktail, is_bestseller: 1 },
  { category_slug: 'mocktails', subcategory: 'Coolers', name: 'Watermelon', description: 'Juicy chilled watermelon cooler with crisp mint sparkle.', price: 99, image_url: IMG.mocktail },
  { category_slug: 'mocktails', subcategory: 'Coolers', name: 'Green Apple', description: 'Crisp tangy green apple spritzer served ice-cold.', price: 99, image_url: IMG.mocktail },
  { category_slug: 'mocktails', subcategory: 'Coolers', name: 'Blue Lagoon', description: 'Electric citrus blue curaçao cooler topped with fizzy lime sparkle.', price: 99, image_url: IMG.mocktail, is_bestseller: 1 },
];

const DEFAULT_SETTINGS = {
  cafe_name: 'Dine-O-Hub',
  tagline: 'Food That Gets You',
  address: 'Opp. Yadavindra College, Rama Road, Talwandi Sabo (BTI.)',
  phone_primary: '77175-52505',
  phone_secondary: '62399-52505',
  instagram: 'dine.o.hub',
  timings: '11:00 AM – 10:00 PM',
  upi_id: process.env.UPI_ID || 'dineohub@upi',
  upi_name: 'Dine-O-Hub Cafe',
  tax_rate: process.env.TAX_RATE || '5',
  default_discount_pct: '0',
  free_delivery: 'true',
  prep_time_note: 'Please allow us 20 minutes to serve you as food is freshly prepared upon order.',
  email: 'hello@dineohub.cafe',
};

const SEED_REVIEWS = [
  { customer_name: 'Harpreet Singh', rating: 5, comment: 'Best Cold Coffee and Paneer Makhani Zaika pizza in Talwandi Sabo! Warm cozy vibe and super fast table QR ordering.', favorite_item: 'Paneer Makhani Zaika' },
  { customer_name: 'Simran Kaur', rating: 5, comment: 'The Duo Feast Combo at ₹299 is unbelievable value. Fresh crust, molten Choco Lava, and lovely golden ambiance!', favorite_item: 'Duo Feast Combo' },
  { customer_name: 'Gurpreet Brar', rating: 5, comment: 'Loved scanning the table QR and tracking our order straight from the kitchen. Oreo Shake and Peri Peri Fries hit different.', favorite_item: 'Oreo Shake' },
  { customer_name: 'Navneet Gill', rating: 4, comment: 'Great hangout spot right opposite Yadavindra College. Mix Sauce Pasta and Stuffed Garlic Bread are always freshly made.', favorite_item: 'Mix Pasta' },
  { customer_name: 'Arjun Mehta', rating: 5, comment: 'Super clean café, UPI bill right on my phone, and the Hot Coffee is bold and creamy. 10/10 recommend!', favorite_item: 'Hot Coffee' },
];

function seedDatabase({ forceReset = false } = {}) {
  const existingUsers = db.prepare('SELECT COUNT(*) as c FROM users').get().c;
  const existingCats = db.prepare('SELECT COUNT(*) as c FROM categories').get().c;

  if (forceReset) {
    db.exec('DELETE FROM order_items; DELETE FROM orders; DELETE FROM reviews; DELETE FROM cafe_tables; DELETE FROM menu_items; DELETE FROM categories; DELETE FROM settings; DELETE FROM users;');
  }

  // 1. Users (owner, kitchen, staff)
  if (forceReset || existingUsers === 0) {
    const insertUser = db.prepare(`
      INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)
    `);
    insertUser.run('Café Owner', 'owner@dineohub.com', bcrypt.hashSync('owner123', 10), 'owner');
    insertUser.run('Head Chef (Kitchen)', 'kitchen@dineohub.com', bcrypt.hashSync('kitchen123', 10), 'kitchen');
    insertUser.run('Floor Manager', 'staff@dineohub.com', bcrypt.hashSync('staff123', 10), 'staff');
  }

  // 2. Settings
  const insertSetting = db.prepare(`
    INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)
  `);
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
    insertSetting.run(k, v);
  }

  // 3. Categories
  if (forceReset || existingCats === 0) {
    const insertCat = db.prepare(`
      INSERT INTO categories (slug, name, group_type, description, image_url, sort_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const c of CATEGORIES) {
      insertCat.run(c.slug, c.name, c.group_type, c.description, c.image_url, c.sort_order);
    }
  }

  // 4. Menu Items
  const existingItems = db.prepare('SELECT COUNT(*) as c FROM menu_items').get().c;
  if (forceReset || existingItems === 0) {
    const insertItem = db.prepare(`
      INSERT INTO menu_items (category_slug, subcategory, name, description, price, variants_json, addons_json, image_url, is_veg, is_bestseller, is_available, rating, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    MENU_ITEMS.forEach((item, idx) => {
      insertItem.run(
        item.category_slug,
        item.subcategory || '',
        item.name,
        item.description || '',
        item.price,
        JSON.stringify(item.variants || []),
        JSON.stringify(item.addons || []),
        item.image_url || IMG.pizza,
        item.is_veg === 0 ? 0 : 1,
        item.is_bestseller ? 1 : 0,
        1,
        Number((4.5 + (idx % 5) * 0.1).toFixed(1)),
        idx + 1
      );
    });
  }

  // 5. Café Tables (12 tables across Indoor, Window, Outdoor, Lounge)
  const existingTables = db.prepare('SELECT COUNT(*) as c FROM cafe_tables').get().c;
  if (forceReset || existingTables === 0) {
    const zones = ['Indoor', 'Indoor', 'Indoor', 'Indoor', 'Window', 'Window', 'Window', 'Outdoor', 'Outdoor', 'Lounge', 'Lounge', 'Lounge'];
    const caps = [2, 4, 4, 6, 2, 4, 4, 4, 6, 2, 4, 8];
    const insertTable = db.prepare(`
      INSERT INTO cafe_tables (table_number, label, capacity, zone, status, qr_token)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (let i = 1; i <= 12; i++) {
      const token = crypto.createHash('sha256').update(`dineohub-table-${i}`).digest('hex').slice(0, 12);
      insertTable.run(
        i,
        `Table ${String(i).padStart(2, '0')}`,
        caps[i - 1],
        zones[i - 1],
        i === 2 || i === 5 ? 'occupied' : 'available',
        token
      );
    }
  }

  // 6. Reviews
  const existingReviews = db.prepare('SELECT COUNT(*) as c FROM reviews').get().c;
  if (forceReset || existingReviews === 0) {
    const insertReview = db.prepare(`
      INSERT INTO reviews (customer_name, rating, comment, favorite_item) VALUES (?, ?, ?, ?)
    `);
    for (const r of SEED_REVIEWS) {
      insertReview.run(r.customer_name, r.rating, r.comment, r.favorite_item);
    }
  }

  // 7. Realistic Historical + Active Orders (past 28 days for rich analytics charts!)
  const existingOrders = db.prepare('SELECT COUNT(*) as c FROM orders').get().c;
  if (forceReset || existingOrders === 0) {
    const allItems = db.prepare('SELECT * FROM menu_items').all();
    const byName = new Map(allItems.map((it) => [it.name, it]));

    const sampleOrderConfigs = [
      { daysAgo: 0, minsAgo: 4, table: 2, type: 'dine_in', name: 'Riya Sharma', phone: '9876543210', status: 'new', pay: 'pending', method: 'upi', note: 'Extra crispy fries, less ice in cold coffee', items: [{ name: 'Cold Coffee', qty: 2 }, { name: 'Paneer-e Tandoori', qty: 1, variant: 'Medium', price: 350 }, { name: 'Peri Peri Fries', qty: 1 }] },
      { daysAgo: 0, minsAgo: 12, table: 5, type: 'dine_in', name: 'Amanpreet Kaur', phone: '9812345678', status: 'preparing', pay: 'paid', method: 'upi', note: 'No jalapenos on pizza please', items: [{ name: 'Duo Feast Combo', qty: 1 }, { name: 'Oreo', qty: 2 }, { name: 'Choco Lava', qty: 2 }] },
      { daysAgo: 0, minsAgo: 26, table: null, type: 'delivery', name: 'Karanvir Singh', phone: '9988776655', status: 'ready', pay: 'paid', method: 'upi', note: 'Ring bell at gate 2', items: [{ name: 'Supreme Squad', qty: 1, variant: 'Large', price: 550 }, { name: 'Stuffed Garlic Bread', qty: 1 }, { name: 'Blue Lagoon', qty: 2 }] },
      { daysAgo: 0, minsAgo: 65, table: 3, type: 'dine_in', name: 'Prabhjot Gill', phone: '9877665544', status: 'served', pay: 'paid', method: 'upi', note: '', items: [{ name: 'Hot Coffee', qty: 2 }, { name: 'Cheese Corn Sandwich', qty: 1 }, { name: 'Cheese Maggi', qty: 1 }] },
      { daysAgo: 0, minsAgo: 110, table: 7, type: 'dine_in', name: 'Neha Verma', phone: '9811223344', status: 'served', pay: 'paid', method: 'cash', note: '', items: [{ name: 'White Sauce', qty: 1 }, { name: 'Mint', qty: 2 }, { name: 'Loaded Nachos', qty: 1 }] },
    ];

    const poolNames = [
      'Hot Coffee', 'Cold Coffee', 'Solo Melt', 'Paneer Makhani Zaika', 'Slice of Punjab',
      'Paneer Palette', 'Veggie Garden', 'Aloo Tikki', 'Paneer Burger', 'Royal Burger',
      'Cheese Corn Sandwich', 'Paneer Wrap', 'White Sauce', 'Mix Pasta', 'Cheese Maggi',
      'Loaded Nachos', 'Peri Peri Fries', 'Cheese Fries', 'Stuffed Garlic Bread', 'Choco Lava',
      'Chocolate', 'Oreo', 'Mint', 'Blue Lagoon', 'Solo Saver Combo', 'Duo Feast Combo',
      'Friends Squad Combo', 'Veg. Maggi', 'Paneer Salad', 'Black Coffee',
    ];
    const guestNames = ['Harman', 'Jaspreet', 'Mehak', 'Rohan', 'Tanvi', 'Manpreet', 'Ishaan', 'Sukhman', 'Diya', 'Kabir', 'Ananya', 'Gaurav'];

    // Generate 42 historical orders across the last 28 days
    for (let d = 1; d <= 28; d++) {
      const count = d <= 7 ? (d % 2 === 0 ? 3 : 2) : (d % 3 === 0 ? 2 : 1);
      for (let k = 0; k < count; k++) {
        const picked = [];
        const itemCount = 2 + ((d + k) % 3);
        for (let j = 0; j < itemCount; j++) {
          const nm = poolNames[(d * 5 + k * 7 + j * 3) % poolNames.length];
          if (byName.has(nm)) {
            picked.push({ name: nm, qty: 1 + ((d + j) % 2) });
          }
        }
        sampleOrderConfigs.push({
          daysAgo: d,
          minsAgo: 60 + k * 140,
          table: (d + k) % 4 === 0 ? null : ((d + k) % 10) + 1,
          type: (d + k) % 4 === 0 ? 'takeaway' : 'dine_in',
          name: guestNames[(d + k) % guestNames.length],
          phone: '',
          status: 'served',
          pay: 'paid',
          method: (d + k) % 3 === 0 ? 'cash' : (d + k) % 5 === 0 ? 'card' : 'upi',
          note: '',
          items: picked,
        });
      }
    }

    const insertOrder = db.prepare(`
      INSERT INTO orders (
        order_number, table_number, order_type, customer_name, customer_phone,
        delivery_address, special_instructions, subtotal, discount_pct, discount_amount,
        tax_rate, tax_amount, grand_total, status, payment_status, payment_method, payment_ref,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insertOrderItem = db.prepare(`
      INSERT INTO order_items (order_id, menu_item_id, name, variant_label, addons_json, unit_price, quantity, line_total, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    sampleOrderConfigs.forEach((cfg, idx) => {
      const ts = new Date(Date.now() - (cfg.daysAgo * 86400000 + cfg.minsAgo * 60000));
      const pad = (n) => String(n).padStart(2, '0');
      const isoLocal = `${ts.getFullYear()}-${pad(ts.getMonth() + 1)}-${pad(ts.getDate())} ${pad(ts.getHours())}:${pad(ts.getMinutes())}:${pad(ts.getSeconds())}`;
      const orderNumber = `DOH-${String(ts.getFullYear()).slice(-2)}${pad(ts.getMonth() + 1)}${pad(ts.getDate())}-${String(1000 + idx)}`;

      const lineItems = cfg.items.map((it) => {
        const mi = byName.get(it.name);
        if (!mi) return null;
        const unit = it.price || Number(mi.price);
        return {
          menu_item_id: mi.id,
          name: mi.name,
          variant_label: it.variant || '',
          addons_json: '[]',
          unit_price: unit,
          quantity: it.qty,
          line_total: unit * it.qty,
          notes: '',
        };
      }).filter(Boolean);

      if (lineItems.length === 0) return;

      const bill = calculateBill({ items: lineItems, discountPct: idx % 7 === 0 ? 5 : 0, taxRate: 5 });
      const res = insertOrder.run(
        orderNumber,
        cfg.table,
        cfg.type,
        cfg.name,
        cfg.phone,
        cfg.type === 'delivery' ? 'Near Yadavindra College Gate, Rama Road' : '',
        cfg.note,
        bill.subtotal,
        bill.discount_pct,
        bill.discount_amount,
        bill.tax_rate,
        bill.tax_amount,
        bill.grand_total,
        cfg.status,
        cfg.pay,
        cfg.method,
        cfg.pay === 'paid' && cfg.method === 'upi' ? `UPI${100000 + idx * 731}` : '',
        isoLocal,
        isoLocal
      );

      for (const li of lineItems) {
        insertOrderItem.run(res.lastInsertRowid, li.menu_item_id, li.name, li.variant_label, li.addons_json, li.unit_price, li.quantity, li.line_total, li.notes);
      }
    });
  }

  console.log('[Seed] Dine-O-Hub database ready:', {
    users: db.prepare('SELECT COUNT(*) as c FROM users').get().c,
    categories: db.prepare('SELECT COUNT(*) as c FROM categories').get().c,
    menu_items: db.prepare('SELECT COUNT(*) as c FROM menu_items').get().c,
    tables: db.prepare('SELECT COUNT(*) as c FROM cafe_tables').get().c,
    orders: db.prepare('SELECT COUNT(*) as c FROM orders').get().c,
    reviews: db.prepare('SELECT COUNT(*) as c FROM reviews').get().c,
  });
}

if (require.main === module) {
  const forceReset = process.argv.includes('--reset');
  seedDatabase({ forceReset });
}

module.exports = { seedDatabase, DEFAULT_SETTINGS };
