import {createContext} from 'react';

const AuthContext = createContext({
    isLoggedIn: false, onLogOut: () => {}, 
    onLogOut: () => {} 
, onLogin: (email, password) => {}
});

export const AuthProvider = (props) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    return <AuthContext.Provider>{props.children}</AuthContext.Provider>
};

export default AuthContext;