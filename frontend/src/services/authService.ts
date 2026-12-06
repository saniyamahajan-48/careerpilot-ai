
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";

import { auth } from "../config/firebase";

// Register a new user
export const registerUser = async (
  fullName: string,
  email: string,
  password: string
) => {
  const userCredential =
    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  await updateProfile(userCredential.user, {
    displayName: fullName,
  });

  return userCredential.user;
};

// Login an existing user
export const loginUser = async (
  email: string,
  password: string
) => {
  const userCredential =
    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  return userCredential.user;
};

// Logout the current user
export const logoutUser = async () => {
  await signOut(auth);
};

// Send password reset email
export const resetPassword = async (email: string) => {
  await sendPasswordResetEmail(auth, email);
};

// Retrieve Firebase ID token
export const getUserToken = async () => {
  const user = auth.currentUser;

  if (!user) {
    return null;
  }

  return await user.getIdToken();
};
