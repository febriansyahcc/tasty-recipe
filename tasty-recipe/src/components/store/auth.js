import axios from "axios";
import Cookies from "js-cookie";
export default {
    namespaced: true,
    state() {
        return {
            token: Cookies.get("jwt") || null,
            userLogin: {},
            isLogin: Cookies.get("jwt") ? true : false,
            tokenExpirationDate: Cookies.get("tokenExpirationDate") || null
        }
    },
    mutations: {
        setUserLogout(state) {
            state.token = null
            state.userLogin = {}
            state.isLogin = false
            state.tokenExpirationDate = null
            Cookies.remove("jwt");
            Cookies.remove("tokenExpirationDate");
            Cookies.remove("UID");
        },
        setToken(state, payload) {
            state.token = payload.idToken
            state.tokenExpirationDate = payload.expiresIn
            Cookies.set("jwt", payload.idToken)
            Cookies.set("tokenExpirationDate", payload.expiresIn)
        },
        setUserLogin(state, payload) {
            state.userLogin = payload.userData
            state.isLogin = payload.loginStatus
        }
    },
    actions: {
        async getRegisterData({ commit }, payload) {
            const APIkey = "AIzaSyCnWd3fEIcN2Srpx_ZNT4RuIGE4LDjRT6E";
            const authUrl =
                "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key="
            try {
                const { data } = await axios.post(authUrl + APIkey, {
                    email: payload.email,
                    password: payload.password,
                    returnSecureToken: true,
                });
                
                const userRecord = {
                    userId: data.localId,
                    firstname: payload.firstname,
                    lastname: payload.lastname,
                    email: payload.email,
                    imageLink: payload.imageLink,
                };
                
                await axios.post(
                    "https://recipe-vue-batch2-default-rtdb.firebaseio.com/user.json",
                    userRecord
                );
                
                commit("setToken", {
                    idToken: data.idToken,
                    expiresIn: new Date().getTime() + Number.parseInt(data.expiresIn) * 1000
                });
                
                commit("setUserLogin", {
                    userData: userRecord,
                    loginStatus: true
                });
                
                Cookies.set("UID", data.localId);
            } catch (err) {
                console.log(err);
                throw err;
            }
        },
        async getLoginData({ commit, dispatch }, payload) {
            const APIkey = "AIzaSyCnWd3fEIcN2Srpx_ZNT4RuIGE4LDjRT6E";
            const authUrl =
                "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key="
            try {
                const { data } = await axios.post(authUrl + APIkey, {
                    email: payload.email, password: payload.password, returnSecureToken: true,
                });
                commit("setToken", {
                    idToken: data.idToken,
                    expiresIn: new Date().getTime() + Number.parseInt(data.expiresIn) * 1000
                });
                await dispatch("getUser", data.localId)
            } catch (err) {
                console.log(err)
            }
        },
        async getUser({ commit }, payload) {
            try {
                const { data } = await axios.get(
                    `https://recipe-vue-batch2-default-rtdb.firebaseio.com/user.json`)
                for (let key in data) {
                    if (data[key].userId === payload) {
                        Cookies.set("UID", data[key].userId)
                        commit("setUserLogin",
                            { userData: data[key], loginStatus: true }
                        )
                    }
                }
            } catch (err) {
                console.log(err)
            }
        }
    }
}
