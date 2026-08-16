import { Outlet } from "react-router";
import Header from "../Components/Header";
import LatestNews from "../Components/LatestNews";
import Navbar from "../Components/Navbar";
import LeftAside from "../Components/LeftAside";
import RightAside from "../Components/RightAside";


const HomeLayout = () => {
    return (
        <div >

           <Header></Header>

           <section> <LatestNews></LatestNews> </section>
           <nav><Navbar></Navbar></nav>

           <main className="w-11/12 mx-auto *:border grid grid-cols-12 gap-6">
     
            <aside className="col-span-3"><LeftAside></LeftAside></aside>
            <section  className="col-span-6"><Outlet></Outlet></section>
            <aside className="col-span-3" ><RightAside></RightAside></aside>

           </main>
            
        </div>
    );
};

export default HomeLayout;