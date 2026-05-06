import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext/AuthContext';
import { Navigate } from 'react-router';
import { useLocation } from 'react-router';




const PrivateRouter = ({children}) => {
  const {user , loading} = use(AuthContext);
  const location = useLocation();
  console.log(location);
  
  if(loading){
    return <span className="loading loading-spinner text-success"></span>;
  }
  if(user){
    return children;
  }
    return <Navigate state={location?.pathname} to='/login'></Navigate>
};

export default PrivateRouter;