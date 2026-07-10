import {
  db,
  collection,
  addDoc
} from "./firebase.js";

window.cadastrar = async function () {

  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const creditos = Number(document.getElementById("creditos").value);
  const admin = document.getElementById("admin").checked;
  const msg = document.getElementById("msg");

  if (!usuario || !senha) {
    msg.innerHTML = "Preencha todos os campos.";
    return;
  }

  try {

    await addDoc(collection(db, "usuarios"), {
      usuario: usuario,
      senha: senha,
      creditos: creditos || 0,
      admin: admin,
      keys: 0,
      criadoEm: new Date()
    });

    msg.innerHTML = "Usuário cadastrado com sucesso!";

    document.getElementById("usuario").value = "";
    document.getElementById("senha").value = "";
    document.getElementById("creditos").value = "";
    document.getElementById("admin").checked = false;

  } catch (e) {
    console.error(e);
    msg.innerHTML = "Erro ao cadastrar usuário.";
  }

}