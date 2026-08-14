import { Outlet } from "react-router";
import Header from "../Components/Header";


const HomeLayout = () => {
    return (
        <div >

           <Header></Header>

           <section className="latest"> latest</section>

           <main>

            <section className="left-nav">left</section>

            <Outlet></Outlet>

            <section className="right-nav">left</section>
            
           </main>
            
        </div>
    );
};

export default HomeLayout;