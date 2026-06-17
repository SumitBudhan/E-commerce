import { Navigate } from "react-router-dom";
import { withUser } from "../Components/HOC/WithProvider";
import type { User } from "../Types/User";
import type { ReactNode } from "react";

export type RouteType = {
  user: User | null;
  children: ReactNode;
};

function AuthRoute({ user, children }: RouteType) {
  if (user) {
    return <Navigate to="/products" />;
  }
  return children;
}

export default withUser(AuthRoute);
