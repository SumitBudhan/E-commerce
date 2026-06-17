// withRouter.tsx
import { useParams, useNavigate, useLocation } from "react-router-dom";

export function withRouter(Component: any) {
  return (props: any) => {
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    return <Component {...props} params={params} navigate={navigate} location={location} />;
  };
}