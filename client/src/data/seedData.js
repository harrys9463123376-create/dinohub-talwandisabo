// Auto-exported from Dine-O-Hub SQLite seed for Vercel standalone mode (clean order history)
export const SEED_SETTINGS = {
  "cafe_name": "Dine-O-Hub",
  "tagline": "Food That Gets You",
  "address": "Opp. Yadavindra College, Rama Road, Talwandi Sabo (BTI.)",
  "phone_primary": "77175-52505",
  "phone_secondary": "62399-52505",
  "instagram": "dine.o.hub",
  "timings": "11:00 AM – 10:00 PM",
  "upi_id": "harrys9463123376-3@okicici",
  "upi_name": "Dine-O-Hub Cafe",
  "tax_rate": "5",
  "default_discount_pct": "0",
  "free_delivery": "true",
  "prep_time_note": "Please allow us 20 minutes to serve you as food is freshly prepared upon order.",
  "email": "hello@dineohub.cafe"
};

export const SEED_CATEGORIES = [
  {
    "id": 16,
    "slug": "combos",
    "name": "Combo Offers",
    "group_type": "combos",
    "description": "Value-packed feasts made for solo cravings & group hangouts.",
    "image_url": "/images/cat-combo.jpg",
    "sort_order": 1
  },
  {
    "id": 17,
    "slug": "hot-coffee",
    "name": "Hot Coffee",
    "group_type": "beverages",
    "description": "Freshly brewed aromatic hot & black coffee crafted to warm every sip.",
    "image_url": "/images/cat-coffee-hot.jpg",
    "sort_order": 2
  },
  {
    "id": 18,
    "slug": "cold-coffee",
    "name": "Cold Coffee",
    "group_type": "beverages",
    "description": "Velvety chilled café-style cold coffee blended to creamy perfection.",
    "image_url": "/images/cat-coffee-cold.jpg",
    "sort_order": 3
  },
  {
    "id": 19,
    "slug": "pizza",
    "name": "Pizza",
    "group_type": "food",
    "description": "Hand-stretched cheesy pizzas from Simple Veg to Chef’s Crown signatures.",
    "image_url": "/images/cat-pizza.jpg",
    "sort_order": 4
  },
  {
    "id": 20,
    "slug": "burgers",
    "name": "Burgers",
    "group_type": "food",
    "description": "Crispy loaded burgers layered with melting cheese and fresh greens.",
    "image_url": "/images/cat-burger.jpg",
    "sort_order": 5
  },
  {
    "id": 21,
    "slug": "sandwiches",
    "name": "Sandwiches",
    "group_type": "food",
    "description": "Golden-toasted café sandwiches stuffed with veggies, corn & paneer.",
    "image_url": "/images/cat-sandwich.jpg",
    "sort_order": 6
  },
  {
    "id": 22,
    "slug": "wraps",
    "name": "Wraps",
    "group_type": "food",
    "description": "Warm rolled tortillas filled with spiced paneer, aloo tikki & sauces.",
    "image_url": "/images/cat-wrap.jpg",
    "sort_order": 7
  },
  {
    "id": 23,
    "slug": "pasta",
    "name": "Pasta",
    "group_type": "food",
    "description": "Al dente penne tossed in creamy white, tangy red, or tandoori sauce.",
    "image_url": "/images/cat-pasta.jpg",
    "sort_order": 8
  },
  {
    "id": 24,
    "slug": "maggi",
    "name": "Maggi",
    "group_type": "snacks",
    "description": "Everyone’s comfort classic—plain, veggie-loaded, or extra cheesy.",
    "image_url": "/images/cat-maggi.jpg",
    "sort_order": 9
  },
  {
    "id": 25,
    "slug": "nachos",
    "name": "Nachos",
    "group_type": "snacks",
    "description": "Crunchy tortilla chips served with dip or loaded with molten cheese.",
    "image_url": "/images/cat-nachos.jpg",
    "sort_order": 10
  },
  {
    "id": 26,
    "slug": "salads",
    "name": "Salads",
    "group_type": "food",
    "description": "Crisp garden bowls with paneer, sweetcorn, peas & fresh fruits.",
    "image_url": "/images/cat-salad.jpg",
    "sort_order": 11
  },
  {
    "id": 27,
    "slug": "sides",
    "name": "Side Orders",
    "group_type": "snacks",
    "description": "Fries, garlic bread, calzones, tacos & bite-sized café favorites.",
    "image_url": "/images/cat-fries-sides.jpg",
    "sort_order": 12
  },
  {
    "id": 28,
    "slug": "desserts",
    "name": "Desserts",
    "group_type": "desserts",
    "description": "Warm molten chocolate indulgence to finish your café visit right.",
    "image_url": "/images/cat-dessert.jpg",
    "sort_order": 13
  },
  {
    "id": 29,
    "slug": "shakes",
    "name": "Shakes",
    "group_type": "beverages",
    "description": "Thick creamy milkshakes blended with classic café flavors.",
    "image_url": "/images/cat-shake.jpg",
    "sort_order": 14
  },
  {
    "id": 30,
    "slug": "mocktails",
    "name": "Mocktails",
    "group_type": "beverages",
    "description": "Chilled sparkling coolers to beat the heat with zesty freshness.",
    "image_url": "/images/cat-mocktail.jpg",
    "sort_order": 15
  }
];

