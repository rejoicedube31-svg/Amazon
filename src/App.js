
import './App.css';

import { Redirect, Route, Switch } from 'react-router-dom';
import Header from './components/layout/Header';
import Home from './components/Home';
import Products from './components/Products';
import ProductDetails from './components/ProductDetails';
import Login from './components/layout/Login';
import NotFound from './components/NotFound'; 
import { useState, useEffect } from 'react';
import AuthContext from './context/authContext';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const userInfo = localStorage.getItem('isLoggedIn');
    if (userInfo) {
      setIsLoggedIn(true);
    }
  }, []);

  const logInHandler = (email, password) => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);
  };

  const logOutHandler = (email, password) => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
  };


  return (
    <AuthContext.Provider value={{isLoggedIn: isLoggedIn}}>
      <Header onLogout={logOutHandler} />
      <main>
        <Switch>
          <Route path='/' exact>
            <Redirect to='/Home' />
          </Route>
          <Route path='/Home'>
        <Home />
        </Route>
        <Route path='/products'exact>
          <Products />
        </Route>
        <Route path='/products/:id'>
          <ProductDetails />
        </Route>
        <Route path='/login'>
          <Login onLogin={logInHandler} />
        </Route>
        <Route path='*'>
          <NotFound />
        </Route>
        </Switch>
      </main>
      
    </AuthContext.Provider>
  );
}

export default App;
