let currentPlan = [];
let currentSettings = {};
let pantryItems = new Set(["olive oil", "salt", "black pepper", "garlic", "onion"]);
let favorites = new Set();
let customRecipes = [];

function loadStored() {
  try {
    const fav = localStorage.getItem("pantrybudget-favorites");
    if (fav) favorites = new Set(JSON.parse(fav));
    const cust = localStorage.getItem("pantrybudget-custom");
    if (cust) customRecipes = JSON.parse(cust);
  } catch (e) {}
}

function saveFavorites() {
  localStorage.setItem("pantrybudget-favorites", JSON.stringify([...favorites]));
}

function saveCustom() {
  localStorage.setItem("pantrybudget-custom", JSON.stringify(customRecipes));
}

function getAllRecipes() {
  return [...RECIPES, ...customRecipes];
}

function getPantryFromForm() {
  const set = new Set();
  document.querySelectorAll("#pantry-checks input:checked").forEach(cb => {
    set.add(cb.dataset.item.toLowerCase());
  });
  return set;
}

function filterRecipes(diet, avoidList) {
  return getAllRecipes().filter(recipe => {
    if (diet === "vegetarian" && !recipe.tags.includes("vegetarian") && !recipe.tags.includes("vegan")) return false;
    if (diet === "vegan" && !recipe.tags.includes("vegan")) return false;
    if (diet === "high-protein" && !recipe.tags.includes("high-protein")) return false;
    if (diet === "quick" && recipe.time > 30) return false;
    if (diet === "comfort" && !recipe.tags.includes("comfort")) return false;

    if (avoidList.length > 0) {
      const text = recipe.ingredients.map(i => i.name.toLowerCase()).join(" ") + " " + recipe.name.toLowerCase();
      for (const avoid of avoidList) {
        if (text.includes(avoid)) return false;
      }
    }
    return true;
  });
}

function selectPlan(filtered, budget, people) {
  if (filtered.length < 7) filtered = getAllRecipes().slice();
  const target = budget / (7 * people);
  let pool = [...filtered];

  pool.sort((a, b) => {
    const aFav = favorites.has(a.id) ? -10 : 0;
    const bFav = favorites.has(b.id) ? -10 : 0;
    return (aFav + Math.abs(a.costPerServing - target)) - (bFav + Math.abs(b.costPerServing - target));
  });

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const selected = [];
  const used = new Set();
  for (const r of pool) {
    if (selected.length >= 7) break;
    if (!used.has(r.id)) {
      selected.push(r);
      used.add(r.id);
    }
  }
  return selected.slice(0, 7);
}

function calculateTotalCost(plan, people) {
  return plan.reduce((sum, r) => sum + (r.costPerServing * people), 0);
}

function aggregateShoppingList(plan, people, pantry) {
  const items = {};
  plan.forEach(recipe => {
    recipe.ingredients.forEach(ing => {
      const name = ing.name.toLowerCase();
      if (pantry.has(name) || [...pantry].some(p => name.includes(p))) return;
      const key = ing.name;
      if (!items[key]) {
        items[key] = { name: ing.name, amounts: [], category: ing.category || "Other" };
      }
      items[key].amounts.push(ing.amount);
    });
  });
  return Object.values(items);
}

function starBtn(id) {
  const isFav = favorites.has(id);
  return `<button class="fav-btn" data-id="${id}" title="${isFav ? 'Unfavorite' : 'Favorite'}">${isFav ? '★' : '☆'}</button>`;
}

