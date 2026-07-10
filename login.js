import {
  db,
  collection,
  getDocs
} from "./firebase.js";

window.login = async function () {

  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const msg = document.getElementById("msg");

  msg.innerHTML = "Entrando...";

  // LOGIN DO DONO
  if (usuario === "Admin" && senha === "123456") {
    localStorage.setItem("admin", "true");
    localStorage.setItem("usuario", "Admin");
    location.href = "admin.html";
    return;
  }

  try {

    const snap = await getDocs(collection(db, "usuarios"));

    let encontrado = false;

    snap.forEach((doc) => {

      const dados = doc.data();

      if (
        dados.usuario === usuario &&
        dados.senha === senha
      ) {

        encontrado = true;

        localStorage.setItem("uid", doc.id);
        localStorage.setItem("usuario", dados.usuario);
        localStorage.setItem("admin", "false");

        location.href = "painel.html";
      }

    });

    if (!encontrado) {
      msg.innerHTML = "Usuário ou senha inválidos.";
    }

  } catch (e) {
    console.error(e);
    msg.innerHTML = "Erro ao conectar com o Firebase.";
  }

}