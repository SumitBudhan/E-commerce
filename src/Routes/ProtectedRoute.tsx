import { Navigate } from "react-router-dom";
import { withUser } from "../Components/HOC/WithProvider";
import type { RouteType } from "./AuthRoute";

function ProtectedRoute({user, children}: RouteType){
    if(!user){
        return <Navigate to='/login'/>
    }
    return children;
}

export default withUser(ProtectedRoute);