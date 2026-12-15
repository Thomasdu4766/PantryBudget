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
  }
];