<template>
    <div class="col-12 col-sm-8">
        <div
            class="my-2 p-4 d-flex flex-column-reverse flex-lg-row justify-content-between border border-secondary-sublet rounded">
            <div class="pe-lg-4">
                <h2>{{ recipeDetail.name }}</h2>
                <p>
                    {{ recipeDetail.description }}
                </p>

                <!-- Phone Device -->
                <div
                    class="d-flex d-lg-none flex-column justify-content-between border border-primary rounded bg-color-detail">
                    <div class="w-75 my-3 pb-3 mx-auto pe-lg-4 ps-lg-3 border-bottom border-primary">
                        <p class="my-0">Preptime</p>
                        <p class="my-0">{{ recipeDetail.prepTime }} Mins</p>
                    </div>
                    <div class="w-75 px-lg-4 pb-3 mx-auto border-bottom border-primary">
                        <p class="my-0">Cooktime</p>
                        <p class="my-0">{{ recipeDetail.cookTime }} Mins</p>
                    </div>
                    <div class="w-75 my-3 mx-auto ps-lg-4 pe-3">
                        <p class="my-0">Total</p>
                        <p class="my-0">{{ recipeDetail.totalTime }} Mins</p>
                    </div>
                </div>

                <!-- PC Device -->
                <div
                    class="d-none d-lg-flex flex-lg-row justify-content-between border border-primary rounded bg-color-detail">
                    <div class="w-75 my-3 pb-3 mx-auto pe-lg-4 ps-lg-3 border-end border-primary">
                        <p class="my-0">Preptime</p>
                        <p class="my-0">{{ recipeDetail.prepTime }} Mins</p>
                    </div>
                    <div class="w-75 my-3 px-lg-4 mx-auto border-end border-primary">
                        <p class="my-0">Cooktime</p>
                        <p class="my-0">{{ recipeDetail.cookTime }} Mins</p>
                    </div>
                    <div class="w-75 my-3 mx-auto ps-lg-4 pe-3">
                        <p class="my-0">Total</p>
                        <p class="my-0">{{ recipeDetail.totalTime }} Mins</p>
                    </div>
                </div>
                <p class="my-3">Recipe By {{ recipeDetail.username }}</p>
                <div>
                    <button class="btn fav-btn px-3 py-2 rounded-pill" @click="toggleFavorite">
                        <i class="pe-2" :class="isFavorite ? 'fas fa-heart' : 'far fa-heart'"></i>
                        {{ isFavorite ? 'Remove From Favorite' : 'Add To Favorite' }}
                    </button>
                </div>
            </div>
            <div class="ps-lg-4">
                <img :src="recipeDetail.imageLink" alt="Food" class="recipe__detail-img rounded mx-auto"
                    style="object-fit: cover" />
            </div>
        </div>
        <RecipeIngredients></RecipeIngredients>
        <RecipeDirections></RecipeDirections>
    </div>

</template>

<script setup>
import RecipeDirections from "./RecipeDirections.vue"
import RecipeIngredients from "./RecipeIngredients.vue"
import { computed, onMounted } from "vue"
import { useRoute, useRouter } from "vue-router"
import { useStore } from "vuex"
const store = useStore()
const route = useRoute()
const router = useRouter()
const recipeDetail = computed(() => {
    return store.state.recipe.recipeDetail
})
const isFavorite = computed(() => {
    const userId = store.state.auth.userLogin?.userId
    if (!userId) return false
    return recipeDetail.value?.likes?.includes(userId) || false
})
const toggleFavorite = async () => {
    if (!store.state.auth.isLogin) {
        router.push("/login")
        return
    }
    await store.dispatch("recipe/toggleFavorite", route.params.id)
}
onMounted(async () => {
    await store.dispatch("recipe/getRecipeDetail", route.params.id)
})
</script>