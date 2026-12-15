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
  }
];
