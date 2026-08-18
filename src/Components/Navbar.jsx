
import { Link, NavLink } from 'react-router';
import user from "../assets/user.png"
import { use } from 'react';
import { AuthContext } from '../Firebase/AuthProvider';

const Navbar = () => {

    const {user, logOut}=use(AuthContext)


const handleLogOut=()=>{
    logOut().then(() => {
  alert("Sign-out successful.") 
}).catch((error) => {
  alert (error)
});
}


    return (
        <div className='flex justify-between items-center w-11/12 mx-auto py-5 mb-10'>
            <div></div>
            <div className='flex gap-3 items-center text-lg text-dark-3'>
                <p>{user&& user.email}</p>
                <NavLink to={"/"}>Home</NavLink>
                <NavLink to={"/about"}>About</NavLink>
                <NavLink to={"/career"}>Career</NavLink>
            </div>
            <div className='flex gap-3 items-center'>
                <img src={user} alt="" />
                {
                    user?<button onClick={handleLogOut} className='btn btn-primary px-10 text-xl bg-dark-2 text-white'>Logout</button>: 
                    <Link to={"/auth/login"} className='btn btn-primary px-10 text-xl bg-dark-2 text-white'>Login</Link> 
                }
                
            </div>
            
        </div>
    );
};

export default Navbar;