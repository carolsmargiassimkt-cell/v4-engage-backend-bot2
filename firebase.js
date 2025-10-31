const admin = require("firebase-admin");
const serviceAccount = require("./firebase-key.json"); 

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  //databaseURL: "https://SEU_PROJETO-default-rtdb.firebaseio.com" 
});

module.exports = admin;
