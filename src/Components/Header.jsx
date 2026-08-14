

import { format } from "date-fns";
import logo from "../assets/logo.png"

const Header = () => {
    return (
        <div className="flex flex-col justify-center items-center gap-3 mt-12 mb-7">

            <img className="w-[471px]" src={logo} alt="News Logo" />
            <p className="text-dark-3 text-lg">Journalism Without Fear or Favour</p>
            <p className="text-dark-3 text-xl"><span className="text-dark-2">{format(new Date(),"EEEE, ")}</span> 
              {format(new Date(),"MMMM d, yyyy")}
            </p>
            
        </div>
    );
};

export default Header;