import React, {useState, useRef, useEffect} from 'react'
import { Link } from 'react-router-dom'
import './Login.css'


const Login = () => {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const emailRef = useRef();
  const passwordRef = useRef();

  

  useEffect(() => {const user = localStorage.getItem('isLoggedIn');

  if (user) {
    setIsLoggedIn(true);
  }}, [])

  

  // const [email, setEmail] = useState('');
  // const [password, setPassword] = useState('');

  // const emailChangeHandler = (e) => {
  //   setEmail(e.target.value);
  // }

  // const passwordChangeHandler = (e) => {
  //   setPassword(e.target.value);
  // }

  const signIn = (e) => {
    e.preventDefault();
    const enteredEmail = emailRef.current.value;
    const enteredPassword = passwordRef.current.value;
    console.log("Entered Email: ", enteredEmail);
    console.log("Entered Password: ", enteredPassword);
    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);

  };

  const signOut = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    passwordRef.current.value = '';
    emailRef.current.value = '';
  }

  return (
    <div className='login'>
      {isLoggedIn && (
      <p>You are logged in!<button onClick={signOut}
      >Sign out</button> </p>
      )}  
      <Link to="/">
        <img className='login_logo' src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png" alt="Amazon Logo"
        />
      
      </Link>

      <div className='login_container'>
        <h1>Sign-in</h1>
        <form>
          <h5>E-mail</h5>
          <input type='text'
          ref={emailRef}/>
          
          <h5>Password</h5>
          <input type='password' 
          ref={passwordRef}/>
          <button type="submit" className='login_signInButton' onClick={signIn}>
            Sign In
            </button>
        </form> 
        <p>
          By signing-in you agree to the AMAZON FAKE CLONE Conditions of <br></br>
          Use & Sale. Please see our Privacy Notice, our Cookies Notice and <br></br>
          our Interest-Based Ads Notice.
        </p>
        <button className='login_registerButton'>Create your Amazon Account</button>
      </div>
       
    </div>
  )
}

export default Login