export const SEED_MENU_ITEMS = [
  {
    "id": 83,
    "category_slug": "combos",
    "subcategory": "Value Combos",
    "name": "Solo Saver Combo",
    "description": "Crispy Burger + Golden Fries + Chilled Coke",
    "price": 91,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-combo.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 1,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 84,
    "category_slug": "combos",
    "subcategory": "Value Combos",
    "name": "Duo Feast Combo",
    "description": "Pizza + Aloo Tikki Burger + Fries + 2 Chilled Cokes",
    "price": 299,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-combo.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 2,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 85,
    "category_slug": "combos",
    "subcategory": "Group Combos",
    "name": "Friends Squad Combo",
    "description": "Medium Pizza + 2 Sandwiches + 4 Chilled Cokes",
    "price": 491,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-combo.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 3,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 86,
    "category_slug": "combos",
    "subcategory": "Party Combos",
    "name": "Party Pack Combo",
    "description": "Large Pizza + 2 Aloo Tikki Burgers + 2 Wraps + 6 Chilled Cokes",
    "price": 779,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-combo.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 4,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 87,
    "category_slug": "hot-coffee",
    "subcategory": "Fresh Brew",
    "name": "Hot Coffee",
    "description": "Signature frothy hot café coffee brewed with aromatic roasted beans.",
    "price": 50,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-coffee-hot.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 5,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 88,
    "category_slug": "hot-coffee",
    "subcategory": "Fresh Brew",
    "name": "Black Coffee",
    "description": "Bold, clean freshly brewed espresso-style black coffee.",
    "price": 30,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-coffee-hot.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 6,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 89,
    "category_slug": "cold-coffee",
    "subcategory": "Iced Brew",
    "name": "Cold Coffee",
    "description": "Rich chilled coffee blended with milk, ice, and velvety froth.",
    "price": 90,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-coffee-cold.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 7,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 90,
    "category_slug": "pizza",
    "subcategory": "Simple Veg.",
    "name": "Solo Melt",
    "description": "Only Cheese — pure golden mozzarella bliss on hand-tossed crust.",
    "price": 109,
    "variants": [
      {
        "label": "Regular",
        "price": 109
      },
      {
        "label": "Medium",
        "price": 199
      },
      {
        "label": "Large",
        "price": 299
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 8,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 91,
    "category_slug": "pizza",
    "subcategory": "Simple Veg.",
    "name": "Corny Bite",
    "description": "Cheese & Sweetcorn — sweet juicy corn over creamy melted cheese.",
    "price": 109,
    "variants": [
      {
        "label": "Regular",
        "price": 109
      },
      {
        "label": "Medium",
        "price": 199
      },
      {
        "label": "Large",
        "price": 299
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 9,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 92,
    "category_slug": "pizza",
    "subcategory": "Simple Veg.",
    "name": "Cheese Tomato",
    "description": "Tomato & Cheese — juicy ripe tomatoes topped with rich mozzarella.",
    "price": 109,
    "variants": [
      {
        "label": "Regular",
        "price": 109
      },
      {
        "label": "Medium",
        "price": 199
      },
      {
        "label": "Large",
        "price": 299
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 10,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 93,
    "category_slug": "pizza",
    "subcategory": "Simple Veg.",
    "name": "Mushroom Magic",
    "description": "Cheese & Mushroom — savory sliced mushrooms baked in gooey cheese.",
    "price": 109,
    "variants": [
      {
        "label": "Regular",
        "price": 109
      },
      {
        "label": "Medium",
        "price": 199
      },
      {
        "label": "Large",
        "price": 299
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 11,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 94,
    "category_slug": "pizza",
    "subcategory": "Veg. Treat",
    "name": "Veggie Garden",
    "description": "Onion, Capsicum, Tomato, Mushroom loaded fresh on cheesy crust.",
    "price": 149,
    "variants": [
      {
        "label": "Regular",
        "price": 149
      },
      {
        "label": "Medium",
        "price": 269
      },
      {
        "label": "Large",
        "price": 419
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 12,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 95,
    "category_slug": "pizza",
    "subcategory": "Veg. Treat",
    "name": "Corny Bite (Veg. Treat)",
    "description": "Onion, Sweetcorn, Mushroom tossed with herbed mozzarella.",
    "price": 149,
    "variants": [
      {
        "label": "Regular",
        "price": 149
      },
      {
        "label": "Medium",
        "price": 269
      },
      {
        "label": "Large",
        "price": 419
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 13,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 96,
    "category_slug": "pizza",
    "subcategory": "Veg. Treat",
    "name": "Cheese Tomato (Veg. Treat)",
    "description": "Onion, Capsicum, Tomato over tangy pizza sauce and cheese.",
    "price": 149,
    "variants": [
      {
        "label": "Regular",
        "price": 149
      },
      {
        "label": "Medium",
        "price": 269
      },
      {
        "label": "Large",
        "price": 419
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 14,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 97,
    "category_slug": "pizza",
    "subcategory": "Veg. Treat",
    "name": "Mushroom Magic (Veg. Treat)",
    "description": "Onion, Capsicum, Tomato, Jalapeno for a fresh zesty crunch.",
    "price": 149,
    "variants": [
      {
        "label": "Regular",
        "price": 149
      },
      {
        "label": "Medium",
        "price": 269
      },
      {
        "label": "Large",
        "price": 419
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 15,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 98,
    "category_slug": "pizza",
    "subcategory": "Spicy & Zesty",
    "name": "Paneer Palette",
    "description": "Capsicum, Paneer, Red Paprika baked to smoky perfection.",
    "price": 179,
    "variants": [
      {
        "label": "Regular",
        "price": 179
      },
      {
        "label": "Medium",
        "price": 310
      },
      {
        "label": "Large",
        "price": 470
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 16,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 99,
    "category_slug": "pizza",
    "subcategory": "Spicy & Zesty",
    "name": "Achari Twist",
    "description": "Onion, Capsicum, Paneer, Achari Sauce — tangy desi spice burst.",
    "price": 179,
    "variants": [
      {
        "label": "Regular",
        "price": 179
      },
      {
        "label": "Medium",
        "price": 310
      },
      {
        "label": "Large",
        "price": 470
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 17,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 100,
    "category_slug": "pizza",
    "subcategory": "Spicy & Zesty",
    "name": "Zesty Trio",
    "description": "Capsicum, Mushroom, Jalapeno, Sweet Corn with herb seasoning.",
    "price": 179,
    "variants": [
      {
        "label": "Regular",
        "price": 179
      },
      {
        "label": "Medium",
        "price": 310
      },
      {
        "label": "Large",
        "price": 470
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 18,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 101,
    "category_slug": "pizza",
    "subcategory": "Spicy & Zesty",
    "name": "The OG Classic",
    "description": "Sweet Corn, Red Paprika, Jalapeno — vibrant spicy crowd favorite.",
    "price": 179,
    "variants": [
      {
        "label": "Regular",
        "price": 179
      },
      {
        "label": "Medium",
        "price": 310
      },
      {
        "label": "Large",
        "price": 470
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 19,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 102,
    "category_slug": "pizza",
    "subcategory": "Spicy & Zesty",
    "name": "Paneer Fire Cracker",
    "description": "Onion, Red Paprika, Paneer with fiery paprika glaze.",
    "price": 179,
    "variants": [
      {
        "label": "Regular",
        "price": 179
      },
      {
        "label": "Medium",
        "price": 310
      },
      {
        "label": "Large",
        "price": 470
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 20,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 103,
    "category_slug": "pizza",
    "subcategory": "Spicy & Zesty",
    "name": "Burn To Hell Pizza",
    "description": "Capsicum, Red Paprika, Green Chilli, Jalapeno — true spice lovers pick!",
    "price": 179,
    "variants": [
      {
        "label": "Regular",
        "price": 179
      },
      {
        "label": "Medium",
        "price": 310
      },
      {
        "label": "Large",
        "price": 470
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 21,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 104,
    "category_slug": "pizza",
    "subcategory": "Royal Reserve",
    "name": "Slice of Punjab",
    "description": "Onion, Capsicum, Tomato, Jalapeno, Paneer, Sweet Corn.",
    "price": 200,
    "variants": [
      {
        "label": "Regular",
        "price": 200
      },
      {
        "label": "Medium",
        "price": 350
      },
      {
        "label": "Large",
        "price": 499
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 22,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 105,
    "category_slug": "pizza",
    "subcategory": "Royal Reserve",
    "name": "Paneer-e Tandoori",
    "description": "Onion, Capsicum, Sweet Corn, Mushroom, Paneer with Tandoori Flavour.",
    "price": 200,
    "variants": [
      {
        "label": "Regular",
        "price": 200
      },
      {
        "label": "Medium",
        "price": 350
      },
      {
        "label": "Large",
        "price": 499
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 23,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 106,
    "category_slug": "pizza",
    "subcategory": "Royal Reserve",
    "name": "Veggie Beast",
    "description": "Capsicum, Red Paprika, Jalapeno, Paneer, Black Olive.",
    "price": 200,
    "variants": [
      {
        "label": "Regular",
        "price": 200
      },
      {
        "label": "Medium",
        "price": 350
      },
      {
        "label": "Large",
        "price": 499
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 24,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 107,
    "category_slug": "pizza",
    "subcategory": "Chef's Crown",
    "name": "Supreme Squad",
    "description": "Onion, Capsicum, Tomato, Paneer, Red Paprika & Extra Cheese.",
    "price": 220,
    "variants": [
      {
        "label": "Regular",
        "price": 220
      },
      {
        "label": "Medium",
        "price": 423
      },
      {
        "label": "Large",
        "price": 550
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 25,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 108,
    "category_slug": "pizza",
    "subcategory": "Chef's Crown",
    "name": "Laden Hub",
    "description": "Paneer, Tomato, Corn, Mushroom, Capsicum, Jalapeno & Extra Cheese.",
    "price": 220,
    "variants": [
      {
        "label": "Regular",
        "price": 220
      },
      {
        "label": "Medium",
        "price": 423
      },
      {
        "label": "Large",
        "price": 550
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 26,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 109,
    "category_slug": "pizza",
    "subcategory": "Chef's Crown",
    "name": "Paneer Makhani Zaika",
    "description": "Onion, Jalapeno, Paneer, Mushroom, Makhani Sauce & Extra Cheese.",
    "price": 220,
    "variants": [
      {
        "label": "Regular",
        "price": 220
      },
      {
        "label": "Medium",
        "price": 423
      },
      {
        "label": "Large",
        "price": 550
      }
    ],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 27,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 110,
    "category_slug": "pizza",
    "subcategory": "Pizza Mania",
    "name": "Single Topping",
    "description": "Onion, Capsicum, Tomato, or Sweet Corn on personal crust.",
    "price": 69,
    "variants": [],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 28,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 111,
    "category_slug": "pizza",
    "subcategory": "Pizza Mania",
    "name": "Double Topping",
    "description": "Onion, Capsicum, Tomato, Sweet Corn, Paneer & Jalapeno.",
    "price": 79,
    "variants": [],
    "addons": [
      {
        "label": "Extra Cheese",
        "prices": {
          "Regular": 40,
          "Medium": 60,
          "Large": 80
        }
      },
      {
        "label": "Extra Topping",
        "prices": {
          "Regular": 30,
          "Medium": 40,
          "Large": 50
        }
      }
    ],
    "image_url": "/images/cat-pizza.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 29,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 112,
    "category_slug": "burgers",
    "subcategory": "Classic Burgers",
    "name": "Aloo Tikki",
    "description": "Crispy golden spiced potato patty with fresh veggies & creamy mayo.",
    "price": 40,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-burger.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 30,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 113,
    "category_slug": "burgers",
    "subcategory": "Classic Burgers",
    "name": "Veg. Burger",
    "description": "Crunchy garden vegetable patty layered with crisp lettuce and sauce.",
    "price": 50,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-burger.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 31,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 114,
    "category_slug": "burgers",
    "subcategory": "Classic Burgers",
    "name": "Cheese Burger",
    "description": "Crispy patty crowned with melted cheddar cheese and tangy house dressing.",
    "price": 60,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-burger.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 32,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 115,
    "category_slug": "burgers",
    "subcategory": "Classic Burgers",
    "name": "Spicy Burger",
    "description": "Fiery chipotle-slathered crispy patty for lovers of bold heat.",
    "price": 69,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-burger.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 33,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 116,
    "category_slug": "burgers",
    "subcategory": "Signature Burgers",
    "name": "Paneer Burger",
    "description": "Herb-crusted cottage cheese fillet with fresh veggies and creamy dip.",
    "price": 89,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-burger.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 34,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 117,
    "category_slug": "burgers",
    "subcategory": "Signature Burgers",
    "name": "Supreme Burger",
    "description": "Loaded double-layer café burger with cheese, crisp greens & sauces.",
    "price": 100,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-burger.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 35,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 118,
    "category_slug": "burgers",
    "subcategory": "Signature Burgers",
    "name": "Royal Burger",
    "description": "Our grand signature stacked burger with premium paneer, cheese & herbs.",
    "price": 120,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-burger.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 36,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 119,
    "category_slug": "sandwiches",
    "subcategory": "Grilled Sandwiches",
    "name": "Veg. Sandwich",
    "description": "Toasted café bread stuffed with crisp cucumber, tomato, onion & chutney.",
    "price": 79,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-sandwich.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 37,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 120,
    "category_slug": "sandwiches",
    "subcategory": "Grilled Sandwiches",
    "name": "Potato Sandwich",
    "description": "Spiced masala potato filling grilled golden with butter and herbs.",
    "price": 89,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-sandwich.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 38,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 121,
    "category_slug": "sandwiches",
    "subcategory": "Grilled Sandwiches",
    "name": "Cheese Corn Sandwich",
    "description": "Sweet juicy corn folded in rich molten cheese and oregano.",
    "price": 100,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-sandwich.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 39,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 122,
    "category_slug": "sandwiches",
    "subcategory": "Grilled Sandwiches",
    "name": "Paneer Sandwich",
    "description": "Soft grilled paneer cubes marinated in café spices and creamy sauce.",
    "price": 120,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-sandwich.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 40,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 123,
    "category_slug": "sandwiches",
    "subcategory": "Grilled Sandwiches",
    "name": "Mix with Veggies Sandwich",
    "description": "Hearty medley of roasted garden veggies, sauces & melted cheese.",
    "price": 130,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-sandwich.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 41,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 124,
    "category_slug": "sandwiches",
    "subcategory": "Club Specials",
    "name": "Jumbo Sandwich",
    "description": "Triple-decker toasted club sandwich packed for big appetites.",
    "price": 150,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-sandwich.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 42,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 125,
    "category_slug": "wraps",
    "subcategory": "Toasted Tortilla Wraps",
    "name": "Aloo Tikki Wrap",
    "description": "Crispy aloo tikki rolled with shredded slaw, onions & mint mayo.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-wrap.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 43,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 126,
    "category_slug": "wraps",
    "subcategory": "Toasted Tortilla Wraps",
    "name": "Mexican Wrap",
    "description": "Zesty Mexican salsa, veggies, jalapenos & creamy chipotle wrap.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-wrap.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 44,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 127,
    "category_slug": "wraps",
    "subcategory": "Toasted Tortilla Wraps",
    "name": "Paneer Wrap",
    "description": "Smoky spiced paneer strips with crunchy peppers in warm tortilla.",
    "price": 110,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-wrap.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 45,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 128,
    "category_slug": "wraps",
    "subcategory": "Toasted Tortilla Wraps",
    "name": "Cheese Corn Wrap",
    "description": "Creamy sweetcorn & molten mozzarella rolled and toasted golden.",
    "price": 110,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-wrap.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 46,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 129,
    "category_slug": "salads",
    "subcategory": "Fresh Bowls",
    "name": "Veg. Salad",
    "description": "Crisp seasonal greens, tomatoes, cucumbers & light herb dressing.",
    "price": 110,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-salad.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 47,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 130,
    "category_slug": "salads",
    "subcategory": "Fresh Bowls",
    "name": "Paneer Salad",
    "description": "Tossed spiced paneer cubes over crunchy garden greens.",
    "price": 130,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-salad.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 48,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 131,
    "category_slug": "salads",
    "subcategory": "Fresh Bowls",
    "name": "Corn Peasy Crunch Salad",
    "description": "Sweet corn, green peas, peppers & crunchy house vinaigrette.",
    "price": 150,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-salad.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 49,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 132,
    "category_slug": "salads",
    "subcategory": "Fresh Bowls",
    "name": "Mix Fruit Salad",
    "description": "Chilled bowl of fresh seasonal fruits tossed with honey & mint.",
    "price": 160,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-salad.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 50,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 133,
    "category_slug": "pasta",
    "subcategory": "Artisan Penne",
    "name": "White Sauce",
    "description": "Silky parmesan garlic alfredo penne finished with oregano & herbs.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-pasta.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 51,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 134,
    "category_slug": "pasta",
    "subcategory": "Artisan Penne",
    "name": "Red Sauce",
    "description": "Tangy roasted tomato arrabbiata penne with basil & chilli flakes.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-pasta.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 52,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 135,
    "category_slug": "pasta",
    "subcategory": "Artisan Penne",
    "name": "Mix Pasta",
    "description": "Best of both worlds—pink rose sauce penne bursting with veggies.",
    "price": 119,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-pasta.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 53,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 136,
    "category_slug": "pasta",
    "subcategory": "Fusion Penne",
    "name": "Tandoori Pasta",
    "description": "Rich smoky tandoori cream sauce penne topped with melted cheese.",
    "price": 129,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-pasta.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 54,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 137,
    "category_slug": "pasta",
    "subcategory": "Fusion Penne",
    "name": "Paneer Pasta",
    "description": "Creamy herb pasta loaded with golden grilled paneer chunks.",
    "price": 139,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-pasta.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 55,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 138,
    "category_slug": "maggi",
    "subcategory": "Hot Bowls",
    "name": "Plain Maggi",
    "description": "Classic comforting steaming masala noodles cooked just right.",
    "price": 40,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-maggi.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 56,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 139,
    "category_slug": "maggi",
    "subcategory": "Hot Bowls",
    "name": "Veg. Maggi",
    "description": "Sautéed capsicum, onion, tomato & corn tossed with masala noodles.",
    "price": 60,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-maggi.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 57,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 140,
    "category_slug": "maggi",
    "subcategory": "Hot Bowls",
    "name": "Cheese Maggi",
    "description": "Indulgent masala noodles blanketed in rich melted mozzarella & cheddar.",
    "price": 70,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-maggi.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 58,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 141,
    "category_slug": "nachos",
    "subcategory": "Crunchy Platters",
    "name": "Simple Nachos With Dip",
    "description": "Crispy golden salted tortilla chips paired with creamy cheese dip.",
    "price": 80,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-nachos.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 59,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 142,
    "category_slug": "nachos",
    "subcategory": "Crunchy Platters",
    "name": "Loaded Nachos",
    "description": "Layered with molten cheese, jalapenos, fresh salsa & sour cream.",
    "price": 120,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-nachos.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 60,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 143,
    "category_slug": "sides",
    "subcategory": "Fries & Bites",
    "name": "French Fries",
    "description": "Golden crispy salted potato fries served with classic ketchup.",
    "price": 72,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-fries-sides.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 61,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 144,
    "category_slug": "sides",
    "subcategory": "Fries & Bites",
    "name": "Masala Fries",
    "description": "Crunchy fries tossed in aromatic chatpata Indian café masala.",
    "price": 82,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-fries-sides.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 62,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 145,
    "category_slug": "sides",
    "subcategory": "Fries & Bites",
    "name": "Peri Peri Fries",
    "description": "Zesty fiery peri-peri seasoned golden fries with creamy dip.",
    "price": 119,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-fries-sides.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 63,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 146,
    "category_slug": "sides",
    "subcategory": "Fries & Bites",
    "name": "Cheese Fries",
    "description": "Crispy fries smothered generously in warm molten cheese sauce.",
    "price": 126,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-fries-sides.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 64,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 147,
    "category_slug": "sides",
    "subcategory": "Bakery & Pockets",
    "name": "Veggie Finger",
    "description": "Crunchy golden herb-seasoned vegetable sticks with dip.",
    "price": 110,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-fries-sides.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 65,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 148,
    "category_slug": "sides",
    "subcategory": "Bakery & Pockets",
    "name": "Stuffed Garlic Bread",
    "description": "Freshly baked buttery garlic loaf stuffed with corn, cheese & jalapeno.",
    "price": 110,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-fries-sides.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 66,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 149,
    "category_slug": "sides",
    "subcategory": "Bakery & Pockets",
    "name": "Cheese Calzone",
    "description": "Folded oven-baked pocket oozing seasoned veggies and cheese.",
    "price": 130,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-fries-sides.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 67,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 150,
    "category_slug": "sides",
    "subcategory": "Bakery & Pockets",
    "name": "Paneer Pocket",
    "description": "Golden crisp puff pocket packed with spiced paneer & herbs.",
    "price": 110,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-fries-sides.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 68,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 151,
    "category_slug": "sides",
    "subcategory": "Bakery & Pockets",
    "name": "Potato Balls",
    "description": "Crispy bite-sized cheesy potato pops fried golden brown.",
    "price": 100,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-fries-sides.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 69,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 152,
    "category_slug": "sides",
    "subcategory": "Bakery & Pockets",
    "name": "Taco",
    "description": "Crisp folded taco shell stuffed with spiced veggies & creamy sauce.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-fries-sides.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 70,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 153,
    "category_slug": "desserts",
    "subcategory": "Warm Chocolate",
    "name": "Choco Lava",
    "description": "Warm baked dark chocolate cake with an irresistible molten fudge core.",
    "price": 60,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-dessert.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 71,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 154,
    "category_slug": "shakes",
    "subcategory": "Thick Shakes",
    "name": "Strawberry",
    "description": "Velvety pink strawberry milkshake topped with creamy foam.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-shake.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 72,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 155,
    "category_slug": "shakes",
    "subcategory": "Thick Shakes",
    "name": "Butterscotch",
    "description": "Caramelized butterscotch crunch blended in chilled thick milk.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-shake.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 73,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 156,
    "category_slug": "shakes",
    "subcategory": "Thick Shakes",
    "name": "Vanilla",
    "description": "Classic smooth Madagascar-style vanilla bean thick shake.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-shake.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 74,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 157,
    "category_slug": "shakes",
    "subcategory": "Thick Shakes",
    "name": "Black Currant",
    "description": "Sweet-tart purple black currant delight chilled to perfection.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-shake.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 75,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 158,
    "category_slug": "shakes",
    "subcategory": "Thick Shakes",
    "name": "Chocolate",
    "description": "Rich dark cocoa indulgence blended thick and creamy.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-shake.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 76,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 159,
    "category_slug": "shakes",
    "subcategory": "Thick Shakes",
    "name": "Blueberry",
    "description": "Smooth berry-burst shake crafted with luscious blueberry swirl.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-shake.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 77,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 160,
    "category_slug": "shakes",
    "subcategory": "Thick Shakes",
    "name": "Oreo",
    "description": "Crushed Oreo cookies folded into thick chocolate vanilla cream.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-shake.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.7,
    "sort_order": 78,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 161,
    "category_slug": "mocktails",
    "subcategory": "Coolers",
    "name": "Mint",
    "description": "Fresh muddled mint leaves, zesty lime, sparkling fizz over ice.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-mocktail.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.8,
    "sort_order": 79,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 162,
    "category_slug": "mocktails",
    "subcategory": "Coolers",
    "name": "Watermelon",
    "description": "Juicy chilled watermelon cooler with crisp mint sparkle.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-mocktail.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.9,
    "sort_order": 80,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 163,
    "category_slug": "mocktails",
    "subcategory": "Coolers",
    "name": "Green Apple",
    "description": "Crisp tangy green apple spritzer served ice-cold.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-mocktail.jpg",
    "is_veg": true,
    "is_bestseller": false,
    "is_available": true,
    "rating": 4.5,
    "sort_order": 81,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  },
  {
    "id": 164,
    "category_slug": "mocktails",
    "subcategory": "Coolers",
    "name": "Blue Lagoon",
    "description": "Electric citrus blue curaçao cooler topped with fizzy lime sparkle.",
    "price": 99,
    "variants": [],
    "addons": [],
    "image_url": "/images/cat-mocktail.jpg",
    "is_veg": true,
    "is_bestseller": true,
    "is_available": true,
    "rating": 4.6,
    "sort_order": 82,
    "created_at": "2026-12-26 10:09:17",
    "updated_at": "2026-12-26 10:09:17"
  }
];

export const SEED_TABLES = [
  {
    "id": 13,
    "table_number": 1,
    "label": "Table 01",
    "capacity": 2,
    "zone": "Indoor",
    "status": "available",
    "qr_token": "722714e8cae1",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 14,
    "table_number": 2,
    "label": "Table 02",
    "capacity": 4,
    "zone": "Indoor",
    "status": "available",
    "qr_token": "92762d977758",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 15,
    "table_number": 3,
    "label": "Table 03",
    "capacity": 4,
    "zone": "Indoor",
    "status": "available",
    "qr_token": "145433dda4f0",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 16,
    "table_number": 4,
    "label": "Table 04",
    "capacity": 6,
    "zone": "Indoor",
    "status": "available",
    "qr_token": "85a094729759",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 17,
    "table_number": 5,
    "label": "Table 05",
    "capacity": 2,
    "zone": "Window",
    "status": "available",
    "qr_token": "5e42ad20e95b",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 18,
    "table_number": 6,
    "label": "Table 06",
    "capacity": 4,
    "zone": "Window",
    "status": "available",
    "qr_token": "7c1dad44a8c4",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 19,
    "table_number": 7,
    "label": "Table 07",
    "capacity": 4,
    "zone": "Window",
    "status": "available",
    "qr_token": "b2c03dfaaf95",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 20,
    "table_number": 8,
    "label": "Table 08",
    "capacity": 4,
    "zone": "Outdoor",
    "status": "available",
    "qr_token": "74c1a59a73bb",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 21,
    "table_number": 9,
    "label": "Table 09",
    "capacity": 6,
    "zone": "Outdoor",
    "status": "available",
    "qr_token": "8120e7d02cb2",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 22,
    "table_number": 10,
    "label": "Table 10",
    "capacity": 2,
    "zone": "Lounge",
    "status": "available",
    "qr_token": "d52fc99b4c6b",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 23,
    "table_number": 11,
    "label": "Table 11",
    "capacity": 4,
    "zone": "Lounge",
    "status": "available",
    "qr_token": "28e5499abbda",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 24,
    "table_number": 12,
    "label": "Table 12",
    "capacity": 8,
    "zone": "Lounge",
    "status": "available",
    "qr_token": "01e10432fe81",
    "created_at": "2026-12-26 10:09:17"
  }
];

export const SEED_REVIEWS = [
  {
    "id": 10,
    "customer_name": "Arjun Mehta",
    "rating": 5,
    "comment": "Super clean café, UPI bill right on my phone, and the Hot Coffee is bold and creamy. 10/10 recommend!",
    "favorite_item": "Hot Coffee",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 9,
    "customer_name": "Navneet Gill",
    "rating": 4,
    "comment": "Great hangout spot right opposite Yadavindra College. Mix Sauce Pasta and Stuffed Garlic Bread are always freshly made.",
    "favorite_item": "Mix Pasta",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 8,
    "customer_name": "Gurpreet Brar",
    "rating": 5,
    "comment": "Loved scanning the table QR and tracking our order straight from the kitchen. Oreo Shake and Peri Peri Fries hit different.",
    "favorite_item": "Oreo Shake",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 7,
    "customer_name": "Simran Kaur",
    "rating": 5,
    "comment": "The Duo Feast Combo at ₹299 is unbelievable value. Fresh crust, molten Choco Lava, and lovely golden ambiance!",
    "favorite_item": "Duo Feast Combo",
    "created_at": "2026-12-26 10:09:17"
  },
  {
    "id": 6,
    "customer_name": "Harpreet Singh",
    "rating": 5,
    "comment": "Best Cold Coffee and Paneer Makhani Zaika pizza in Talwandi Sabo! Warm cozy vibe and super fast table QR ordering.",
    "favorite_item": "Paneer Makhani Zaika",
    "created_at": "2026-12-26 10:09:17"
  }
];

export const SEED_ORDERS = [];
