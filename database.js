// Firebase Config
var firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "todoapp-72c61.firebaseapp.com",
  databaseURL: "https://todoapp-72c61-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "todoapp-72c61",
  storageBucket: "todoapp-72c61.appspot.com",
  messagingSenderId: "861670143343",
  appId: "1:861670143343:web:7f956c864c1ea67fcaa49a"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
var database = firebase.database();
