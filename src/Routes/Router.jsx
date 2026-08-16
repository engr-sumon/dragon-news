import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import CategoryNews from "../Components/CategoryNews";



const router =createBrowserRouter([
    {
        path:"/",
        element: <HomeLayout></HomeLayout>,
        children:[
            {
                path:"/",
                Component:Home
            },
            {
                path:"/category/:id",
                Component:CategoryNews,
                loader:()=>fetch("/news.json")
            }
            
        
        ]
    },
    {
        path:"auth",
        element: <h1>Auth Layout</h1>
    },
    {
        path:"/*",
        element: <h1>Error Layout 404</h1>
    },
    
])

export default router;