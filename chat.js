import {
  db,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp
} from "./firebase.js";

const chat = document.getElementById("chat");

export async function carregarChat(uid){

    if(!chat) return;

    chat.innerHTML="";

    const q = query(
        collection(db,"mensagens"),
        orderBy("data")
    );

    const snap = await getDocs(q);

    snap.forEach((doc)=>{

        const dados = doc.data();

        if(dados.uid !== uid) return;

        const div = document.createElement("div");

        if(dados.autor==="admin"){
            div.className="msg-admin";
        }else{
            div.className="msg-user";
        }

        div.innerHTML=dados.texto;

        chat.appendChild(div);

    });

    chat.scrollTop=chat.scrollHeight;

}

export async function enviarMensagem(uid,autor,texto){

    await addDoc(collection(db,"mensagens"),{

        uid:uid,

        autor:autor,

        texto:texto,

        data:serverTimestamp()

    });

}