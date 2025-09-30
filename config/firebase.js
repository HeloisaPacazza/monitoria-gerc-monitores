import firebase from "firebase";

const firebaseConfig = {
  apiKey: "AIzaSyDyw8W_s0mLXgkKSCHIYUlvVrV2LPQBI20",
  authDomain: "monitores-d606c.firebaseapp.com",
  databaseURL: "https://monitores-d606c-default-rtdb.firebaseio.com",
  projectId: "monitores-d606c",
  storageBucket: "monitores-d606c.appspot.com",
  messagingSenderId: "875365853367",
  appId: "1:875365853367:web:ceffc3afb8c47e95394532"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const database = firebase.database();
