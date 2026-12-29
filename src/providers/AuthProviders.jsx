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

const DEMO_STORAGE_KEY = "jmc_demo_user";
const DEMO_USER = {
  uid: "demo-reviewer",
  displayName: "Demo Reviewer",
  email: "demo@masterchef.app",
  photoURL: null,
  isDemo: true,
};

function readDemoSession() {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(DEMO_STORAGE_KEY) ? DEMO_USER : null;
  } catch {
    return null;
  }
}

function saveDemoSession(enabled) {
  if (typeof window === "undefined") return;
  try {
    if (enabled) {
      window.sessionStorage.setItem(DEMO_STORAGE_KEY, "1");
    } else {
      window.sessionStorage.removeItem(DEMO_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

const auth = app ? getAuth(app) : null;
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const getUnconfiguredError = () =>
  new Error(
    "Firebase authentication is not configured. Please check your environment variables."
  );

const AuthProviders = ({ children }) => {
  const [user, setUser] = useState(() => (auth ? null : readDemoSession()));
  const [loading, setLoading] = useState(Boolean(auth));

  const createUser = useCallback(async (email, password) => {
    if (!auth) throw getUnconfiguredError();
    saveDemoSession(false);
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
    saveDemoSession(false);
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
    saveDemoSession(false);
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
    saveDemoSession(false);
    setLoading(true);
    try {
      return await signInWithPopup(auth, githubProvider);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  }, []);

  const signInAsDemo = useCallback(async () => {
    saveDemoSession(true);
    setUser(DEMO_USER);
    setLoading(false);
    return { user: DEMO_USER };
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
    saveDemoSession(false);
    if (!auth || !auth.currentUser) {
      setUser(null);
      setLoading(false);
      return;
    }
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
      if (loggedUser) {
        saveDemoSession(false);
        setUser(loggedUser);
      } else {
        setUser(readDemoSession());
      }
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
      signInAsDemo,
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
      signInAsDemo,
      updateUserProfile,
      logOut,
    ]
  );

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProviders;
