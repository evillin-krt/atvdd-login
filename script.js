// ======================
// IMPORTAÇÕES DO FIREBASE
// ======================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

// ======================
// CONFIGURAÇÃO FIREBASE
// ======================

const firebaseConfig = {
    apiKey: "AIzaSyAwb6WDcTXijSMUHr53qPtQhTzzQfc95NI",
    authDomain: "site-da-evillin.firebaseapp.com",
    projectId: "site-da-evillin",
    storageBucket: "site-da-evillin.firebasestorage.app",
    messagingSenderId: "273734342512",
    appId: "1:273734342512:web:70e0b71e83a39719cf61b5",
    measurementId: "G-1D2N4L5PS6"
};

// ======================
// INICIALIZAÇÃO
// ======================

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ======================
// ELEMENTOS DAS TELAS
// ======================

const login = document.getElementById("login");
const register = document.getElementById("register");

// ======================
// TROCAR TELAS
// ======================

window.showRegister = function () {
    login.classList.remove("active");
    register.classList.add("active");
}

window.showLogin = function () {
    register.classList.remove("active");
    login.classList.add("active");
}

// ======================
// CADASTRO
// ======================

window.cadastrar = function () {

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("cadastroEmail").value.trim();
    const senha = document.getElementById("cadastroSenha").value;
    const confirmar = document.getElementById("confirmarSenha").value;

    if (nome === "") {
        alert("Digite seu nome.");
        return;
    }

    if (email === "") {
        alert("Digite um e-mail.");
        return;
    }

    if (senha.length < 6) {
        alert("A senha deve ter pelo menos 6 caracteres.");
        return;
    }

    if (senha !== confirmar) {
        alert("As senhas não coincidem.");
        return;
    }

    createUserWithEmailAndPassword(auth, email, senha)
        .then(() => {

            alert("Cadastro realizado com sucesso!");

            document.getElementById("nome").value = "";
            document.getElementById("cadastroEmail").value = "";
            document.getElementById("cadastroSenha").value = "";
            document.getElementById("confirmarSenha").value = "";

            showLogin();

        })
        .catch((error) => {

            switch (error.code) {

                case "auth/email-already-in-use":
                    alert("Este e-mail já está cadastrado.");
                    break;

                case "auth/invalid-email":
                    alert("E-mail inválido.");
                    break;

                case "auth/weak-password":
                    alert("Senha muito fraca.");
                    break;

                default:
                    alert(error.message);

            }

        });

}

// ======================
// LOGIN
// ======================

window.entrar = function () {

    const email = document.getElementById("loginEmail").value.trim();
    const senha = document.getElementById("loginSenha").value;

    if (email === "" || senha === "") {
        alert("Preencha todos os campos.");
        return;
    }

    signInWithEmailAndPassword(auth, email, senha)

        .then(() => {

            alert("Login realizado com sucesso!");

            window.location.href = "home.html";

        })

        .catch(() => {

            alert("E-mail ou senha incorretos.");

        });

}

// ======================
// ESQUECI A SENHA
// ======================

window.esqueceuSenha = function () {

    const email = prompt("Digite seu e-mail:");

    if (!email) return;

    sendPasswordResetEmail(auth, email)

        .then(() => {

            alert("E-mail de recuperação enviado!");

        })

        .catch((error) => {

            switch (error.code) {

                case "auth/user-not-found":
                    alert("Nenhum usuário encontrado com esse e-mail.");
                    break;

                case "auth/invalid-email":
                    alert("E-mail inválido.");
                    break;

                default:
                    alert("Não foi possível enviar o e-mail.");

            }

        });

}