// Auto-exported from Dine-O-Hub SQLite seed for Vercel standalone mode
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
    "status": "occupied",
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

export const SEED_ORDERS = [
  {
    "id": 52,
    "order_number": "DOH-261226-1000",
    "table_number": 2,
    "order_type": "dine_in",
    "customer_name": "Riya Sharma",
    "customer_phone": "9876543210",
    "delivery_address": "",
    "special_instructions": "Extra crispy fries, less ice in cold coffee",
    "subtotal": 649,
    "discount_pct": 5,
    "discount_amount": 32.45,
    "tax_rate": 5,
    "tax_amount": 30.83,
    "grand_total": 647.38,
    "status": "new",
    "payment_status": "pending",
    "payment_method": "upi",
    "payment_ref": "",
    "created_at": "2026-12-26 10:05:17",
    "updated_at": "2026-12-26 10:05:17",
    "items": [
      {
        "id": 154,
        "order_id": 52,
        "menu_item_id": 89,
        "name": "Cold Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 90,
        "quantity": 2,
        "line_total": 180,
        "notes": "",
        "addons": []
      },
      {
        "id": 155,
        "order_id": 52,
        "menu_item_id": 105,
        "name": "Paneer-e Tandoori",
        "variant_label": "Medium",
        "addons_json": "[]",
        "unit_price": 350,
        "quantity": 1,
        "line_total": 350,
        "notes": "",
        "addons": []
      },
      {
        "id": 156,
        "order_id": 52,
        "menu_item_id": 145,
        "name": "Peri Peri Fries",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 1,
        "line_total": 119,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 53,
    "order_number": "DOH-261226-1001",
    "table_number": 5,
    "order_type": "dine_in",
    "customer_name": "Amanpreet Kaur",
    "customer_phone": "9812345678",
    "delivery_address": "",
    "special_instructions": "No jalapenos on pizza please",
    "subtotal": 617,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 30.85,
    "grand_total": 647.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI100731",
    "created_at": "2026-12-26 09:57:17",
    "updated_at": "2026-12-26 17:48:49",
    "items": [
      {
        "id": 157,
        "order_id": 53,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 1,
        "line_total": 299,
        "notes": "",
        "addons": []
      },
      {
        "id": 158,
        "order_id": 53,
        "menu_item_id": 160,
        "name": "Oreo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 159,
        "order_id": 53,
        "menu_item_id": 153,
        "name": "Choco Lava",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 60,
        "quantity": 2,
        "line_total": 120,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 54,
    "order_number": "DOH-261226-1002",
    "table_number": null,
    "order_type": "delivery",
    "customer_name": "Karanvir Singh",
    "customer_phone": "9988776655",
    "delivery_address": "Near Yadavindra College Gate, Rama Road",
    "special_instructions": "Ring bell at gate 2",
    "subtotal": 858,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 42.9,
    "grand_total": 900.9,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI101462",
    "created_at": "2026-12-26 09:43:17",
    "updated_at": "2026-12-26 17:48:48",
    "items": [
      {
        "id": 160,
        "order_id": 54,
        "menu_item_id": 107,
        "name": "Supreme Squad",
        "variant_label": "Large",
        "addons_json": "[]",
        "unit_price": 550,
        "quantity": 1,
        "line_total": 550,
        "notes": "",
        "addons": []
      },
      {
        "id": 161,
        "order_id": 54,
        "menu_item_id": 148,
        "name": "Stuffed Garlic Bread",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 1,
        "line_total": 110,
        "notes": "",
        "addons": []
      },
      {
        "id": 162,
        "order_id": 54,
        "menu_item_id": 164,
        "name": "Blue Lagoon",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 55,
    "order_number": "DOH-261226-1003",
    "table_number": 3,
    "order_type": "dine_in",
    "customer_name": "Prabhjot Gill",
    "customer_phone": "9877665544",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 270,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 13.5,
    "grand_total": 283.5,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI102193",
    "created_at": "2026-12-26 09:04:17",
    "updated_at": "2026-12-26 17:30:37",
    "items": [
      {
        "id": 163,
        "order_id": 55,
        "menu_item_id": 87,
        "name": "Hot Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 50,
        "quantity": 2,
        "line_total": 100,
        "notes": "",
        "addons": []
      },
      {
        "id": 164,
        "order_id": 55,
        "menu_item_id": 121,
        "name": "Cheese Corn Sandwich",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 100,
        "quantity": 1,
        "line_total": 100,
        "notes": "",
        "addons": []
      },
      {
        "id": 165,
        "order_id": 55,
        "menu_item_id": 140,
        "name": "Cheese Maggi",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 70,
        "quantity": 1,
        "line_total": 70,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 56,
    "order_number": "DOH-261226-1004",
    "table_number": 7,
    "order_type": "dine_in",
    "customer_name": "Neha Verma",
    "customer_phone": "9811223344",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 417,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 20.85,
    "grand_total": 437.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-26 08:19:17",
    "updated_at": "2026-12-26 08:19:17",
    "items": [
      {
        "id": 166,
        "order_id": 56,
        "menu_item_id": 133,
        "name": "White Sauce",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 1,
        "line_total": 99,
        "notes": "",
        "addons": []
      },
      {
        "id": 167,
        "order_id": 56,
        "menu_item_id": 161,
        "name": "Mint",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 168,
        "order_id": 56,
        "menu_item_id": 142,
        "name": "Loaded Nachos",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 120,
        "quantity": 1,
        "line_total": 120,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 57,
    "order_number": "DOH-261225-1005",
    "table_number": 2,
    "order_type": "dine_in",
    "customer_name": "Jaspreet",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 667,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 33.35,
    "grand_total": 700.35,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI103655",
    "created_at": "2026-12-25 09:09:17",
    "updated_at": "2026-12-25 09:09:17",
    "items": [
      {
        "id": 169,
        "order_id": 57,
        "menu_item_id": 98,
        "name": "Paneer Palette",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 179,
        "quantity": 2,
        "line_total": 358,
        "notes": "",
        "addons": []
      },
      {
        "id": 170,
        "order_id": 57,
        "menu_item_id": 116,
        "name": "Paneer Burger",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 89,
        "quantity": 1,
        "line_total": 89,
        "notes": "",
        "addons": []
      },
      {
        "id": 171,
        "order_id": 57,
        "menu_item_id": 127,
        "name": "Paneer Wrap",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 2,
        "line_total": 220,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 58,
    "order_number": "DOH-261225-1006",
    "table_number": 3,
    "order_type": "dine_in",
    "customer_name": "Mehak",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 637,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 31.85,
    "grand_total": 668.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI104386",
    "created_at": "2026-12-25 06:49:17",
    "updated_at": "2026-12-25 06:49:17",
    "items": [
      {
        "id": 172,
        "order_id": 58,
        "menu_item_id": 133,
        "name": "White Sauce",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 173,
        "order_id": 58,
        "menu_item_id": 142,
        "name": "Loaded Nachos",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 120,
        "quantity": 1,
        "line_total": 120,
        "notes": "",
        "addons": []
      },
      {
        "id": 174,
        "order_id": 58,
        "menu_item_id": 148,
        "name": "Stuffed Garlic Bread",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 2,
        "line_total": 220,
        "notes": "",
        "addons": []
      },
      {
        "id": 175,
        "order_id": 58,
        "menu_item_id": 160,
        "name": "Oreo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 1,
        "line_total": 99,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 59,
    "order_number": "DOH-261224-1007",
    "table_number": 3,
    "order_type": "dine_in",
    "customer_name": "Mehak",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 577,
    "discount_pct": 5,
    "discount_amount": 28.85,
    "tax_rate": 5,
    "tax_amount": 27.41,
    "grand_total": 575.56,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI105117",
    "created_at": "2026-12-24 09:09:17",
    "updated_at": "2026-12-24 09:09:17",
    "items": [
      {
        "id": 176,
        "order_id": 59,
        "menu_item_id": 121,
        "name": "Cheese Corn Sandwich",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 100,
        "quantity": 1,
        "line_total": 100,
        "notes": "",
        "addons": []
      },
      {
        "id": 177,
        "order_id": 59,
        "menu_item_id": 135,
        "name": "Mix Pasta",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 2,
        "line_total": 238,
        "notes": "",
        "addons": []
      },
      {
        "id": 178,
        "order_id": 59,
        "menu_item_id": 145,
        "name": "Peri Peri Fries",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 1,
        "line_total": 119,
        "notes": "",
        "addons": []
      },
      {
        "id": 179,
        "order_id": 59,
        "menu_item_id": 153,
        "name": "Choco Lava",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 60,
        "quantity": 2,
        "line_total": 120,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 60,
    "order_number": "DOH-261224-1008",
    "table_number": 4,
    "order_type": "dine_in",
    "customer_name": "Rohan",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 324,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 16.2,
    "grand_total": 340.2,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-24 06:49:17",
    "updated_at": "2026-12-24 06:49:17",
    "items": [
      {
        "id": 180,
        "order_id": 60,
        "menu_item_id": 146,
        "name": "Cheese Fries",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 126,
        "quantity": 1,
        "line_total": 126,
        "notes": "",
        "addons": []
      },
      {
        "id": 181,
        "order_id": 60,
        "menu_item_id": 158,
        "name": "Chocolate",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 61,
    "order_number": "DOH-261224-1009",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Tanvi",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 261,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 13.05,
    "grand_total": 274.05,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI106579",
    "created_at": "2026-12-24 04:29:17",
    "updated_at": "2026-12-24 04:29:17",
    "items": [
      {
        "id": 182,
        "order_id": 61,
        "menu_item_id": 83,
        "name": "Solo Saver Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 91,
        "quantity": 1,
        "line_total": 91,
        "notes": "",
        "addons": []
      },
      {
        "id": 183,
        "order_id": 61,
        "menu_item_id": 139,
        "name": "Veg. Maggi",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 60,
        "quantity": 2,
        "line_total": 120,
        "notes": "",
        "addons": []
      },
      {
        "id": 184,
        "order_id": 61,
        "menu_item_id": 87,
        "name": "Hot Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 50,
        "quantity": 1,
        "line_total": 50,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 62,
    "order_number": "DOH-261223-1010",
    "table_number": 4,
    "order_type": "dine_in",
    "customer_name": "Rohan",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 350,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 17.5,
    "grand_total": 367.5,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-23 09:09:17",
    "updated_at": "2026-12-23 09:09:17",
    "items": [
      {
        "id": 185,
        "order_id": 62,
        "menu_item_id": 142,
        "name": "Loaded Nachos",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 120,
        "quantity": 2,
        "line_total": 240,
        "notes": "",
        "addons": []
      },
      {
        "id": 186,
        "order_id": 62,
        "menu_item_id": 148,
        "name": "Stuffed Garlic Bread",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 1,
        "line_total": 110,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 63,
    "order_number": "DOH-261223-1011",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Tanvi",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 757,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 37.85,
    "grand_total": 794.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI108041",
    "created_at": "2026-12-23 06:49:17",
    "updated_at": "2026-12-23 06:49:17",
    "items": [
      {
        "id": 187,
        "order_id": 63,
        "menu_item_id": 161,
        "name": "Mint",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 188,
        "order_id": 63,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 1,
        "line_total": 299,
        "notes": "",
        "addons": []
      },
      {
        "id": 189,
        "order_id": 63,
        "menu_item_id": 130,
        "name": "Paneer Salad",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 130,
        "quantity": 2,
        "line_total": 260,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 64,
    "order_number": "DOH-261222-1012",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Tanvi",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 788,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 39.4,
    "grand_total": 827.4,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI108772",
    "created_at": "2026-12-22 09:09:17",
    "updated_at": "2026-12-22 09:09:17",
    "items": [
      {
        "id": 190,
        "order_id": 64,
        "menu_item_id": 158,
        "name": "Chocolate",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 1,
        "line_total": 99,
        "notes": "",
        "addons": []
      },
      {
        "id": 191,
        "order_id": 64,
        "menu_item_id": 164,
        "name": "Blue Lagoon",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 192,
        "order_id": 64,
        "menu_item_id": 85,
        "name": "Friends Squad Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 491,
        "quantity": 1,
        "line_total": 491,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 65,
    "order_number": "DOH-261222-1013",
    "table_number": 6,
    "order_type": "dine_in",
    "customer_name": "Manpreet",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 678,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 33.9,
    "grand_total": 711.9,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "card",
    "payment_ref": "",
    "created_at": "2026-12-22 06:49:17",
    "updated_at": "2026-12-22 06:49:17",
    "items": [
      {
        "id": 193,
        "order_id": 65,
        "menu_item_id": 139,
        "name": "Veg. Maggi",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 60,
        "quantity": 1,
        "line_total": 60,
        "notes": "",
        "addons": []
      },
      {
        "id": 194,
        "order_id": 65,
        "menu_item_id": 87,
        "name": "Hot Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 50,
        "quantity": 2,
        "line_total": 100,
        "notes": "",
        "addons": []
      },
      {
        "id": 195,
        "order_id": 65,
        "menu_item_id": 109,
        "name": "Paneer Makhani Zaika",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 220,
        "quantity": 1,
        "line_total": 220,
        "notes": "",
        "addons": []
      },
      {
        "id": 196,
        "order_id": 65,
        "menu_item_id": 94,
        "name": "Veggie Garden",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 149,
        "quantity": 2,
        "line_total": 298,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 66,
    "order_number": "DOH-261222-1014",
    "table_number": 7,
    "order_type": "dine_in",
    "customer_name": "Ishaan",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 280,
    "discount_pct": 5,
    "discount_amount": 14,
    "tax_rate": 5,
    "tax_amount": 13.3,
    "grand_total": 279.3,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-22 04:29:17",
    "updated_at": "2026-12-22 04:29:17",
    "items": [
      {
        "id": 197,
        "order_id": 66,
        "menu_item_id": 104,
        "name": "Slice of Punjab",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 200,
        "quantity": 1,
        "line_total": 200,
        "notes": "",
        "addons": []
      },
      {
        "id": 198,
        "order_id": 66,
        "menu_item_id": 112,
        "name": "Aloo Tikki",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 40,
        "quantity": 2,
        "line_total": 80,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 67,
    "order_number": "DOH-261221-1015",
    "table_number": 6,
    "order_type": "dine_in",
    "customer_name": "Manpreet",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 1108,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 55.4,
    "grand_total": 1163.4,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "card",
    "payment_ref": "",
    "created_at": "2026-12-21 09:09:17",
    "updated_at": "2026-12-21 09:09:17",
    "items": [
      {
        "id": 199,
        "order_id": 67,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 2,
        "line_total": 598,
        "notes": "",
        "addons": []
      },
      {
        "id": 200,
        "order_id": 67,
        "menu_item_id": 130,
        "name": "Paneer Salad",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 130,
        "quantity": 1,
        "line_total": 130,
        "notes": "",
        "addons": []
      },
      {
        "id": 201,
        "order_id": 67,
        "menu_item_id": 89,
        "name": "Cold Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 90,
        "quantity": 2,
        "line_total": 180,
        "notes": "",
        "addons": []
      },
      {
        "id": 202,
        "order_id": 67,
        "menu_item_id": 104,
        "name": "Slice of Punjab",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 200,
        "quantity": 1,
        "line_total": 200,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 68,
    "order_number": "DOH-261221-1016",
    "table_number": 7,
    "order_type": "dine_in",
    "customer_name": "Ishaan",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 397,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 19.85,
    "grand_total": 416.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-21 06:49:17",
    "updated_at": "2026-12-21 06:49:17",
    "items": [
      {
        "id": 203,
        "order_id": 68,
        "menu_item_id": 90,
        "name": "Solo Melt",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 109,
        "quantity": 2,
        "line_total": 218,
        "notes": "",
        "addons": []
      },
      {
        "id": 204,
        "order_id": 68,
        "menu_item_id": 98,
        "name": "Paneer Palette",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 179,
        "quantity": 1,
        "line_total": 179,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 69,
    "order_number": "DOH-261220-1017",
    "table_number": 7,
    "order_type": "dine_in",
    "customer_name": "Ishaan",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 490,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 24.5,
    "grand_total": 514.5,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-20 09:09:17",
    "updated_at": "2026-12-20 09:09:17",
    "items": [
      {
        "id": 205,
        "order_id": 69,
        "menu_item_id": 87,
        "name": "Hot Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 50,
        "quantity": 1,
        "line_total": 50,
        "notes": "",
        "addons": []
      },
      {
        "id": 206,
        "order_id": 69,
        "menu_item_id": 109,
        "name": "Paneer Makhani Zaika",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 220,
        "quantity": 2,
        "line_total": 440,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 70,
    "order_number": "DOH-261220-1018",
    "table_number": 8,
    "order_type": "dine_in",
    "customer_name": "Sukhman",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 359,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 17.95,
    "grand_total": 376.95,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI113158",
    "created_at": "2026-12-20 06:49:17",
    "updated_at": "2026-12-20 06:49:17",
    "items": [
      {
        "id": 207,
        "order_id": 70,
        "menu_item_id": 112,
        "name": "Aloo Tikki",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 40,
        "quantity": 1,
        "line_total": 40,
        "notes": "",
        "addons": []
      },
      {
        "id": 208,
        "order_id": 70,
        "menu_item_id": 121,
        "name": "Cheese Corn Sandwich",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 100,
        "quantity": 2,
        "line_total": 200,
        "notes": "",
        "addons": []
      },
      {
        "id": 209,
        "order_id": 70,
        "menu_item_id": 135,
        "name": "Mix Pasta",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 1,
        "line_total": 119,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 71,
    "order_number": "DOH-261220-1019",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Diya",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 619,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 30.95,
    "grand_total": 649.95,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI113889",
    "created_at": "2026-12-20 04:29:17",
    "updated_at": "2026-12-20 04:29:17",
    "items": [
      {
        "id": 210,
        "order_id": 71,
        "menu_item_id": 140,
        "name": "Cheese Maggi",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 70,
        "quantity": 1,
        "line_total": 70,
        "notes": "",
        "addons": []
      },
      {
        "id": 211,
        "order_id": 71,
        "menu_item_id": 146,
        "name": "Cheese Fries",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 126,
        "quantity": 2,
        "line_total": 252,
        "notes": "",
        "addons": []
      },
      {
        "id": 212,
        "order_id": 71,
        "menu_item_id": 158,
        "name": "Chocolate",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 1,
        "line_total": 99,
        "notes": "",
        "addons": []
      },
      {
        "id": 213,
        "order_id": 71,
        "menu_item_id": 164,
        "name": "Blue Lagoon",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 72,
    "order_number": "DOH-261219-1020",
    "table_number": 8,
    "order_type": "dine_in",
    "customer_name": "Sukhman",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 667,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 33.35,
    "grand_total": 700.35,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI114620",
    "created_at": "2026-12-19 09:09:17",
    "updated_at": "2026-12-19 09:09:17",
    "items": [
      {
        "id": 214,
        "order_id": 72,
        "menu_item_id": 98,
        "name": "Paneer Palette",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 179,
        "quantity": 2,
        "line_total": 358,
        "notes": "",
        "addons": []
      },
      {
        "id": 215,
        "order_id": 72,
        "menu_item_id": 116,
        "name": "Paneer Burger",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 89,
        "quantity": 1,
        "line_total": 89,
        "notes": "",
        "addons": []
      },
      {
        "id": 216,
        "order_id": 72,
        "menu_item_id": 127,
        "name": "Paneer Wrap",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 2,
        "line_total": 220,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 73,
    "order_number": "DOH-261219-1021",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Diya",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 637,
    "discount_pct": 5,
    "discount_amount": 31.85,
    "tax_rate": 5,
    "tax_amount": 30.26,
    "grand_total": 635.41,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI115351",
    "created_at": "2026-12-19 06:49:17",
    "updated_at": "2026-12-19 06:49:17",
    "items": [
      {
        "id": 217,
        "order_id": 73,
        "menu_item_id": 133,
        "name": "White Sauce",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 218,
        "order_id": 73,
        "menu_item_id": 142,
        "name": "Loaded Nachos",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 120,
        "quantity": 1,
        "line_total": 120,
        "notes": "",
        "addons": []
      },
      {
        "id": 219,
        "order_id": 73,
        "menu_item_id": 148,
        "name": "Stuffed Garlic Bread",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 2,
        "line_total": 220,
        "notes": "",
        "addons": []
      },
      {
        "id": 220,
        "order_id": 73,
        "menu_item_id": 160,
        "name": "Oreo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 1,
        "line_total": 99,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 74,
    "order_number": "DOH-261218-1022",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Diya",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 577,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 28.85,
    "grand_total": 605.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI116082",
    "created_at": "2026-12-18 09:09:17",
    "updated_at": "2026-12-18 09:09:17",
    "items": [
      {
        "id": 221,
        "order_id": 74,
        "menu_item_id": 121,
        "name": "Cheese Corn Sandwich",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 100,
        "quantity": 1,
        "line_total": 100,
        "notes": "",
        "addons": []
      },
      {
        "id": 222,
        "order_id": 74,
        "menu_item_id": 135,
        "name": "Mix Pasta",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 2,
        "line_total": 238,
        "notes": "",
        "addons": []
      },
      {
        "id": 223,
        "order_id": 74,
        "menu_item_id": 145,
        "name": "Peri Peri Fries",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 1,
        "line_total": 119,
        "notes": "",
        "addons": []
      },
      {
        "id": 224,
        "order_id": 74,
        "menu_item_id": 153,
        "name": "Choco Lava",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 60,
        "quantity": 2,
        "line_total": 120,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 75,
    "order_number": "DOH-261217-1023",
    "table_number": 10,
    "order_type": "dine_in",
    "customer_name": "Kabir",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 350,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 17.5,
    "grand_total": 367.5,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-17 09:09:17",
    "updated_at": "2026-12-17 09:09:17",
    "items": [
      {
        "id": 225,
        "order_id": 75,
        "menu_item_id": 142,
        "name": "Loaded Nachos",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 120,
        "quantity": 2,
        "line_total": 240,
        "notes": "",
        "addons": []
      },
      {
        "id": 226,
        "order_id": 75,
        "menu_item_id": 148,
        "name": "Stuffed Garlic Bread",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 1,
        "line_total": 110,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 76,
    "order_number": "DOH-261217-1024",
    "table_number": 1,
    "order_type": "dine_in",
    "customer_name": "Ananya",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 757,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 37.85,
    "grand_total": 794.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "card",
    "payment_ref": "",
    "created_at": "2026-12-17 06:49:17",
    "updated_at": "2026-12-17 06:49:17",
    "items": [
      {
        "id": 227,
        "order_id": 76,
        "menu_item_id": 161,
        "name": "Mint",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 228,
        "order_id": 76,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 1,
        "line_total": 299,
        "notes": "",
        "addons": []
      },
      {
        "id": 229,
        "order_id": 76,
        "menu_item_id": 130,
        "name": "Paneer Salad",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 130,
        "quantity": 2,
        "line_total": 260,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 77,
    "order_number": "DOH-261216-1025",
    "table_number": 1,
    "order_type": "dine_in",
    "customer_name": "Ananya",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 788,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 39.4,
    "grand_total": 827.4,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "card",
    "payment_ref": "",
    "created_at": "2026-12-16 09:09:17",
    "updated_at": "2026-12-16 09:09:17",
    "items": [
      {
        "id": 230,
        "order_id": 77,
        "menu_item_id": 158,
        "name": "Chocolate",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 1,
        "line_total": 99,
        "notes": "",
        "addons": []
      },
      {
        "id": 231,
        "order_id": 77,
        "menu_item_id": 164,
        "name": "Blue Lagoon",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 232,
        "order_id": 77,
        "menu_item_id": 85,
        "name": "Friends Squad Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 491,
        "quantity": 1,
        "line_total": 491,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 78,
    "order_number": "DOH-261215-1026",
    "table_number": 2,
    "order_type": "dine_in",
    "customer_name": "Gaurav",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 1108,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 55.4,
    "grand_total": 1163.4,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI119006",
    "created_at": "2026-12-15 09:09:17",
    "updated_at": "2026-12-15 09:09:17",
    "items": [
      {
        "id": 233,
        "order_id": 78,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 2,
        "line_total": 598,
        "notes": "",
        "addons": []
      },
      {
        "id": 234,
        "order_id": 78,
        "menu_item_id": 130,
        "name": "Paneer Salad",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 130,
        "quantity": 1,
        "line_total": 130,
        "notes": "",
        "addons": []
      },
      {
        "id": 235,
        "order_id": 78,
        "menu_item_id": 89,
        "name": "Cold Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 90,
        "quantity": 2,
        "line_total": 180,
        "notes": "",
        "addons": []
      },
      {
        "id": 236,
        "order_id": 78,
        "menu_item_id": 104,
        "name": "Slice of Punjab",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 200,
        "quantity": 1,
        "line_total": 200,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 79,
    "order_number": "DOH-261214-1027",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Harman",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 490,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 24.5,
    "grand_total": 514.5,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-14 09:09:17",
    "updated_at": "2026-12-14 09:09:17",
    "items": [
      {
        "id": 237,
        "order_id": 79,
        "menu_item_id": 87,
        "name": "Hot Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 50,
        "quantity": 1,
        "line_total": 50,
        "notes": "",
        "addons": []
      },
      {
        "id": 238,
        "order_id": 79,
        "menu_item_id": 109,
        "name": "Paneer Makhani Zaika",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 220,
        "quantity": 2,
        "line_total": 440,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 80,
    "order_number": "DOH-261214-1028",
    "table_number": 4,
    "order_type": "dine_in",
    "customer_name": "Jaspreet",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 359,
    "discount_pct": 5,
    "discount_amount": 17.95,
    "tax_rate": 5,
    "tax_amount": 17.05,
    "grand_total": 358.1,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI120468",
    "created_at": "2026-12-14 06:49:17",
    "updated_at": "2026-12-14 06:49:17",
    "items": [
      {
        "id": 239,
        "order_id": 80,
        "menu_item_id": 112,
        "name": "Aloo Tikki",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 40,
        "quantity": 1,
        "line_total": 40,
        "notes": "",
        "addons": []
      },
      {
        "id": 240,
        "order_id": 80,
        "menu_item_id": 121,
        "name": "Cheese Corn Sandwich",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 100,
        "quantity": 2,
        "line_total": 200,
        "notes": "",
        "addons": []
      },
      {
        "id": 241,
        "order_id": 80,
        "menu_item_id": 135,
        "name": "Mix Pasta",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 1,
        "line_total": 119,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 81,
    "order_number": "DOH-261213-1029",
    "table_number": 4,
    "order_type": "dine_in",
    "customer_name": "Jaspreet",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 667,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 33.35,
    "grand_total": 700.35,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI121199",
    "created_at": "2026-12-13 09:09:17",
    "updated_at": "2026-12-13 09:09:17",
    "items": [
      {
        "id": 242,
        "order_id": 81,
        "menu_item_id": 98,
        "name": "Paneer Palette",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 179,
        "quantity": 2,
        "line_total": 358,
        "notes": "",
        "addons": []
      },
      {
        "id": 243,
        "order_id": 81,
        "menu_item_id": 116,
        "name": "Paneer Burger",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 89,
        "quantity": 1,
        "line_total": 89,
        "notes": "",
        "addons": []
      },
      {
        "id": 244,
        "order_id": 81,
        "menu_item_id": 127,
        "name": "Paneer Wrap",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 2,
        "line_total": 220,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 82,
    "order_number": "DOH-261212-1030",
    "table_number": 5,
    "order_type": "dine_in",
    "customer_name": "Mehak",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 577,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 28.85,
    "grand_total": 605.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI121930",
    "created_at": "2026-12-12 09:09:17",
    "updated_at": "2026-12-12 09:09:17",
    "items": [
      {
        "id": 245,
        "order_id": 82,
        "menu_item_id": 121,
        "name": "Cheese Corn Sandwich",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 100,
        "quantity": 1,
        "line_total": 100,
        "notes": "",
        "addons": []
      },
      {
        "id": 246,
        "order_id": 82,
        "menu_item_id": 135,
        "name": "Mix Pasta",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 2,
        "line_total": 238,
        "notes": "",
        "addons": []
      },
      {
        "id": 247,
        "order_id": 82,
        "menu_item_id": 145,
        "name": "Peri Peri Fries",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 1,
        "line_total": 119,
        "notes": "",
        "addons": []
      },
      {
        "id": 248,
        "order_id": 82,
        "menu_item_id": 153,
        "name": "Choco Lava",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 60,
        "quantity": 2,
        "line_total": 120,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 83,
    "order_number": "DOH-261211-1031",
    "table_number": 6,
    "order_type": "dine_in",
    "customer_name": "Rohan",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 350,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 17.5,
    "grand_total": 367.5,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-11 09:09:17",
    "updated_at": "2026-12-11 09:09:17",
    "items": [
      {
        "id": 249,
        "order_id": 83,
        "menu_item_id": 142,
        "name": "Loaded Nachos",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 120,
        "quantity": 2,
        "line_total": 240,
        "notes": "",
        "addons": []
      },
      {
        "id": 250,
        "order_id": 83,
        "menu_item_id": 148,
        "name": "Stuffed Garlic Bread",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 1,
        "line_total": 110,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 84,
    "order_number": "DOH-261211-1032",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Tanvi",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 757,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 37.85,
    "grand_total": 794.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI123392",
    "created_at": "2026-12-11 06:49:17",
    "updated_at": "2026-12-11 06:49:17",
    "items": [
      {
        "id": 251,
        "order_id": 84,
        "menu_item_id": 161,
        "name": "Mint",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 252,
        "order_id": 84,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 1,
        "line_total": 299,
        "notes": "",
        "addons": []
      },
      {
        "id": 253,
        "order_id": 84,
        "menu_item_id": 130,
        "name": "Paneer Salad",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 130,
        "quantity": 2,
        "line_total": 260,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 85,
    "order_number": "DOH-261210-1033",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Tanvi",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 788,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 39.4,
    "grand_total": 827.4,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI124123",
    "created_at": "2026-12-10 09:09:17",
    "updated_at": "2026-12-10 09:09:17",
    "items": [
      {
        "id": 254,
        "order_id": 85,
        "menu_item_id": 158,
        "name": "Chocolate",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 1,
        "line_total": 99,
        "notes": "",
        "addons": []
      },
      {
        "id": 255,
        "order_id": 85,
        "menu_item_id": 164,
        "name": "Blue Lagoon",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 256,
        "order_id": 85,
        "menu_item_id": 85,
        "name": "Friends Squad Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 491,
        "quantity": 1,
        "line_total": 491,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 86,
    "order_number": "DOH-261209-1034",
    "table_number": 8,
    "order_type": "dine_in",
    "customer_name": "Manpreet",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 1108,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 55.4,
    "grand_total": 1163.4,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI124854",
    "created_at": "2026-12-09 09:09:17",
    "updated_at": "2026-12-09 09:09:17",
    "items": [
      {
        "id": 257,
        "order_id": 86,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 2,
        "line_total": 598,
        "notes": "",
        "addons": []
      },
      {
        "id": 258,
        "order_id": 86,
        "menu_item_id": 130,
        "name": "Paneer Salad",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 130,
        "quantity": 1,
        "line_total": 130,
        "notes": "",
        "addons": []
      },
      {
        "id": 259,
        "order_id": 86,
        "menu_item_id": 89,
        "name": "Cold Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 90,
        "quantity": 2,
        "line_total": 180,
        "notes": "",
        "addons": []
      },
      {
        "id": 260,
        "order_id": 86,
        "menu_item_id": 104,
        "name": "Slice of Punjab",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 200,
        "quantity": 1,
        "line_total": 200,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 87,
    "order_number": "DOH-261208-1035",
    "table_number": 9,
    "order_type": "dine_in",
    "customer_name": "Ishaan",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 490,
    "discount_pct": 5,
    "discount_amount": 24.5,
    "tax_rate": 5,
    "tax_amount": 23.28,
    "grand_total": 488.78,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-08 09:09:17",
    "updated_at": "2026-12-08 09:09:17",
    "items": [
      {
        "id": 261,
        "order_id": 87,
        "menu_item_id": 87,
        "name": "Hot Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 50,
        "quantity": 1,
        "line_total": 50,
        "notes": "",
        "addons": []
      },
      {
        "id": 262,
        "order_id": 87,
        "menu_item_id": 109,
        "name": "Paneer Makhani Zaika",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 220,
        "quantity": 2,
        "line_total": 440,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 88,
    "order_number": "DOH-261208-1036",
    "table_number": 10,
    "order_type": "dine_in",
    "customer_name": "Sukhman",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 359,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 17.95,
    "grand_total": 376.95,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI126316",
    "created_at": "2026-12-08 06:49:17",
    "updated_at": "2026-12-08 06:49:17",
    "items": [
      {
        "id": 263,
        "order_id": 88,
        "menu_item_id": 112,
        "name": "Aloo Tikki",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 40,
        "quantity": 1,
        "line_total": 40,
        "notes": "",
        "addons": []
      },
      {
        "id": 264,
        "order_id": 88,
        "menu_item_id": 121,
        "name": "Cheese Corn Sandwich",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 100,
        "quantity": 2,
        "line_total": 200,
        "notes": "",
        "addons": []
      },
      {
        "id": 265,
        "order_id": 88,
        "menu_item_id": 135,
        "name": "Mix Pasta",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 1,
        "line_total": 119,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 89,
    "order_number": "DOH-261207-1037",
    "table_number": 10,
    "order_type": "dine_in",
    "customer_name": "Sukhman",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 667,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 33.35,
    "grand_total": 700.35,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI127047",
    "created_at": "2026-12-07 09:09:17",
    "updated_at": "2026-12-07 09:09:17",
    "items": [
      {
        "id": 266,
        "order_id": 89,
        "menu_item_id": 98,
        "name": "Paneer Palette",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 179,
        "quantity": 2,
        "line_total": 358,
        "notes": "",
        "addons": []
      },
      {
        "id": 267,
        "order_id": 89,
        "menu_item_id": 116,
        "name": "Paneer Burger",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 89,
        "quantity": 1,
        "line_total": 89,
        "notes": "",
        "addons": []
      },
      {
        "id": 268,
        "order_id": 89,
        "menu_item_id": 127,
        "name": "Paneer Wrap",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 2,
        "line_total": 220,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 90,
    "order_number": "DOH-261206-1038",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Diya",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 577,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 28.85,
    "grand_total": 605.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "card",
    "payment_ref": "",
    "created_at": "2026-12-06 09:09:17",
    "updated_at": "2026-12-06 09:09:17",
    "items": [
      {
        "id": 269,
        "order_id": 90,
        "menu_item_id": 121,
        "name": "Cheese Corn Sandwich",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 100,
        "quantity": 1,
        "line_total": 100,
        "notes": "",
        "addons": []
      },
      {
        "id": 270,
        "order_id": 90,
        "menu_item_id": 135,
        "name": "Mix Pasta",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 2,
        "line_total": 238,
        "notes": "",
        "addons": []
      },
      {
        "id": 271,
        "order_id": 90,
        "menu_item_id": 145,
        "name": "Peri Peri Fries",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 1,
        "line_total": 119,
        "notes": "",
        "addons": []
      },
      {
        "id": 272,
        "order_id": 90,
        "menu_item_id": 153,
        "name": "Choco Lava",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 60,
        "quantity": 2,
        "line_total": 120,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 91,
    "order_number": "DOH-261205-1039",
    "table_number": 2,
    "order_type": "dine_in",
    "customer_name": "Kabir",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 350,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 17.5,
    "grand_total": 367.5,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-05 09:09:17",
    "updated_at": "2026-12-05 09:09:17",
    "items": [
      {
        "id": 273,
        "order_id": 91,
        "menu_item_id": 142,
        "name": "Loaded Nachos",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 120,
        "quantity": 2,
        "line_total": 240,
        "notes": "",
        "addons": []
      },
      {
        "id": 274,
        "order_id": 91,
        "menu_item_id": 148,
        "name": "Stuffed Garlic Bread",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 1,
        "line_total": 110,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 92,
    "order_number": "DOH-261205-1040",
    "table_number": 3,
    "order_type": "dine_in",
    "customer_name": "Ananya",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 757,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 37.85,
    "grand_total": 794.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI129240",
    "created_at": "2026-12-05 06:49:17",
    "updated_at": "2026-12-05 06:49:17",
    "items": [
      {
        "id": 275,
        "order_id": 92,
        "menu_item_id": 161,
        "name": "Mint",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 276,
        "order_id": 92,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 1,
        "line_total": 299,
        "notes": "",
        "addons": []
      },
      {
        "id": 277,
        "order_id": 92,
        "menu_item_id": 130,
        "name": "Paneer Salad",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 130,
        "quantity": 2,
        "line_total": 260,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 93,
    "order_number": "DOH-261204-1041",
    "table_number": 3,
    "order_type": "dine_in",
    "customer_name": "Ananya",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 788,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 39.4,
    "grand_total": 827.4,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI129971",
    "created_at": "2026-12-04 09:09:17",
    "updated_at": "2026-12-04 09:09:17",
    "items": [
      {
        "id": 278,
        "order_id": 93,
        "menu_item_id": 158,
        "name": "Chocolate",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 1,
        "line_total": 99,
        "notes": "",
        "addons": []
      },
      {
        "id": 279,
        "order_id": 93,
        "menu_item_id": 164,
        "name": "Blue Lagoon",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 280,
        "order_id": 93,
        "menu_item_id": 85,
        "name": "Friends Squad Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 491,
        "quantity": 1,
        "line_total": 491,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 94,
    "order_number": "DOH-261203-1042",
    "table_number": 4,
    "order_type": "dine_in",
    "customer_name": "Gaurav",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 1108,
    "discount_pct": 5,
    "discount_amount": 55.4,
    "tax_rate": 5,
    "tax_amount": 52.63,
    "grand_total": 1105.23,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI130702",
    "created_at": "2026-12-03 09:09:17",
    "updated_at": "2026-12-03 09:09:17",
    "items": [
      {
        "id": 281,
        "order_id": 94,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 2,
        "line_total": 598,
        "notes": "",
        "addons": []
      },
      {
        "id": 282,
        "order_id": 94,
        "menu_item_id": 130,
        "name": "Paneer Salad",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 130,
        "quantity": 1,
        "line_total": 130,
        "notes": "",
        "addons": []
      },
      {
        "id": 283,
        "order_id": 94,
        "menu_item_id": 89,
        "name": "Cold Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 90,
        "quantity": 2,
        "line_total": 180,
        "notes": "",
        "addons": []
      },
      {
        "id": 284,
        "order_id": 94,
        "menu_item_id": 104,
        "name": "Slice of Punjab",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 200,
        "quantity": 1,
        "line_total": 200,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 95,
    "order_number": "DOH-261202-1043",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Harman",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 490,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 24.5,
    "grand_total": 514.5,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-12-02 09:09:17",
    "updated_at": "2026-12-02 09:09:17",
    "items": [
      {
        "id": 285,
        "order_id": 95,
        "menu_item_id": 87,
        "name": "Hot Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 50,
        "quantity": 1,
        "line_total": 50,
        "notes": "",
        "addons": []
      },
      {
        "id": 286,
        "order_id": 95,
        "menu_item_id": 109,
        "name": "Paneer Makhani Zaika",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 220,
        "quantity": 2,
        "line_total": 440,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 96,
    "order_number": "DOH-261202-1044",
    "table_number": 6,
    "order_type": "dine_in",
    "customer_name": "Jaspreet",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 359,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 17.95,
    "grand_total": 376.95,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "card",
    "payment_ref": "",
    "created_at": "2026-12-02 06:49:17",
    "updated_at": "2026-12-02 06:49:17",
    "items": [
      {
        "id": 287,
        "order_id": 96,
        "menu_item_id": 112,
        "name": "Aloo Tikki",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 40,
        "quantity": 1,
        "line_total": 40,
        "notes": "",
        "addons": []
      },
      {
        "id": 288,
        "order_id": 96,
        "menu_item_id": 121,
        "name": "Cheese Corn Sandwich",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 100,
        "quantity": 2,
        "line_total": 200,
        "notes": "",
        "addons": []
      },
      {
        "id": 289,
        "order_id": 96,
        "menu_item_id": 135,
        "name": "Mix Pasta",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 1,
        "line_total": 119,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 97,
    "order_number": "DOH-261201-1045",
    "table_number": 6,
    "order_type": "dine_in",
    "customer_name": "Jaspreet",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 667,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 33.35,
    "grand_total": 700.35,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "card",
    "payment_ref": "",
    "created_at": "2026-12-01 09:09:17",
    "updated_at": "2026-12-01 09:09:17",
    "items": [
      {
        "id": 290,
        "order_id": 97,
        "menu_item_id": 98,
        "name": "Paneer Palette",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 179,
        "quantity": 2,
        "line_total": 358,
        "notes": "",
        "addons": []
      },
      {
        "id": 291,
        "order_id": 97,
        "menu_item_id": 116,
        "name": "Paneer Burger",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 89,
        "quantity": 1,
        "line_total": 89,
        "notes": "",
        "addons": []
      },
      {
        "id": 292,
        "order_id": 97,
        "menu_item_id": 127,
        "name": "Paneer Wrap",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 2,
        "line_total": 220,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 98,
    "order_number": "DOH-261130-1046",
    "table_number": 7,
    "order_type": "dine_in",
    "customer_name": "Mehak",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 577,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 28.85,
    "grand_total": 605.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI133626",
    "created_at": "2026-11-30 09:09:17",
    "updated_at": "2026-11-30 09:09:17",
    "items": [
      {
        "id": 293,
        "order_id": 98,
        "menu_item_id": 121,
        "name": "Cheese Corn Sandwich",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 100,
        "quantity": 1,
        "line_total": 100,
        "notes": "",
        "addons": []
      },
      {
        "id": 294,
        "order_id": 98,
        "menu_item_id": 135,
        "name": "Mix Pasta",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 2,
        "line_total": 238,
        "notes": "",
        "addons": []
      },
      {
        "id": 295,
        "order_id": 98,
        "menu_item_id": 145,
        "name": "Peri Peri Fries",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 119,
        "quantity": 1,
        "line_total": 119,
        "notes": "",
        "addons": []
      },
      {
        "id": 296,
        "order_id": 98,
        "menu_item_id": 153,
        "name": "Choco Lava",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 60,
        "quantity": 2,
        "line_total": 120,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 99,
    "order_number": "DOH-261129-1047",
    "table_number": 8,
    "order_type": "dine_in",
    "customer_name": "Rohan",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 350,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 17.5,
    "grand_total": 367.5,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "",
    "created_at": "2026-11-29 09:09:17",
    "updated_at": "2026-11-29 09:09:17",
    "items": [
      {
        "id": 297,
        "order_id": 99,
        "menu_item_id": 142,
        "name": "Loaded Nachos",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 120,
        "quantity": 2,
        "line_total": 240,
        "notes": "",
        "addons": []
      },
      {
        "id": 298,
        "order_id": 99,
        "menu_item_id": 148,
        "name": "Stuffed Garlic Bread",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 110,
        "quantity": 1,
        "line_total": 110,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 100,
    "order_number": "DOH-261129-1048",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Tanvi",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 757,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 37.85,
    "grand_total": 794.85,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI135088",
    "created_at": "2026-11-29 06:49:17",
    "updated_at": "2026-11-29 06:49:17",
    "items": [
      {
        "id": 299,
        "order_id": 100,
        "menu_item_id": 161,
        "name": "Mint",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 300,
        "order_id": 100,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 1,
        "line_total": 299,
        "notes": "",
        "addons": []
      },
      {
        "id": 301,
        "order_id": 100,
        "menu_item_id": 130,
        "name": "Paneer Salad",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 130,
        "quantity": 2,
        "line_total": 260,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 101,
    "order_number": "DOH-261128-1049",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "Tanvi",
    "customer_phone": "",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 788,
    "discount_pct": 5,
    "discount_amount": 39.4,
    "tax_rate": 5,
    "tax_amount": 37.43,
    "grand_total": 786.03,
    "status": "served",
    "payment_status": "paid",
    "payment_method": "upi",
    "payment_ref": "UPI135819",
    "created_at": "2026-11-28 09:09:17",
    "updated_at": "2026-11-28 09:09:17",
    "items": [
      {
        "id": 302,
        "order_id": 101,
        "menu_item_id": 158,
        "name": "Chocolate",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 1,
        "line_total": 99,
        "notes": "",
        "addons": []
      },
      {
        "id": 303,
        "order_id": 101,
        "menu_item_id": 164,
        "name": "Blue Lagoon",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 99,
        "quantity": 2,
        "line_total": 198,
        "notes": "",
        "addons": []
      },
      {
        "id": 304,
        "order_id": 101,
        "menu_item_id": 85,
        "name": "Friends Squad Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 491,
        "quantity": 1,
        "line_total": 491,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 102,
    "order_number": "DOH-261226-9984",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "harry",
    "customer_phone": "9465952686",
    "delivery_address": "",
    "special_instructions": "ds",
    "subtotal": 170,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 8.5,
    "grand_total": 178.5,
    "status": "new",
    "payment_status": "pending",
    "payment_method": "upi",
    "payment_ref": "",
    "created_at": "2026-12-26 17:42:41",
    "updated_at": "2026-12-26 17:42:41",
    "items": [
      {
        "id": 305,
        "order_id": 102,
        "menu_item_id": 88,
        "name": "Black Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 30,
        "quantity": 1,
        "line_total": 30,
        "notes": "",
        "addons": []
      },
      {
        "id": 306,
        "order_id": 102,
        "menu_item_id": 87,
        "name": "Hot Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 50,
        "quantity": 1,
        "line_total": 50,
        "notes": "",
        "addons": []
      },
      {
        "id": 307,
        "order_id": 102,
        "menu_item_id": 89,
        "name": "Cold Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 90,
        "quantity": 1,
        "line_total": 90,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 103,
    "order_number": "DOH-261226-4271",
    "table_number": null,
    "order_type": "takeaway",
    "customer_name": "harry",
    "customer_phone": "9465952686",
    "delivery_address": "",
    "special_instructions": "",
    "subtotal": 390,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 19.5,
    "grand_total": 409.5,
    "status": "new",
    "payment_status": "pending",
    "payment_method": "upi",
    "payment_ref": "",
    "created_at": "2026-12-26 17:45:21",
    "updated_at": "2026-12-26 17:45:21",
    "items": [
      {
        "id": 308,
        "order_id": 103,
        "menu_item_id": 83,
        "name": "Solo Saver Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 91,
        "quantity": 1,
        "line_total": 91,
        "notes": "",
        "addons": []
      },
      {
        "id": 309,
        "order_id": 103,
        "menu_item_id": 84,
        "name": "Duo Feast Combo",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 299,
        "quantity": 1,
        "line_total": 299,
        "notes": "",
        "addons": []
      }
    ]
  },
  {
    "id": 104,
    "order_number": "DOH-261226-5137",
    "table_number": null,
    "order_type": "delivery",
    "customer_name": "5",
    "customer_phone": "9465952686",
    "delivery_address": "ctrh",
    "special_instructions": "td",
    "subtotal": 170,
    "discount_pct": 0,
    "discount_amount": 0,
    "tax_rate": 5,
    "tax_amount": 8.5,
    "grand_total": 178.5,
    "status": "new",
    "payment_status": "paid",
    "payment_method": "cash",
    "payment_ref": "UPI-496307",
    "created_at": "2026-12-26 17:47:50",
    "updated_at": "2026-12-26 17:48:16",
    "items": [
      {
        "id": 310,
        "order_id": 104,
        "menu_item_id": 87,
        "name": "Hot Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 50,
        "quantity": 1,
        "line_total": 50,
        "notes": "",
        "addons": []
      },
      {
        "id": 311,
        "order_id": 104,
        "menu_item_id": 88,
        "name": "Black Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 30,
        "quantity": 1,
        "line_total": 30,
        "notes": "",
        "addons": []
      },
      {
        "id": 312,
        "order_id": 104,
        "menu_item_id": 89,
        "name": "Cold Coffee",
        "variant_label": "",
        "addons_json": "[]",
        "unit_price": 90,
        "quantity": 1,
        "line_total": 90,
        "notes": "",
        "addons": []
      }
    ]
  }
];
