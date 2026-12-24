import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "fir-f0393.firebaseapp.com",
  projectId: "fir-f0393",
  storageBucket: "fir-f0393.firebasestorage.app",
  messagingSenderId: "147456548526",
  appId: "1:147456548526:web:3b3f3a66e4309d8880d73f",
  measurementId: "G-9Y6WNQN7E0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const form = document.getElementById("student-form");
const nameInput=document.getElementById("name");
const ageInput=document.getElementById("age");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const userData = {
        name: nameInput.value,
        age: parseInt(ageInput.value)
    };

    try {

        await addDoc(collection(db, "students"), userData);

        alert("Student Added Successfully!");

        nameInput.value = "";
        ageInput.value = "";

    } catch (error) {

        console.error("Error adding document:", error);

    }

});