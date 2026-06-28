import React, { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chats";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);

      if (u) {
        await updateDoc(doc(db, "users", u.uid), {
          online: true,
        });
      }
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    const handleOffline = async () => {
      if (auth.currentUser) {
        await updateDoc(doc(db, "users", auth.currentUser.uid), {
          online: false,
          lastSeen: new Date(),
        });
      }
    };

    window.addEventListener("beforeunload", handleOffline);
    return () => window.removeEventListener("beforeunload", handleOffline);
  }, []);

  if (user) return <Chat user={user} />;

  return <Login setUser={setUser} />;
}

export default App;