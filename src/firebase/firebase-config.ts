import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
	apiKey: "AIzaSyBKJJokG0yBEZq7ykqJKXTJlikULX5VO8o",
	authDomain: "freecell-f2905.firebaseapp.com",
	projectId: "freecell-f2905",
	storageBucket: "freecell-f2905.firebasestorage.app",
	messagingSenderId: "269990526661",
	appId: "1:269990526661:web:6893937679db93893f3aac",
	measurementId: "G-FFG4J2F0E8",
};

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
