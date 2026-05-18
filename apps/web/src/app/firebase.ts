import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCwkCzNyY2qFowlMrtKrrOZP5fskmS4BW4",
  authDomain: "homis-d5f07.firebaseapp.com",
  projectId: "homis-d5f07",
  storageBucket: "homis-d5f07.firebasestorage.app",
  messagingSenderId: "196420605699",
  appId: "1:196420605699:web:c2f0a7f640f03e6c663b36"
};

export const firebaseApp = initializeApp(firebaseConfig);
export const firestore = getFirestore(firebaseApp);

