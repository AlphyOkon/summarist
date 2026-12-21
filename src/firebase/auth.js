
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInAnonymously,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "./firebase";

// Register a new user
export const registerUser = async (name, email, password) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await updateProfile(userCredential.user, {
    displayName: name,
  });

  return userCredential.user;
};

// Login an existing user
export const loginUser = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return userCredential.user;
};

// Login as a guest
export const guestLogin = async () => {
  const userCredential = await signInAnonymously(auth);

  return userCredential.user;
};

// Logout
export const logoutUser = async () => {
  await signOut(auth);
};

// Send password reset email
export const resetPassword = async (email) => {
  await sendPasswordResetEmail(auth, email);
};

// Listen for authentication changes
export const listenToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, callback);
};