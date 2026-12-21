
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

// Create or update a user's profile.
export const saveUserProfile = async (user) => {
  if (!user) throw new Error("A user is required.");

  const userRef = doc(db, "users", user.uid);

  await setDoc(
    userRef,
    {
      uid: user.uid,
      displayName: user.displayName || "",
      email: user.email || "",
      updatedAt: new Date(),
    },
    { merge: true }
  );
};

// Retrieve a user's profile.
export const getUserProfile = async (userId) => {
  const userRef = doc(db, "users", userId);
  const userSnapshot = await getDoc(userRef);

  return userSnapshot.exists() ? userSnapshot.data() : null;
};
