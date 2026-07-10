import {
  db,
  collection,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  addDoc,
  query,
  where,
  serverTimestamp
} from "./firebase.js";

let usuarioSelecionado = "";

async function carregarPainel(){

    let usuarios = 0;
    let pendentes = 0;
    let totalCreditos = 0;

    const listaUsuarios = document.getElementById("listaUsuarios");
    const listaSolicitacoes = document.getElementById("listaSolicitacoes");

    listaUsuarios.innerHTML = "";
    listaSolicitacoes.innerHTML = "";

    const snapUsuarios = await getDocs(collection(db,"usuarios"));

    snapUsuarios.forEach((docu)=>{

        usuarios++;

        const d = docu.data();

        totalCreditos += Number(d.creditos || 0);

        listaUsuarios.innerHTML += `
        <tr>

        <td>${d.usuario}</td>

        <td>${Number(d.creditos).toFixed(2)}</td>

        <td>${d.keys || 0}</td>

        <td>

        <button onclick="addCredito('${docu.id}')">+</button>

        <button onclick="remCredito('${docu.id}')">-</button>

        </td>

        </tr>
        `;

    });

    document.getElementById("totalUsuarios").innerHTML = usuarios;
    document.getElementById("creditosSistema").innerHTML = totalCreditos.toFixed(2);

    const snapSolicitacoes = await getDocs(collection(db,"solicitacoes"));

    snapSolicitacoes.forEach((docu)=>{

        const d = docu.data();

        if(d.status=="Aguardando") pendentes++;

        listaSolicitacoes.innerHTML += `
        <tr>

        <td>${d.usuario}</td>

        <td>${d.tipo}</td>

        <td>${d.status}</td>

        <td>

        <button onclick="enviarKey('${docu.id}','${d.uid}')">

        Enviar

        </button>

        <button onclick="abrirChat('${d.uid}')">

        Chat

        </button>

        </td>

        </tr>
        `;

    });

    document.getElementById("pendentes").innerHTML = pendentes;

}

window.addCredito = async(id)=>{

    const valor = Number(prompt("Adicionar créditos"));

    if(!valor) return;

    const ref = doc(db,"usuarios",id);

    const snap = await getDoc(ref);

    const dados = snap.data();

    await updateDoc(ref,{
        creditos:Number(dados.creditos)+valor
    });

    carregarPainel();

}

window.remCredito = async(id)=>{

    const valor = Number(prompt("Remover créditos"));

    if(!valor) return;

    const ref = doc(db,"usuarios",id);

    const snap = await getDoc(ref);

    const dados = snap.data();

    await updateDoc(ref,{
        creditos:Math.max(0,Number(dados.creditos)-valor)
    });

    carregarPainel();

}

window.enviarKey = async(id,uid)=>{

    const key = prompt("Digite a KEY");

    if(!key) return;

    await updateDoc(doc(db,"solicitacoes",id),{

        status:"Entregue",

        key:key

    });

    await addDoc(collection(db,"mensagens"),{

        uid:uid,

        autor:"admin",

        texto:"Sua KEY:\n"+key,

        data:serverTimestamp()

    });

    alert("KEY enviada!");

    carregarPainel();

}

window.abrirChat = async(uid)=>{

    usuarioSelecionado = uid;

    const chat = document.getElementById("chatAdmin");

    chat.innerHTML = "";

    const q = query(
        collection(db,"mensagens"),
        where("uid","==",uid)
    );

    const snap = await getDocs(q);

    snap.forEach((m)=>{

        const d = m.data();

        chat.innerHTML += `
        <div class="${d.autor=="admin"?"msg-admin":"msg-user"}">
        ${d.texto}
        </div>
        `;

    });

}

window.enviarMensagemAdmin = async()=>{

    const texto = document.getElementById("mensagemAdmin").value.trim();

    if(texto=="" || usuarioSelecionado=="") return;

    await addDoc(collection(db,"mensagens"),{

        uid:usuarioSelecionado,

        autor:"admin",

        texto:texto,

        data:serverTimestamp()

    });

    document.getElementById("mensagemAdmin").value="";

    abrirChat(usuarioSelecionado);

}

carregarPainel();