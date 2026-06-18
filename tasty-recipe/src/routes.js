import HomePage from './components/pages/HomePage.vue'
import LoginPage from './components/pages/LoginPage.vue'
import SignupPage from './components/pages/SignupPage.vue'
import DetailPage from './components/pages/DetailPage.vue'
import UserPage from './components/pages/UserPage.vue'
import Cookies from "js-cookie"
import { store } from "./components/store/index";
import NewRecipePage from './components/pages/NewRecipePage.vue'
import EditRecipePage from './components/pages/EditRecipePage.vue'

export const checkAuth = async () => {
    const jwtCookie = Cookies.get("jwt");
    const expirationDate = Cookies.get("tokenExpirationDate");
    const userId = Cookies.get("UID");

    if (jwtCookie) {
        if (new Date().getTime() < +expirationDate) {
            store.commit("auth/setToken", {
                idToken: jwtCookie,
                expiresIn: expirationDate,
            });
            if (!store.state.auth.userLogin || !store.state.auth.userLogin.userId) {
                await store.dispatch("auth/getUser", userId);
            }
            return true;
        } else {
            store.commit("auth/setUserLogout");
            return false;
        }
    } else {
        return false;
    }
};

export const routes = [
    {
        path: '/', name: 'homePage', component: HomePage, beforeEnter: async () => {
            await checkAuth();
        },
    },
    { path: '/login', name: 'login', component: LoginPage },
    { path: '/signup', name: 'signup', component: SignupPage },
    { path: '/recipe/:id', name: 'detailPage', component: DetailPage },
    {
        path: "/user/:component", name: "userPage", component: UserPage, beforeEnter: async (to, from, next) => {
            (await checkAuth()) ? next() : next({ name: "login" });
        },
    },
    {
        path: "/new-recipe", name: "newRecipePage", component: NewRecipePage,
        beforeEnter: async (to, from, next) => {
            (await checkAuth()) ? next() : next({ name: "login" });
        },
    },
    {
        path: "/recipe/edit/:id", name: "editRecipePage", component: EditRecipePage,
        beforeEnter: async (to, from, next) => {
            (await checkAuth()) ? next() : next({ name: "login" });
        },
    }
]