function renderPlan(plan, settings) {
  const { budget, people, pantry } = settings;
  const total = calculateTotalCost(plan, people);
  const per = total / (7 * people);
  const avgProtein = Math.round(plan.reduce((s, r) => s + (r.protein || 0), 0) / plan.length);

  document.getElementById("total-cost").textContent = "$" + total.toFixed(2);
  document.getElementById("per-serving").textContent = "$" + per.toFixed(2);
  document.getElementById("avg-protein").textContent = avgProtein + "g";

  const pct = Math.min(100, (total / budget) * 100);
  const bar = document.getElementById("budget-bar");
  bar.style.width = pct + "%";
  bar.classList.toggle("over", total > budget);

  const note = document.getElementById("budget-note");
  note.textContent = total <= budget
    ? `Under budget by $${(budget - total).toFixed(2)}. Star meals you love.`
    : `Over budget by $${(total - budget).toFixed(2)}. Try swapping or regenerating.`;

  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const mealsEl = document.getElementById("meals");
  mealsEl.innerHTML = plan.map((r, i) => `
    <div class="meal-card card">
      <div style="display:flex;justify-content:space-between;align-items:start;gap:0.5rem;">
        <h3>${days[i]}: ${r.name} ${r.custom ? '<span style="font-size:0.75rem;background:#e8f5e0;padding:2px 6px;border-radius:6px;">mine</span>' : ''}</h3>
        <div style="display:flex;gap:0.4rem;">
          ${starBtn(r.id)}
          <button class="swap-btn btn-secondary" data-day="${i}" style="padding:0.3rem 0.6rem;font-size:0.8rem;">Swap</button>
        </div>
      </div>
      <p style="color:var(--muted);font-size:0.9rem;margin:0.4rem 0;">
        ${r.time || 30} min · $${((r.costPerServing || 3) * people).toFixed(2)} for ${people} · ${r.protein || 0}g protein
      </p>
      <details>
        <summary>Ingredients & steps</summary>
        <ul style="margin:0.5rem 0 0.5rem 1.1rem;font-size:0.9rem;">
          ${r.ingredients.map(ing => `<li>${ing.amount} ${ing.name}</li>`).join("")}
        </ul>
        <p style="font-size:0.9rem;">${r.instructions || "No steps provided."}</p>
      </details>
    </div>
  `).join("");

  const list = aggregateShoppingList(plan, people, pantry);
  const byCat = {};
  list.forEach(item => {
    if (!byCat[item.category]) byCat[item.category] = [];
    byCat[item.category].push(item);
  });

  document.getElementById("shopping-list").innerHTML = Object.entries(byCat).map(([cat, items]) => `
    <div class="category-title">${cat}</div>
    ${items.map(item => `
      <label class="shopping-item">
        <input type="checkbox" class="shop-check">
        <span>${item.amounts.join(" + ")} ${item.name}</span>
      </label>
    `).join("")}
  `).join("");

  document.getElementById("list-total").textContent = "$" + total.toFixed(2);
  document.getElementById("results").classList.remove("hidden");
  renderFavorites();
}

function renderFavorites() {
  const el = document.getElementById("favorites-list");
  const all = getAllRecipes();
  const favs = all.filter(r => favorites.has(r.id));
  if (!favs.length) {
    el.innerHTML = "<p style='color:var(--muted);'>No favorites yet. Star meals from your plan.</p>";
    return;
  }
  el.innerHTML = favs.map(r => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0;border-bottom:1px solid #eee;">
      <span>${r.name} <small style="color:var(--muted);">$${r.costPerServing}/serving</small></span>
      ${starBtn(r.id)}
    </div>
  `).join("");
}

function renderCustomList() {
  const el = document.getElementById("custom-list");
  if (!customRecipes.length) {
    el.innerHTML = "<p style='color:var(--muted);'>No custom recipes yet.</p>";
    return;
  }
  el.innerHTML = customRecipes.map(r => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:0.4rem 0;border-bottom:1px solid #eee;">
      <span>${r.name}</span>
      <button class="del-custom btn-secondary" data-id="${r.id}" style="padding:0.25rem 0.6rem;font-size:0.8rem;">Delete</button>
    </div>
  `).join("");
}

function generate() {
  const budget = parseFloat(document.getElementById("budget").value) || 60;
  const people = parseInt(document.getElementById("people").value) || 2;
  const diet = document.getElementById("diet").value;
  const avoid = document.getElementById("avoid").value.toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
  pantryItems = getPantryFromForm();

  currentSettings = { budget, people, diet, avoid, pantry: pantryItems };
  const filtered = filterRecipes(diet, avoid);
  currentPlan = selectPlan(filtered, budget, people);
  renderPlan(currentPlan, currentSettings);
}

