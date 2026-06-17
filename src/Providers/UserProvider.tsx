import { UserContext } from "../Contexts/UserContext";
import type { User } from "../Types/User";
import { useState, useEffect, type ReactNode } from "react";
import Loading from "../UI/Loading";
import axios from "axios";

type ChildrenProp = {
  children: ReactNode;
};

function UserProvider({ children }: ChildrenProp) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const token = localStorage.getItem("token");

  function handleLogOut() {
    setUser(null);
    localStorage.removeItem("token");
  }

  useEffect(() => {
    if (token) {
      axios
        .get("https://r5ftltl6sj.execute-api.us-east-1.amazonaws.com/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setUser(res.data.user);
          setLoading(false);
        })
        .catch((err) => {
          console.log("Login first", err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    console.log(user);
  }, [user]);

  if (loading) {
    return (
      <>
        <div className="w-screen h-screen flex items-center justify-center">
          <Loading />
        </div>
      </>
    );
  }

  return (
    <>
      <UserContext.Provider value={{ user, setUser, handleLogOut }}>
        {children}
      </UserContext.Provider>
    </>
  );
}

export default UserProvider;
