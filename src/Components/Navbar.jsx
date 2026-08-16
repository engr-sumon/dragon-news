
import { NavLink } from 'react-router';
import user from "../assets/user.png"

const Navbar = () => {
    return (
        <div className='flex justify-between items-center w-11/12 mx-auto py-5 mb-10'>
            <div></div>
            <div className='flex gap-3 items-center text-lg text-dark-3'>
                <NavLink to={"/"}>Home</NavLink>
                <NavLink to={"/about"}>About</NavLink>
                <NavLink to={"/career"}>Career</NavLink>
            </div>
            <div className='flex gap-3 items-center'>
                <img src={user} alt="" />
                <button className='btn btn-primary px-10 text-xl bg-dark-2 text-white'>Login</button>
            </div>
            
        </div>
    );
};

export default Navbar;