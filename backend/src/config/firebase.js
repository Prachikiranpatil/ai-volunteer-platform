const admin = require('firebase-admin');
const path = require('path');

let db;

try {
  // To connect fully, you need a serviceAccountKey.json downloaded from Firebase console
  // and set in the GOOGLE_APPLICATION_CREDENTIALS env var or explicitly here.
  const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || path.join(__dirname, '../../serviceAccountKey.json');
  admin.initializeApp({
    credential: admin.credential.cert(require(serviceAccountPath))
  });
  db = admin.firestore();
  console.log('Firebase connected');
} catch (error) {
  console.warn('⚠️ Firebase Admin Initialization Warning: serviceAccountKey.json not found or invalid.');
  console.warn('⚠️ Starting with mocked local in-memory database fallback for development purposes.');
  
  // Mock DB for local dev without a real firebase project
  db = {
    _collections: {},
    collection(name) {
      if (!this._collections[name]) {
        this._collections[name] = [];
      }
      return {
        add: async (data) => {
          const id = Date.now().toString() + Math.random().toString(36).substring(2);
          const doc = { id, data: () => data };
          this._collections[name].push(doc);
          return { id };
        },
        get: async () => {
          return {
            docs: this._collections[name].map(doc => ({
              id: doc.id,
              data: doc.data
            }))
          };
        }
      };
    }
  };
}

module.exports = { admin, db };
