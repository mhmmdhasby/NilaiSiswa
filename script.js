import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDlNbZdUCe-U1dqgneFhunRq-4kx_BjSu0",
  authDomain: "uasgenap2026-c8005.firebaseapp.com",
  projectId: "uasgenap2026-c8005",
  storageBucket: "uasgenap2026-c8005.firebasestorage.app",
  messagingSenderId: "142626759564",
  appId: "1:142626759564:web:1da0730024a220de81eca9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.simpanData = async function () {
  try {
    await addDoc(collection(db, "siswa"), {
      nama: "Hasby",
      kelas: "XI RPL"
    });

    alert("Data berhasil disimpan");
  } catch (error) {
    console.log(error);
    alert("Error: " + error.message);
  }
}