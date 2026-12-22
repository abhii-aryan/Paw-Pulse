// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD93U37ShOAOJlCjURJ7Yh-RqP1zZAFwLs",
  authDomain: "paw-pulse-f478d.firebaseapp.com",
  projectId: "paw-pulse-f478d",
  storageBucket: "paw-pulse-f478d.firebasestorage.app",
  messagingSenderId: "865108776533",
  appId: "1:865108776533:web:ec30fdb223cd95b889e6dc",
  measurementId: "G-08B1MESB9M"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const messagesRef = firebase.database().ref("reportForm");

window.saveReport = function(report) {
  return messagesRef.push(report);
};