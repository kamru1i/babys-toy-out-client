import { useEffect, useState } from "react";
import app from "../firebase/firebase.config";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { AuthContext } from "./AuthContext";

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export const DEMO_EMAIL = "demo@babystoyout.com";
const DEMO_PASS = "Demo@123456";
const DEMO_DISPLAY_NAME = "Demo Collector";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password).catch(
      (err) => {
        setLoading(false);
        throw err;
      }
    );
  };

  const logInUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password).catch((err) => {
      setLoading(false);
      throw err;
    });
  };

  const demoLogin = async () => {
    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, DEMO_EMAIL, DEMO_PASS);
      if (!cred.user.displayName) {
        await updateProfile(cred.user, { displayName: DEMO_DISPLAY_NAME });
        setUser(auth.currentUser);
      }
      return cred;
    } catch (err) {
      if (
        err?.code === "auth/invalid-credential" ||
        err?.code === "auth/user-not-found"
      ) {
        try {
          const cred = await createUserWithEmailAndPassword(
            auth,
            DEMO_EMAIL,
            DEMO_PASS
          );
          await updateProfile(cred.user, { displayName: DEMO_DISPLAY_NAME });
          setUser(auth.currentUser);
          return cred;
        } catch (createErr) {
          setLoading(false);
          throw createErr;
        }
      }
      setLoading(false);
      throw err;
    }
  };

  const googleLogin = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider).catch((err) => {
      setLoading(false);
      throw err;
    });
  };

  const logOutUser = () => {
    setLoading(true);
    return signOut(auth).catch((err) => {
      setLoading(false);
      throw err;
    });
  };

  const updateUserProfile = async (displayName, photoURL) => {
    if (!auth.currentUser) {
      return;
    }
    await updateProfile(auth.currentUser, {
      displayName,
      photoURL,
    });
    setUser(auth.currentUser);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const authInfo = {
    user,
    loading,
    createUser,
    logInUser,
    demoLogin,
    googleLogin,
    logOutUser,
    updateUserProfile,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
