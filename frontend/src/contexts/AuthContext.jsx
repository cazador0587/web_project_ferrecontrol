import { useEffect, useRef, useState } from "react";
import { auth } from "../services/auth";
import { getToken, removeToken, setToken } from "../utils/token";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(() => Boolean(getToken()));
  const sessionVersionRef = useRef(0);

  const login = async (credentials) => {
    const data = await auth.login(credentials);

    sessionVersionRef.current += 1;

    setToken(data.token);
    setUser(data.user);
    setIsLoading(false);

    return data;
  };

  const logout = () => {
    sessionVersionRef.current += 1;

    removeToken();
    setUser(null);
    setIsLoading(false);
  };

  useEffect(() => {
    const handleSessionExpired = () => {
      if (!getToken()) {
        return;
      }

      sessionVersionRef.current += 1;

      removeToken();
      setUser(null);
      setIsLoading(false);
    };

    window.addEventListener(
      "ferrecontrol:session-expired",
      handleSessionExpired,
    );

    return () => {
      window.removeEventListener(
        "ferrecontrol:session-expired",
        handleSessionExpired,
      );
    };
  }, []);

  useEffect(() => {
    const token = getToken();

    if (!token) {
      return;
    }

    const sessionVersion = sessionVersionRef.current;

    auth
      .getCurrentUser()
      .then((data) => {
        if (sessionVersionRef.current !== sessionVersion) {
          return;
        }

        if (getToken() !== token) {
          return;
        }

        setUser(data.user);
      })
      .catch(() => {
        if (sessionVersionRef.current !== sessionVersion) {
          return;
        }

        if (getToken() !== token) {
          return;
        }

        removeToken();
        setUser(null);
      })
      .finally(() => {
        if (sessionVersionRef.current === sessionVersion) {
          setIsLoading(false);
        }
      });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
