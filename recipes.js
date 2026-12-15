const RECIPES = [
  {
    id: 1,
    name: "Chicken Tikka Masala",
    tags: ["high-protein", "comfort"],
    time: 45,
    costPerServing: 3.80,
    protein: 32, carbs: 42, fat: 18,
    ingredients: [
      { name: "Chicken thighs", amount: "1.5 lb", category: "Protein" },
      { name: "Plain yogurt", amount: "1 cup", category: "Dairy" },
      { name: "Tomato sauce", amount: "2 cans", category: "Pantry" },
      { name: "Basmati rice", amount: "1.5 cups", category: "Pantry" },
      { name: "Onion", amount: "1 large", category: "Produce" },
      { name: "Garlic & ginger", amount: "as needed", category: "Produce" },
      { name: "Tikka spices", amount: "2 tbsp", category: "Pantry" }
    ],
    instructions: "Marinate chicken in yogurt and spices. Sear, then simmer in tomato sauce. Serve over rice."
  },
  {
    id: 2,
    name: "Sticky Gochujang Chicken",
    tags: ["high-protein", "quick"],
    time: 30,
    costPerServing: 3.20,
    protein: 34, carbs: 38, fat: 14,
    ingredients: [
      { name: "Chicken thighs", amount: "1.5 lb", category: "Protein" },
      { name: "Gochujang", amount: "3 tbsp", category: "Pantry" },
      { name: "Rice", amount: "1.5 cups", category: "Pantry" },
      { name: "Broccoli", amount: "1 head", category: "Produce" },
      { name: "Soy sauce", amount: "2 tbsp", category: "Pantry" },
      { name: "Honey", amount: "1 tbsp", category: "Pantry" }
    ],
    instructions: "Mix sauce, coat chicken, bake or pan-sear. Steam broccoli. Serve with rice."
  },
  {
    id: 3,
    name: "Halloumi Shakshuka",
    tags: ["vegetarian", "quick"],
    time: 25,
    costPerServing: 3.50,
    protein: 22, carbs: 18, fat: 28,
    ingredients: [
      { name: "Halloumi cheese", amount: "8 oz", category: "Dairy" },
      { name: "Eggs", amount: "4", category: "Dairy" },
      { name: "Canned tomatoes", amount: "1 can", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Onion", amount: "1", category: "Produce" },
      { name: "Pita or bread", amount: "4 pieces", category: "Pantry" }
    ],
    instructions: "Sauté peppers and onion, add tomatoes. Nest eggs and halloumi, cover until eggs set."
  },
  {
    id: 4,
    name: "Prawn Saganaki",
    tags: ["high-protein", "quick"],
    time: 25,
    costPerServing: 4.50,
    protein: 28, carbs: 12, fat: 22,
    ingredients: [
      { name: "Large shrimp", amount: "1 lb", category: "Protein" },
      { name: "Feta cheese", amount: "6 oz", category: "Dairy" },
      { name: "Canned tomatoes", amount: "1 can", category: "Pantry" },
      { name: "Garlic", amount: "4 cloves", category: "Produce" },
      { name: "Olive oil", amount: "3 tbsp", category: "Pantry" },
      { name: "Crusty bread", amount: "1 loaf", category: "Pantry" }
    ],
    instructions: "Sauté shrimp and garlic. Add tomatoes, top with feta, bake briefly. Serve with bread."
  },
  {
    id: 5,
    name: "Peanut Tofu Noodles",
    tags: ["vegan", "quick", "budget"],
    time: 25,
    costPerServing: 2.40,
    protein: 18, carbs: 52, fat: 16,
    ingredients: [
      { name: "Firm tofu", amount: "14 oz", category: "Protein" },
      { name: "Rice noodles", amount: "8 oz", category: "Pantry" },
      { name: "Peanut butter", amount: "1/3 cup", category: "Pantry" },
      { name: "Soy sauce", amount: "3 tbsp", category: "Pantry" },
      { name: "Lime", amount: "1", category: "Produce" },
      { name: "Frozen vegetables", amount: "2 cups", category: "Produce" }
    ],
    instructions: "Cook noodles. Stir-fry tofu. Mix peanut sauce. Toss everything together."
  },
  {
    id: 6,
    name: "Beef & Broccoli Stir-Fry",
    tags: ["high-protein", "quick"],
    time: 30,
    costPerServing: 3.90,
    protein: 30, carbs: 36, fat: 14,
    ingredients: [
      { name: "Flank steak", amount: "1 lb", category: "Protein" },
      { name: "Broccoli", amount: "2 heads", category: "Produce" },
      { name: "Rice", amount: "1.5 cups", category: "Pantry" },
      { name: "Soy sauce", amount: "3 tbsp", category: "Pantry" },
      { name: "Garlic", amount: "4 cloves", category: "Produce" },
      { name: "Sesame oil", amount: "1 tbsp", category: "Pantry" }
    ],
    instructions: "Slice beef thin, stir-fry quickly. Add broccoli and sauce. Serve over rice."
  },
  {
    id: 7,
    name: "Lamb Shawarma Bowls",
    tags: ["high-protein", "comfort"],
    time: 45,
    costPerServing: 4.20,
    protein: 28, carbs: 40, fat: 20,
    ingredients: [
      { name: "Ground lamb or beef", amount: "1 lb", category: "Protein" },
      { name: "Rice or couscous", amount: "1.5 cups", category: "Pantry" },
      { name: "Cucumber", amount: "1", category: "Produce" },
      { name: "Tomato", amount: "2", category: "Produce" },
      { name: "Yogurt", amount: "1 cup", category: "Dairy" },
      { name: "Shawarma spices", amount: "2 tbsp", category: "Pantry" }
    ],
    instructions: "Cook seasoned meat. Assemble bowls with rice, veggies, and yogurt sauce."
  },
  {
    id: 8,
    name: "Pesto Pasta",
    tags: ["vegetarian", "quick"],
    time: 20,
    costPerServing: 2.80,
    protein: 14, carbs: 62, fat: 22,
    ingredients: [
      { name: "Pasta", amount: "1 lb", category: "Pantry" },
      { name: "Basil pesto", amount: "1 jar", category: "Pantry" },
      { name: "Cherry tomatoes", amount: "1 pint", category: "Produce" },
      { name: "Parmesan", amount: "1/2 cup", category: "Dairy" },
      { name: "Pine nuts or walnuts", amount: "1/4 cup", category: "Pantry" }
    ],
    instructions: "Cook pasta. Toss with pesto, tomatoes, and cheese."
  },
  {
    id: 9,
    name: "Black Bean Burrito Bowls",
    tags: ["vegan", "budget", "high-protein"],
    time: 30,
    costPerServing: 2.10,
    protein: 16, carbs: 58, fat: 10,
    ingredients: [
      { name: "Black beans", amount: "2 cans", category: "Pantry" },
      { name: "Rice", amount: "1.5 cups", category: "Pantry" },
      { name: "Corn", amount: "1 cup", category: "Produce" },
      { name: "Avocado", amount: "2", category: "Produce" },
      { name: "Lime", amount: "2", category: "Produce" },
      { name: "Cumin & chili powder", amount: "1 tbsp each", category: "Pantry" }
    ],
    instructions: "Cook rice and season beans. Assemble bowls with toppings."
  },
  {
    id: 10,
    name: "Creamy Tuscan Chicken",
    tags: ["comfort", "high-protein"],
    time: 35,
    costPerServing: 3.60,
    protein: 30, carbs: 12, fat: 24,
    ingredients: [
      { name: "Chicken breasts", amount: "1.5 lb", category: "Protein" },
      { name: "Heavy cream", amount: "1 cup", category: "Dairy" },
      { name: "Spinach", amount: "5 oz", category: "Produce" },
      { name: "Sun-dried tomatoes", amount: "1/2 cup", category: "Pantry" },
      { name: "Garlic", amount: "4 cloves", category: "Produce" },
      { name: "Pasta or rice", amount: "for serving", category: "Pantry" }
    ],
    instructions: "Sear chicken. Make creamy sauce with spinach and tomatoes. Serve with pasta."
  },
  {
    id: 11,
    name: "Gambas al Ajillo",
    tags: ["quick", "high-protein"],
    time: 15,
    costPerServing: 4.80,
    protein: 26, carbs: 8, fat: 28,
    ingredients: [
      { name: "Shrimp", amount: "1 lb", category: "Protein" },
      { name: "Garlic", amount: "8 cloves", category: "Produce" },
      { name: "Olive oil", amount: "1/2 cup", category: "Pantry" },
      { name: "Chili flakes", amount: "1 tsp", category: "Pantry" },
      { name: "Crusty bread", amount: "1 loaf", category: "Pantry" },
      { name: "Lemon", amount: "1", category: "Produce" }
    ],
    instructions: "Sauté garlic and chili in oil. Add shrimp until pink. Serve with bread for dipping."
  },
  {
    id: 12,
    name: "Sri Lankan Dhal Curry",
    tags: ["vegan", "comfort", "budget"],
    time: 35,
    costPerServing: 1.90,
    protein: 14, carbs: 48, fat: 8,
    ingredients: [
      { name: "Red lentils", amount: "1.5 cups", category: "Pantry" },
      { name: "Coconut milk", amount: "1 can", category: "Pantry" },
      { name: "Onion", amount: "1", category: "Produce" },
      { name: "Curry spices", amount: "2 tbsp", category: "Pantry" },
      { name: "Rice", amount: "1.5 cups", category: "Pantry" },
      { name: "Spinach", amount: "handful", category: "Produce" }
    ],
    instructions: "Simmer lentils with spices and coconut milk. Serve over rice with spinach stirred in."
  },
  {
    id: 13,
    name: "Sheet Pan Lemon Herb Chicken",
    tags: ["high-protein", "quick"],
    time: 40,
    costPerServing: 3.10,
    protein: 32, carbs: 28, fat: 12,
    ingredients: [
      { name: "Chicken thighs", amount: "1.5 lb", category: "Protein" },
      { name: "Baby potatoes", amount: "1.5 lb", category: "Produce" },
      { name: "Broccoli or green beans", amount: "1 lb", category: "Produce" },
      { name: "Lemon", amount: "2", category: "Produce" },
      { name: "Olive oil", amount: "3 tbsp", category: "Pantry" },
      { name: "Herbs", amount: "as needed", category: "Pantry" }
    ],
    instructions: "Toss everything on a sheet pan with oil and lemon. Roast at 425°F until golden."
  },
  {
    id: 14,
    name: "Veggie Chili",
    tags: ["vegan", "comfort", "budget"],
    time: 40,
    costPerServing: 2.00,
    protein: 12, carbs: 46, fat: 6,
    ingredients: [
      { name: "Kidney & black beans", amount: "3 cans", category: "Pantry" },
      { name: "Diced tomatoes", amount: "2 cans", category: "Pantry" },
      { name: "Onion & peppers", amount: "2 each", category: "Produce" },
      { name: "Chili powder & cumin", amount: "2 tbsp", category: "Pantry" },
      { name: "Cornbread or rice", amount: "for serving", category: "Pantry" }
    ],
    instructions: "Sauté veggies, add beans, tomatoes, and spices. Simmer. Serve with cornbread."
  },
  {
    id: 15,
    name: "Teriyaki Salmon Bowls",
    tags: ["high-protein", "quick"],
    time: 25,
    costPerServing: 5.20,
    protein: 34, carbs: 42, fat: 16,
    ingredients: [
      { name: "Salmon fillets", amount: "1 lb", category: "Protein" },
      { name: "Rice", amount: "1.5 cups", category: "Pantry" },
      { name: "Broccoli", amount: "1 head", category: "Produce" },
      { name: "Teriyaki sauce", amount: "1/3 cup", category: "Pantry" },
      { name: "Sesame seeds", amount: "1 tbsp", category: "Pantry" }
    ],
    instructions: "Broil or pan-sear salmon with teriyaki. Serve over rice with steamed broccoli."
  },
  {
    id: 16,
    name: "Cheesy Chicken Pasta Bake",
    tags: ["comfort", "high-protein"],
    time: 40,
    costPerServing: 2.90,
    protein: 28, carbs: 48, fat: 18,
    ingredients: [
      { name: "Chicken breasts", amount: "1 lb", category: "Protein" },
      { name: "Pasta", amount: "12 oz", category: "Pantry" },
      { name: "Marinara", amount: "1 jar", category: "Pantry" },
      { name: "Mozzarella", amount: "2 cups", category: "Dairy" },
      { name: "Onion", amount: "1", category: "Produce" }
    ],
    instructions: "Cook pasta and chicken. Mix with sauce, top with cheese, bake until bubbly."
  },
  {
    id: 17,
    name: "Tofu Stir-Fry",
    tags: ["vegan", "quick"],
    time: 25,
    costPerServing: 2.30,
    protein: 18, carbs: 36, fat: 12,
    ingredients: [
      { name: "Firm tofu", amount: "14 oz", category: "Protein" },
      { name: "Mixed vegetables", amount: "4 cups", category: "Produce" },
      { name: "Rice", amount: "1.5 cups", category: "Pantry" },
      { name: "Soy sauce", amount: "3 tbsp", category: "Pantry" },
      { name: "Garlic & ginger", amount: "as needed", category: "Produce" }
    ],
    instructions: "Press and cube tofu, stir-fry with veggies and sauce. Serve over rice."
  },
  {
    id: 18,
    name: "Pulled Pork Sandwiches",
    tags: ["comfort", "budget"],
    time: 50,
    costPerServing: 2.70,
    protein: 26, carbs: 42, fat: 14,
    ingredients: [
      { name: "Pork shoulder", amount: "2 lb", category: "Protein" },
      { name: "BBQ sauce", amount: "1 cup", category: "Pantry" },
      { name: "Buns", amount: "8", category: "Pantry" },
      { name: "Coleslaw mix", amount: "1 bag", category: "Produce" },
      { name: "Onion", amount: "1", category: "Produce" }
    ],
    instructions: "Slow cook or braise pork with BBQ. Shred and serve on buns with slaw."
  },
  {
    id: 19,
    name: "Mushroom Risotto",
    tags: ["vegetarian", "comfort"],
    time: 40,
    costPerServing: 3.40,
    protein: 12, carbs: 54, fat: 16,
    ingredients: [
      { name: "Arborio rice", amount: "1.5 cups", category: "Pantry" },
      { name: "Mushrooms", amount: "1 lb", category: "Produce" },
      { name: "Parmesan", amount: "1 cup", category: "Dairy" },
      { name: "Vegetable broth", amount: "4 cups", category: "Pantry" },
      { name: "Onion", amount: "1", category: "Produce" },
      { name: "White wine", amount: "1/2 cup", category: "Pantry" }
    ],
    instructions: "Sauté mushrooms and onion. Add rice, gradually add broth until creamy. Stir in Parmesan."
  },
  {
    id: 20,
    name: "Egg Fried Rice",
    tags: ["vegetarian", "quick", "budget"],
    time: 20,
    costPerServing: 1.80,
    protein: 14, carbs: 48, fat: 10,
    ingredients: [
      { name: "Cooked rice", amount: "4 cups", category: "Pantry" },
      { name: "Eggs", amount: "4", category: "Dairy" },
      { name: "Frozen mixed vegetables", amount: "2 cups", category: "Produce" },
      { name: "Soy sauce", amount: "3 tbsp", category: "Pantry" },
      { name: "Garlic", amount: "3 cloves", category: "Produce" },
      { name: "Green onions", amount: "3", category: "Produce" }
    ],
    instructions: "Scramble eggs, set aside. Stir-fry rice and veggies with soy. Mix in eggs."
  },
  {
    id: 21,
    name: "Turkey Chili Mac",
    tags: ["high-protein", "comfort"],
    time: 35,
    costPerServing: 2.60,
    protein: 28, carbs: 44, fat: 12,
    ingredients: [
      { name: "Ground turkey", amount: "1 lb", category: "Protein" },
      { name: "Elbow macaroni", amount: "12 oz", category: "Pantry" },
      { name: "Tomato sauce", amount: "1 jar", category: "Pantry" },
      { name: "Kidney beans", amount: "1 can", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "Chili seasoning", amount: "1 packet", category: "Pantry" }
    ],
    instructions: "Brown turkey with seasoning. Add sauce, beans, and cooked pasta. Top with cheese."
  },
  {
    id: 22,
    name: "Coconut Chickpea Curry",
    tags: ["vegan", "comfort", "budget"],
    time: 30,
    costPerServing: 2.20,
    protein: 12, carbs: 40, fat: 14,
    ingredients: [
      { name: "Chickpeas", amount: "2 cans", category: "Pantry" },
      { name: "Coconut milk", amount: "1 can", category: "Pantry" },
      { name: "Spinach", amount: "5 oz", category: "Produce" },
      { name: "Rice", amount: "1.5 cups", category: "Pantry" },
      { name: "Curry paste or powder", amount: "2 tbsp", category: "Pantry" },
      { name: "Onion", amount: "1", category: "Produce" }
    ],
    instructions: "Sauté onion, add curry and chickpeas with coconut milk. Stir in spinach. Serve with rice."
  },
  {
    id: 23,
    name: "One-Pan Lemon Herb Chicken",
    tags: ["high-protein", "quick"],
    time: 35,
    costPerServing: 3.10,
    protein: 36, carbs: 22, fat: 14,
    ingredients: [
      { name: "Chicken thighs", amount: "1.5 lb", category: "Protein" },
      { name: "Potatoes", amount: "1.5 lb", category: "Produce" },
      { name: "Lemon", amount: "1", category: "Produce" },
      { name: "Garlic", amount: "4 cloves", category: "Produce" },
      { name: "Olive oil", amount: "2 tbsp", category: "Pantry" },
      { name: "Dried herbs", amount: "1 tbsp", category: "Pantry" }
    ],
    instructions: "Toss chicken and potatoes with oil, lemon, garlic, and herbs. Roast at 425°F for 30–35 minutes until cooked through."
  },
  {
    id: 24,
    name: "Black Bean Burrito Bowls",
    tags: ["vegetarian", "vegan", "quick"],
    time: 25,
    costPerServing: 2.40,
    protein: 16, carbs: 48, fat: 8,
    ingredients: [
      { name: "Black beans", amount: "2 cans", category: "Pantry" },
      { name: "Rice", amount: "1.5 cups", category: "Pantry" },
      { name: "Corn", amount: "1 cup", category: "Produce" },
      { name: "Salsa", amount: "1 cup", category: "Pantry" },
      { name: "Lime", amount: "1", category: "Produce" },
      { name: "Cumin", amount: "1 tsp", category: "Pantry" }
    ],
    instructions: "Cook rice. Warm beans with cumin. Serve bowls with corn, salsa, and lime."
  },
  {
    id: 25,
    name: "Turkey Meatball Pasta",
    tags: ["high-protein", "comfort"],
    time: 40,
    costPerServing: 3.40,
    protein: 30, carbs: 46, fat: 12,
    ingredients: [
      { name: "Ground turkey", amount: "1 lb", category: "Protein" },
      { name: "Pasta", amount: "12 oz", category: "Pantry" },
      { name: "Marinara sauce", amount: "1 jar", category: "Pantry" },
      { name: "Breadcrumbs", amount: "1/2 cup", category: "Pantry" },
      { name: "Egg", amount: "1", category: "Dairy" },
      { name: "Parmesan", amount: "1/4 cup", category: "Dairy" }
    ],
    instructions: "Mix turkey, egg, breadcrumbs. Form meatballs and brown. Simmer in sauce. Serve over pasta."
  },
  {
    id: 26,
    name: "Sheet-Pan Salmon & Vegetables",
    tags: ["high-protein", "quick"],
    time: 25,
    costPerServing: 5.20,
    protein: 34, carbs: 18, fat: 20,
    ingredients: [
      { name: "Salmon fillets", amount: "1.25 lb", category: "Protein" },
      { name: "Broccoli", amount: "1 head", category: "Produce" },
      { name: "Sweet potato", amount: "2 medium", category: "Produce" },
      { name: "Olive oil", amount: "2 tbsp", category: "Pantry" },
      { name: "Lemon", amount: "1", category: "Produce" },
      { name: "Garlic", amount: "2 cloves", category: "Produce" }
    ],
    instructions: "Cube sweet potato and toss with broccoli, oil, and garlic. Roast 15 min, add salmon, roast 10 more. Finish with lemon."
  },
  {
    id: 27,
    name: "Lentil Coconut Curry",
    tags: ["vegan", "vegetarian", "comfort"],
    time: 35,
    costPerServing: 2.10,
    protein: 14, carbs: 36, fat: 10,
    ingredients: [
      { name: "Red lentils", amount: "1.5 cups", category: "Pantry" },
      { name: "Coconut milk", amount: "1 can", category: "Pantry" },
      { name: "Curry powder", amount: "2 tbsp", category: "Pantry" },
      { name: "Onion", amount: "1", category: "Produce" },
      { name: "Spinach", amount: "3 cups", category: "Produce" },
      { name: "Rice", amount: "1.5 cups", category: "Pantry" }
    ],
    instructions: "Sauté onion, add curry powder and lentils. Pour in coconut milk and water. Simmer 20 min. Stir in spinach. Serve over rice."
  },
  {
    id: 28,
    name: "Egg Fried Rice",
    tags: ["vegetarian", "quick"],
    time: 20,
    costPerServing: 1.90,
    protein: 14, carbs: 42, fat: 9,
    ingredients: [
      { name: "Rice", amount: "3 cups cooked", category: "Pantry" },
      { name: "Eggs", amount: "4", category: "Dairy" },
      { name: "Frozen mixed vegetables", amount: "2 cups", category: "Produce" },
      { name: "Soy sauce", amount: "3 tbsp", category: "Pantry" },
      { name: "Garlic", amount: "2 cloves", category: "Produce" },
      { name: "Green onions", amount: "3", category: "Produce" }
    ],
    instructions: "Scramble eggs and set aside. Stir-fry veggies and garlic, add rice and soy sauce, then eggs. Finish with green onions."
  },
  {
    id: 29,
    name: "Beef & Bean Chili",
    tags: ["high-protein", "comfort"],
    time: 45,
    costPerServing: 2.80,
    protein: 28, carbs: 32, fat: 12,
    ingredients: [
      { name: "Ground beef", amount: "1 lb", category: "Protein" },
      { name: "Kidney beans", amount: "2 cans", category: "Pantry" },
      { name: "Diced tomatoes", amount: "1 can", category: "Pantry" },
      { name: "Chili powder", amount: "2 tbsp", category: "Pantry" },
      { name: "Onion", amount: "1", category: "Produce" },
      { name: "Bell pepper", amount: "1", category: "Produce" }
    ],
    instructions: "Brown beef with onion and pepper. Add beans, tomatoes, and chili powder. Simmer 25 minutes."
  },
  {
    id: 30,
    name: "Chickpea & Spinach Skillet",
    tags: ["vegan", "vegetarian", "quick"],
    time: 20,
    costPerServing: 2.20,
    protein: 12, carbs: 30, fat: 8,
    ingredients: [
      { name: "Chickpeas", amount: "2 cans", category: "Pantry" },
      { name: "Spinach", amount: "4 cups", category: "Produce" },
      { name: "Tomato sauce", amount: "1 cup", category: "Pantry" },
      { name: "Garlic", amount: "3 cloves", category: "Produce" },
      { name: "Olive oil", amount: "1 tbsp", category: "Pantry" },
      { name: "Cumin", amount: "1 tsp", category: "Pantry" }
    ],
    instructions: "Sauté garlic, add chickpeas and tomato sauce with cumin. Stir in spinach until wilted. Serve with bread or rice."
  }
];