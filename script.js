const recipes = [
    {
        id: 1,
        name: "Masala Dosa",
        category: "Breakfast",
        time: "25 min",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700",
        ingredients: ["Dosa batter", "Potatoes", "Onion", "Mustard seeds", "Turmeric", "Oil"],
        instructions: "Prepare potato masala with onions and spices. Spread dosa batter on a hot pan, cook until crispy, add the masala and fold. Serve with chutney."
    },
    {
        id: 2,
        name: "Pancakes",
        category: "Breakfast",
        time: "20 min",
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700",
        ingredients: ["Flour", "Milk", "Egg", "Sugar", "Baking powder", "Butter"],
        instructions: "Mix the ingredients into a smooth batter. Pour onto a hot pan and cook both sides until golden. Serve with honey or fruit."
    },
    {
        id: 3,
        name: "Veg Fried Rice",
        category: "Lunch",
        time: "30 min",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700",
        ingredients: ["Cooked rice", "Carrot", "Beans", "Capsicum", "Soy sauce", "Pepper"],
        instructions: "Heat oil in a pan. Add chopped vegetables and stir-fry. Add cooked rice, soy sauce and pepper. Mix well and serve hot."
    },
    {
        id: 4,
        name: "Margherita Pizza",
        category: "Dinner",
        time: "40 min",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=700",
        ingredients: ["Pizza base", "Tomato sauce", "Mozzarella cheese", "Tomatoes", "Basil"],
        instructions: "Spread tomato sauce over the pizza base. Add cheese and tomato slices. Bake until the crust is golden and the cheese melts. Add basil."
    },
    {
        id: 5,
        name: "Chocolate Cake",
        category: "Dessert",
        time: "50 min",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
        ingredients: ["Flour", "Cocoa powder", "Sugar", "Milk", "Eggs", "Butter"],
        instructions: "Mix all ingredients into a smooth batter. Pour into a greased cake tin and bake until cooked through. Cool before serving."
    },
    {
        id: 6,
        name: "Fresh Fruit Salad",
        category: "Dessert",
        time: "15 min",
        image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=700",
        ingredients: ["Apple", "Banana", "Grapes", "Orange", "Pomegranate", "Honey"],
        instructions: "Wash and chop all fruits. Mix them in a bowl, drizzle with honey and serve fresh."
    },
    {
        id: 7,
        name: "Vegetable Salad",
        category: "Lunch",
        time: "15 min",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
        ingredients: ["Lettuce", "Tomato", "Cucumber", "Carrot", "Olive oil", "Lemon"],
        instructions: "Wash and chop the vegetables. Mix them in a bowl. Add olive oil and lemon juice, toss and serve."
    },
    {
        id: 8,
        name: "Pasta",
        category: "Dinner",
        time: "30 min",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",
        ingredients: ["Pasta", "Tomato sauce", "Garlic", "Onion", "Cheese", "Olive oil"],
        instructions: "Boil pasta until tender. Prepare a sauce with garlic, onion and tomato sauce. Mix the pasta with the sauce and add cheese."
    }
];

let selectedCategory = "All";
let searchText = "";
let favorites = [];

function createCard(recipe) {
    const isSaved = favorites.includes(recipe.id);

    return `
        <div class="recipe-card">
            <img src="${recipe.image}" alt="${recipe.name}">
            <div class="card-content">
                <p class="tagline">${recipe.category}</p>
                <h3>${recipe.name}</h3>
                <p class="card-info">⏱️ ${recipe.time} &nbsp; | &nbsp; 🍴 Easy to make</p>
                <div class="card-actions">
                    <button class="view-btn" onclick="showRecipe(${recipe.id})">
                        View Recipe
                    </button>
                    <button class="favorite-btn ${isSaved ? "saved" : ""}"
                        onclick="toggleFavorite(${recipe.id})">
                        ${isSaved ? "♥" : "♡"}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function displayRecipes() {
    const filtered = recipes.filter(recipe => {
        const matchesCategory = selectedCategory === "All" ||
            recipe.category === selectedCategory;

        const matchesSearch =
            recipe.name.toLowerCase().includes(searchText) ||
            recipe.category.toLowerCase().includes(searchText) ||
            recipe.ingredients.some(item =>
                item.toLowerCase().includes(searchText)
            );

        return matchesCategory && matchesSearch;
    });

    document.getElementById("recipeGrid").innerHTML =
        filtered.map(createCard).join("");

    document.getElementById("recipeCount").textContent =
        `${filtered.length} recipes found`;

    document.getElementById("emptyMessage").hidden =
        filtered.length !== 0;

    displayFavorites();
}

function searchRecipes() {
    searchText = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    displayRecipes();
}

document.getElementById("searchInput").addEventListener("input", searchRecipes);

function filterCategory(category, button) {
    selectedCategory = category;

    document.querySelectorAll(".category").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    displayRecipes();
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    displayRecipes();
}

function displayFavorites() {
    const favoriteRecipes = recipes.filter(recipe =>
        favorites.includes(recipe.id)
    );

    document.getElementById("favoriteGrid").innerHTML =
        favoriteRecipes.length
            ? favoriteRecipes.map(createCard).join("")
            : "<p>No favorite recipes yet. Click ♡ to save one!</p>";
}

function showRecipe(id) {
    const recipe = recipes.find(item => item.id === id);

    document.getElementById("modalImage").src = recipe.image;
    document.getElementById("modalTitle").textContent = recipe.name;
    document.getElementById("modalTime").textContent =
        `⏱️ Cooking Time: ${recipe.time}`;

    document.getElementById("modalIngredients").innerHTML =
        recipe.ingredients.map(item => `<li>${item}</li>`).join("");

    document.getElementById("modalInstructions").textContent =
        recipe.instructions;

    document.getElementById("recipeModal").style.display = "block";
}

function closeModal() {
    document.getElementById("recipeModal").style.display = "none";
}

document.getElementById("recipeModal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeModal();
    }
});

displayRecipes();
