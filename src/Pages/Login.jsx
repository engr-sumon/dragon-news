import React, { use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Firebase/AuthProvider';

const Login = () => {

  const location=useLocation()
  const navigate=useNavigate()




  const {logIn}=use(AuthContext)


  const handleLogin=(e)=>{
  e.preventDefault()
  const email=e.target.email.value;
  const password=e.target.password.value;

  logIn(email, password).then(() => {
    // Signed in 
    alert("sing in successfull")

    navigate(`${location.state?location.state:"/"}`)
    
  })
  .catch((error) => {
    alert(error.message)
  });


  }



    return (
         <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl mx-auto">
            <h1 className='text-center text-4xl font-semibold p-4'>Log in your account</h1>
            <hr className="w-[350px] mx-auto border-gray-300" />
      <div className="card-body">


        <form onSubmit={handleLogin} className="fieldset">
          
            {/* email */}
          <label className="label text-xl text-dark-2 font-semibold">Email Address</label>
          <input type="email" name='email' className="input w-full" placeholder="Email" />
          


          {/* passoword */}

          <label className="label text-xl text-dark-2 font-semibold ">Password</label>
           <input type="password"name='password' className="input w-full" placeholder="Password" />


          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
        </form>
        <p className='text-center font-semibold pt-5'>Don't Have Your Account? 
             <Link to={"/auth/register"} className='text-secondary'>Register Here</Link></p>

        
      </div>
    </div>
    );
};

export default Login;