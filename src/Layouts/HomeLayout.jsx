import { Outlet, useNavigation } from "react-router";
import Header from "../Components/Header";
import LatestNews from "../Components/LatestNews";
import Navbar from "../Components/Navbar";
import LeftAside from "../Components/LeftAside";
import RightAside from "../Components/RightAside";


const HomeLayout = () => {

    // const navigation=useNavigation()
    
    return (
        <div >

           <Header></Header>

           {import.meta.env.VITE_name}

           <section> <LatestNews></LatestNews> </section>
           <nav><Navbar></Navbar></nav>

           <main className="w-11/12 mx-auto *:border grid grid-cols-12 gap-6">
     
            <aside className="col-span-3 sticky top-0 h-fit" ><LeftAside></LeftAside></aside>
            <section  className="col-span-6"><Outlet></Outlet></section>
            <aside className="col-span-3 sticky top-0 h-fit" ><RightAside></RightAside></aside>

           </main>
            
        </div>
    );
};

export default HomeLayout;