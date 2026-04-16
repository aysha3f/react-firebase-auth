
import React, { use } from 'react';
import { AuthContext } from '../../Context/AuthContext/AuthContext';

const Home = () => {
  const authInfo = use(AuthContext);
  console.log(authInfo);
  
    return (
        <div>
            <h2>THis is the Home component</h2>
        </div>
    );
};

export default Home;