document.getElementById("plan-form").addEventListener("submit", e => {
  e.preventDefault();
  generate();
});

document.getElementById("regenerate").addEventListener("click", generate);

document.getElementById("meals").addEventListener("click", e => {
  if (e.target.classList.contains("swap-btn")) {
    const index = parseInt(e.target.dataset.day);
    const filtered = filterRecipes(currentSettings.diet, currentSettings.avoid);
    const available = filtered.filter(r => !currentPlan.some(p => p.id === r.id) || currentPlan[index].id === r.id);
    if (available.length > 1) {
      let newRecipe;
      do {
        newRecipe = available[Math.floor(Math.random() * available.length)];
      } while (newRecipe.id === currentPlan[index].id && available.length > 1);
      currentPlan[index] = newRecipe;
      renderPlan(currentPlan, currentSettings);
    }
  }
  if (e.target.classList.contains("fav-btn")) {
    const id = e.target.dataset.id;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    saveFavorites();
    renderPlan(currentPlan, currentSettings);
  }
});

document.getElementById("favorites-list").addEventListener("click", e => {
  if (e.target.classList.contains("fav-btn")) {
    const id = e.target.dataset.id;
    favorites.delete(id);
    saveFavorites();
    renderFavorites();
  }
});

document.getElementById("recipe-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("r-name").value.trim();
  if (!name) return;
  const tags = document.getElementById("r-tags").value.toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
  const ingLines = document.getElementById("r-ingredients").value.split("\n").map(l => l.trim()).filter(Boolean);
  const ingredients = ingLines.map(line => {
    const parts = line.split(" ");
    const amount = parts.slice(0, 2).join(" ") || "as needed";
    const name = parts.slice(2).join(" ") || line;
    return { name, amount, category: "Other" };
  });

  const recipe = {
    id: "custom-" + Date.now(),
    name,
    tags,
    time: parseInt(document.getElementById("r-time").value) || 30,
    costPerServing: parseFloat(document.getElementById("r-cost").value) || 3,
    protein: parseInt(document.getElementById("r-protein").value) || 20,
    carbs: 30,
    fat: 10,
    ingredients,
    instructions: document.getElementById("r-instructions").value.trim() || "No instructions provided.",
    custom: true
  };

  customRecipes.push(recipe);
  saveCustom();
  renderCustomList();
  document.getElementById("recipe-form").reset();
  alert("Recipe saved! It will appear in future plans.");
});

document.getElementById("custom-list").addEventListener("click", e => {
  if (e.target.classList.contains("del-custom")) {
    const id = e.target.dataset.id;
    customRecipes = customRecipes.filter(r => r.id !== id);
    favorites.delete(id);
    saveCustom();
    saveFavorites();
    renderCustomList();
    renderFavorites();
  }
});

document.getElementById("save-plan").addEventListener("click", () => {
  try {
    localStorage.setItem("pantrybudget-plan", JSON.stringify({
      plan: currentPlan,
      settings: { ...currentSettings, pantry: [...currentSettings.pantry] }
    }));
    alert("Plan saved on this device!");
  } catch (e) {
    alert("Could not save.");
  }
});

document.getElementById("print-list").addEventListener("click", () => window.print());

window.addEventListener("DOMContentLoaded", () => {
  loadStored();
  renderCustomList();
  renderFavorites();
  try {
    const saved = localStorage.getItem("pantrybudget-plan");
    if (saved) {
      const data = JSON.parse(saved);
      if (data.plan && data.settings) {
        currentPlan = data.plan;
        currentSettings = data.settings;
        currentSettings.pantry = new Set(data.settings.pantry || []);
        if (data.settings.budget) document.getElementById("budget").value = data.settings.budget;
        if (data.settings.people) document.getElementById("people").value = data.settings.people;
        renderPlan(currentPlan, currentSettings);
      }
    }
  } catch (e) {}
});

console.log("PantryBudget ready.");
