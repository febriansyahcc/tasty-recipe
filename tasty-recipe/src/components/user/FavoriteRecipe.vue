<template>
  <ul class="list-group">
    <li class="list-group-item">
      <div class="mb-3 mb-sm-0">
        <p class="my-0 fs-4 fw-semibold">Favorite Recipe</p>
        <p class="my-0 text-secondary">Save the recipe that you loved here</p>
      </div>
    </li>
    <li class="list-group-item">
      <p class="mt-2 mb-4 fs-5 fw-semibold">Recipe</p>
      <div class="row">
        <!-- User Recipe Card -->
        <user-recipe-card v-for="recipe in favoriteRecipes" :key="recipe.id" :recipe="recipe" :buttonName="[]">
          <p>{{ new Date(recipe.createdAt).toLocaleDateString() }}</p>
        </user-recipe-card>
      </div>
    </li>
  </ul>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useStore } from "vuex";
import UserRecipeCard from "./UserRecipeCard.vue";

const store = useStore();

onMounted(async () => {
  if (store.state.recipe.recipes.length === 0) {
    await store.dispatch("recipe/getRecipeData");
  }
});

const favoriteRecipes = computed(() => {
  const allRecipe = store.state.recipe.recipes;
  const userId = store.state.auth.userLogin.userId;
  return allRecipe.filter((recipe) => recipe.likes && recipe.likes.includes(userId));
});
</script>