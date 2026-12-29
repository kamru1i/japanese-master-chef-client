import { useCallback, useEffect, useMemo, useState } from "react";
import {
  GithubAuthProvider,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import app from "../firebase/firebase.config";
import { AuthContext } from "./AuthContext";

const auth = app ? getAuth(app) : null;
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const getUnconfiguredError = () =>
  new Error(
    "Firebase authentication is not configured. Please check your environment variables."
  );

const AuthProviders = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));

  const createUser = useCallback(async (email, password) => {
    if (!auth) throw getUnconfiguredError();
    setLoading(true);
    try {
      return await createUserWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  }, []);

  const signIn = useCallback(async (email, password) => {
    if (!auth) throw getUnconfiguredError();
    setLoading(true);
    try {
      return await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  }, []);

  const signInGoogle = useCallback(async () => {
    if (!auth) throw getUnconfiguredError();
    setLoading(true);
    try {
      return await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  }, []);

  const signInGitHub = useCallback(async () => {
    if (!auth) throw getUnconfiguredError();
    setLoading(true);
    try {
      return await signInWithPopup(auth, githubProvider);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  }, []);

  const updateUserProfile = useCallback(async (displayName, photoURL) => {
    if (!auth || !auth.currentUser) throw getUnconfiguredError();
    await updateProfile(auth.currentUser, {
      displayName,
      photoURL: photoURL || null,
    });
    setUser({ ...auth.currentUser });
  }, []);

  const logOut = useCallback(async () => {
    if (!auth) return;
    setLoading(true);
    try {
      await signOut(auth);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!auth) return undefined;
    const unsubscribe = onAuthStateChanged(auth, (loggedUser) => {
      setUser(loggedUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const authInfo = useMemo(
    () => ({
      user,
      loading,
      createUser,
      signIn,
      signInGoogle,
      signInGitHub,
      updateUserProfile,
      logOut,
    }),
    [
      user,
      loading,
      createUser,
      signIn,
      signInGoogle,
      signInGitHub,
      updateUserProfile,
      logOut,
    ]
  );

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProviders;
