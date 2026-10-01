import React, { useContext } from 'react';
import { AuthContext } from '../../../Context/AuthContext';

const AuthHooks = () => {



    

    const value = useContext(AuthContext)
    return value;
};

export default AuthHooks;