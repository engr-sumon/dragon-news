
import { Link } from 'react-router';
import { AuthContext } from '../Firebase/AuthProvider';
import {  use } from 'react';

const Register = () => {

    const {createUser, user, setUser}=use(AuthContext)



const handleRegister=(e)=>{

    e.preventDefault();

    const name=e.target.name.value;
    const photoUrl=e.target.photourl.value;
    const email=e.target.email.value;
    const password=e.target.password.value;

    // signUp
    createUser(email, password).then((result)=>{
        
          // setUser(result.user)
    }).catch((error)=>{
      alert(error.message)
    })

      // update user

  

}




    return (
        <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl mx-auto">
                    <h1 className='text-center text-4xl font-semibold p-4'>Register your account</h1>
                    <hr className="w-[350px] mx-auto border-gray-300" />
              <div className="card-body">
                <form onSubmit={handleRegister} className="fieldset">
                  
                  {/* name */}
                  <label className="label text-xl text-dark-2 font-semibold">Full Name</label>
                  <input type="text" name='name' className="input w-full" placeholder="Your Full Name" />

                {/* Phot URL */}
                  <label className="label text-xl text-dark-2 font-semibold">Photo URL</label>
                  <input type="text" name='photourl' className="input w-full" placeholder="Photo URL" />
        
                    {/* email */}
                  <label className="label text-xl text-dark-2 font-semibold" >Email Address</label>
                  <input type="email" name='email' className="input w-full" required placeholder="Email" />
                  
        
        
                  {/* passoword */}
        
                  <label className="label text-xl text-dark-2 font-semibold ">Password</label>
                   <input required type="password" name='password' className="input w-full" placeholder="Password" />
        
        
            
                  <button type='submit' className="btn btn-neutral mt-4">Register</button>
                </form>
                <p className='text-center font-semibold pt-5'>Already Have Your Account? 
                     <Link to={"/auth/login"} className='text-secondary'>Login Here</Link></p>

                     
                     
        
                
              </div>
            </div>
    );
};

export default Register;