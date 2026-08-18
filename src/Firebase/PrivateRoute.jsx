import { use } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {

const location=useLocation()

const {user, loading}=use(AuthContext)


if(loading){
    return <div>
        <span className="loading loading-infinity loading-md"></span>
        <span className="loading loading-infinity loading-lg"></span>
        <span className="loading loading-infinity loading-xl"></span>
        </div>
}


if(user){

    return children
}



    return <Navigate state={location.pathname} to={"/auth/login"}></Navigate>
};

export default PrivateRoute;