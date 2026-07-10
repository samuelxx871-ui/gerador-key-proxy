import {
  db,
  doc,
  getDoc,
  updateDoc,
  addDoc,
  collection,
  getDocs,
  query,
  where,
  serverTimestamp
} from "./firebase.js";

const uid = localStorage.getItem("uid");

if (!uid) {
    location.href = "index.html";
}

async function carregarDados() {

    const usuarioRef = doc(db, "usuarios", uid);
    const usuarioSnap = await getDoc(usuarioRef);

    if (!usuarioSnap.exists()) {
        alert("Usuário não encontrado.");
        location.href = "index.html";
        return;
    }

    const dados = usuarioSnap.data();

    document.getElementById("nomeUsuario").innerHTML =
        "👤 " + dados.usuario;

    document.getElementById("creditos").innerHTML =
        Number(dados.creditos || 0).toFixed(2);

    carregarHistorico();
}

window.solicitarKey = async function(tipo, custo){

    const usuarioRef = doc(db,"usuarios",uid);
    const usuarioSnap = await getDoc(usuarioRef);

    const usuario = usuarioSnap.data();

    if(Number(usuario.creditos) < custo){
        alert("Créditos insuficientes.");
        return;
    }

    await updateDoc(usuarioRef,{
        creditos:Number(usuario.creditos)-custo,
        keys:(usuario.keys || 0)+1
    });

    await addDoc(collection(db,"solicitacoes"),{
        uid:uid,
        usuario:usuario.usuario,
        tipo:tipo,
        custo:custo,
        status:"Aguardando",
        key:"",
        data:serverTimestamp()
    });

    alert("Solicitação enviada com sucesso!");

    carregarDados();

}

async function carregarHistorico(){

    const lista=document.getElementById("chat");

    lista.innerHTML="";

    const q=query(
        collection(db,"solicitacoes"),
        where("uid","==",uid)
    );

    const snap=await getDocs(q);

    snap.forEach((doc)=>{

        const d=doc.data();

        lista.innerHTML += `
        <div class="card">

        <b>🔑 ${d.tipo}</b><br><br>

        Status:
        <b>${d.status}</b>

        <br><br>

        ${
            d.key
            ?
            "<b>KEY:</b><br>"+d.key
            :
            "⏳ Aguardando administrador."
        }

        </div>
        `;

    });

}

window.enviarMensagem = async function(){

    const texto=document.getElementById("mensagem").value.trim();

    if(texto=="") return;

    await addDoc(collection(db,"mensagens"),{

        uid:uid,
        autor:"usuario",
        texto:texto,
        data:serverTimestamp()

    });

    document.getElementById("mensagem").value="";

    alert("Mensagem enviada.");

}

carregarDados();