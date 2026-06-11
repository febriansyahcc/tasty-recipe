<template>
  <li class="list-group-item">
    <form @submit.prevent="submitForm">
      <!-- General Information Start -->
      <div>
        <p class="my-3 fs-5 fw-semibold">General Information</p>
        <div>
          <!-- Image Start (1) -->
          <div class="mb-3">
            <base-input
              type="file"
              label="Photo Recipe"
              identity="imageUrl"
              placeholder=""
              :isImage="true"
              @change="checkImage"
            >
              <div>
                <div class="border p-1 mt-2 rounded-circle" style="width: fit-content">
                  <img
                    :src="formData.imageLink || placeholderAvatar"
                    class="rounded-circle"
                    width="140"
                    height="150"
                    style="object-fit: cover"
                  />
                </div>
                <div class="text-center" style="transform: translateY(-24px)">
                  <i class="fa-solid fa-camera fs-5 p-2 rounded-circle bg-white"></i>
                </div>
              </div>
            </base-input>
          </div>
          <!-- Image End -->

          <!-- Recipe Title Start (2) -->
          <div class="mb-3">
            <base-input
              type="text"
              identity="recipeTitle"
              placeholder="Give your recipe a title"
              label="Recipe Title"
              v-model="formData.name"
            ></base-input>
          </div>
          <!-- Recipe Title End -->

          <!-- Recipe Description Start (3) -->
          <div class="mb-3">
            <base-text-area
              identity="recipeDescription"
              label="Description"
              placeholder="Share story behind recipe and what makes it special"
              v-model="formData.description"
            ></base-text-area>
          </div>
          <!-- Recipe Description End -->

          <!-- Recipe Category Start (4) -->
          <div class="mb-3">
            <label for="recipeCategory" class="fw-semibold">
              Category <span style="color: #cb3a31">*</span>
            </label>
            <base-select
              id="recipeCategory"
              :data="['Breakfast', 'Lunch', 'Dinner', 'Meals', 'Snacks']"
              v-model="formData.category"
            ></base-select>
          </div>
          <!-- Recipe Category End -->
        </div>
      </div>
      <!-- General Information End -->

      <!-- Time Setting Start -->
      <div class="border-top py-1">
        <p class="my-3 fs-5 fw-semibold">Time Setting</p>
        <div>
          <!-- Preparation Time Start (5) -->
          <div class="mb-3">
            <base-input
              type="number"
              identity="prepTime"
              placeholder="0"
              label="Prep Time"
              v-model="formData.prepTime"
            ></base-input>
          </div>
          <!-- Preparation Time End -->

          <!-- Cook Time Start (6) -->
          <div class="mb-3">
            <base-input
              type="number"
              identity="cookTime"
              placeholder="0"
              label="Cook Time"
              v-model="formData.cookTime"
            ></base-input>
          </div>
          <!-- Cook Time End -->

          <!-- Total Time Start (7) -->
          <div class="mb-3">
            <base-input
              type="number"
              identity="totalTime"
              placeholder="0"
              label="Total Time"
              v-model="formData.totalTime"
            ></base-input>
          </div>
          <!-- Total Time End -->
        </div>
      </div>
      <!-- Time Setting End -->

      <!-- Ingredients Start -->
      <div class="border-top py-1">
        <p class="my-3 fs-5 fw-semibold">Ingredients</p>
        <p>
          Enter one ingredient per line. Include the quantity (i.e. cups,
          tablespoons) and any special preparation (i.e. sifted, softened,
          chopped). Use optional headers to organize the different parts of the
          recipe (i.e. Cake, Frosting, Dressing).
        </p>
        <div>
          <div
            v-for="(ingredient, index) in formData.ingredients"
            :key="index"
            class="mb-3 row"
          >
            <!-- Ingredient Input (8) -->
            <div class="col-lg-11 col-11">
              <base-input
                type="text"
                :identity="'ingredient-' + index"
                placeholder="Ex: 1 cup sugar"
                label=""
                v-model="formData.ingredients[index]"
              ></base-input>
            </div>
            <!-- Ingredient Input End -->
            <div
              class="col-lg-1 col-1 col-form-label align-self-end delete-ingredient"
              style="color: #cb3a31; cursor: pointer"
              @click="removeIngredient(index)"
            >
              <i class="fa-regular fa-trash-can px-1"></i
              ><span class="d-none d-md-inline">Delete</span>
            </div>
          </div>
        </div>
        <!-- Add More Button (9) -->
        <base-button
          class="new-ingredient-btn px-3 py-2"
          type="button"
          @click="addIngredient"
        >Add More</base-button>
        <!-- Add More Button End -->
      </div>
      <!-- Ingredients End -->

      <!-- Direction Start -->
      <div class="border-top my-3">
        <p class="my-3 fs-5 fw-semibold">Directions</p>
        <p>
          Explain how to make your recipe, including oven temperatures, baking
          or cooking times, and pan sizes, etc. Use optional headers to organize
          the different parts of the recipe
        </p>
        <div>
          <div
            v-for="(direction, index) in formData.directions"
            :key="index"
            class="mb-3 row"
          >
            <!-- Direction Input (10) -->
            <div class="col-lg-11 col-11">
              <base-input
                type="text"
                :identity="'direction-' + index"
                placeholder="Ex: Mix flour and sugar together"
                label=""
                v-model="formData.directions[index]"
              ></base-input>
            </div>
            <!-- Direction Input End -->
            <div
              class="col-lg-1 col-1 col-form-label align-self-end delete-ingredient"
              style="color: #cb3a31; cursor: pointer"
              @click="removeDirection(index)"
            >
              <i class="fa-regular fa-trash-can px-1"></i
              ><span class="d-none d-md-inline">Delete</span>
            </div>
          </div>
        </div>
        <!-- Add More Button (11) -->
        <base-button
          class="new-ingredient-btn px-3 py-2"
          type="button"
          @click="addDirection"
        >Add More</base-button>
        <!-- Add More Button End -->
      </div>
      <!-- Direction End -->

      <!-- Form Button Start -->
      <div class="border-top py-3 d-flex my-4 justify-content-end">
        <!-- Cancel Button (12) -->
        <base-button
          class="cancel-btn px-3 py-2 ms-1"
          type="button"
          @click="$router.push('/user/user-recipe')"
        >Cancel</base-button>
        <!-- Cancel Button End -->

        <!-- Submit Button (13) -->
        <base-button class="submit-recipe-btn px-3 py-2 ms-1" type="submit">Submit</base-button>
        <!-- Submit Button End -->
      </div>
      <!-- Form Button End -->
    </form>
  </li>
</template>

<script setup>
import { reactive } from "vue"
import { useRouter } from "vue-router"
import BaseInput from "../ui/BaseInput.vue"
import BaseTextArea from "../ui/BaseTextArea.vue"
import BaseSelect from "../ui/BaseSelect.vue"
import BaseButton from "../ui/BaseButton.vue"
import placeholderAvatar from "../../assets/images/placeholder_avatar.png"

const router = useRouter()

const formData = reactive({
  name: "",
  description: "",
  category: "Breakfast",
  prepTime: "",
  cookTime: "",
  totalTime: "",
  imageLink: "",
  ingredients: [""],
  directions: [""],
})

const addIngredient = () => {
  formData.ingredients.push("")
}
const removeIngredient = (index) => {
  if (formData.ingredients.length > 1) {
    formData.ingredients.splice(index, 1)
  }
}

const addDirection = () => {
  formData.directions.push("")
}
const removeDirection = (index) => {
  if (formData.directions.length > 1) {
    formData.directions.splice(index, 1)
  }
}

const checkImage = (e) => {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.readAsDataURL(file)
  reader.addEventListener("load", () => {
    formData.imageLink = reader.result
  })
}

const submitForm = () => {
  console.log("Submit:", formData)
}
</script>