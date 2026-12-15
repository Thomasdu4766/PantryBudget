const RECIPES = [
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