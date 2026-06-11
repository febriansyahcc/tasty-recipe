<template>
    <div class="container-fluid py-5" style="background-color: #f5f5f5">
        <div style="background-color: #ffffff" class="p-5 m-auto signup-form">
            <div class="text-center">
                <img src="../../assets/images/Logo.png" alt="Logo" />
                <h2 class="mt-4">Create your account</h2>
                <p>Enter your details to use all the app features.</p>
            </div>
            <form class="mt-3" @submit.prevent="register">
                <div class="row">
                    <div class="col-md-6">
                        <base-input type="text" identity="firstname" v-model="signupData.firstname" placeholder="Ex: Jack" label="Firstname">
                        </base-input>
                    </div>
                    <div class="col-md-6"><base-input type="text" identity="lastname" v-model="signupData.lastname" placeholder="Ex: Doe"
                            label="Lastname"></base-input></div>
                </div>
                <div class="my-4"><base-input type="email" identity="email" v-model="signupData.email" placeholder="Ex: jack.doe@example.com"
                        label="Email"></base-input></div>
                <div class="my-4"> <base-input type="password" identity="password" v-model="signupData.password" placeholder="Enter your password"
                        @keyInput="passwordCheck" label="Password"></base-input>
                    <p class="text-danger mt-1 fw-medium" :style="{ display: passwordStatusDisplay }">
                        The password field must be at least 8 characters
                    </p>
                </div>
                <div class="my-4"> <base-input type="password" identity="confirmationPassword"
                        v-model="signupData.confirmationPassword" placeholder="Confirm your password"
                        label="Confirm Password" @keyInput="confirmationPasswordCheck"></base-input>
                    <p class="text-danger mt-1 fw-medium" style="font-size: 11px"
                        :style="{ display: confirmPasswordDoesNotMacth }">
                        The password confirmation does not match
                    </p>
                    <p class="text-success mt-1 fw-medium" style="font-size: 11px"
                        :style="{ display: confirmPasswordMacth }">
                        The password confirmation does match
                    </p>
                </div>
                <div class="my-4">
                    <base-input type="file" identity="recipeImage" label="Profile Photo" :isImage="true"
                        @input="checkImage">
                        <div>
                            <div class="border p-1 mt-2 rounded-circle">
                                <img :src="signupData.imageLink || placeholderAvatar" class="rounded-circle" width="140" height="150"
                                    style="object-fit: cover" />
                            </div>
                            <div class="text-center" style="transform: translateY(-24px)">
                                <i class="fa-solid fa-camera fs-5 p-2 rounded-circle bg-white"></i>
                            </div>
                        </div>
                    </base-input>
                </div>
                <base-button class="login w-100 my-3">Register
                </base-button>
            </form>
            <div class="text-center mt-4">
                <p class="fw-semibold">
                    Already have account?<span style="color: #4c4ddc"><router-link to="/login"
                            class="text-decoration-none"> Login</router-link></span>
                </p>
            </div>
        </div>
    </div>
</template>
<script setup>
import BaseInput from "../ui/BaseInput.vue"
import BaseButton from "../ui/BaseButton.vue"
import placeholderAvatar from "../../assets/images/placeholder_avatar.png"

import { reactive, ref } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";

const store = useStore();
const router = useRouter();
const signupData = reactive({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmationPassword: "",
    isLogin: false,
    imageLink: ""
})

const passwordStatusDisplay = ref("none")
const passwordCheck = () => {
    if (signupData.password.length < 8) {
        passwordStatusDisplay.value = "block"
    } else {
        passwordStatusDisplay.value = "none"
    }
}

const confirmPasswordDoesNotMacth = ref("none");
const confirmPasswordMacth = ref("none");
const confirmationPasswordCheck = () => {
    if (signupData.confirmationPassword === "") {
        confirmPasswordDoesNotMacth.value = "none";
        confirmPasswordMacth.value = "none";
        return;
    }
    if (signupData.password !== signupData.confirmationPassword) {
        confirmPasswordDoesNotMacth.value = "block";
        confirmPasswordMacth.value = "none";
        return;
    }
    confirmPasswordDoesNotMacth.value = "none";
    confirmPasswordMacth.value = "block";
};

const checkImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.addEventListener("load", () => {
        signupData.imageLink = reader.result;
    });
};

const register = async () => {
    try {
        await store.dispatch("auth/getRegisterData", signupData);
        router.push("/");
    } catch (err) {
        console.log(err);
    }
};
</script>