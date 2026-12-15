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
  }
];