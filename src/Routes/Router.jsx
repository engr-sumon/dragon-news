import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import CategoryNews from "../Components/CategoryNews";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import NewsDetails from "../Pages/NewsDetails";
import PrivateRoute from "../Firebase/PrivateRoute";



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
        path:"/auth",
        element: <AuthLayout></AuthLayout>,
        children:[
            {
                path:"/auth/login",
                Component:Login
            },
            {
                path:"/auth/register",
                Component:Register
            }
        ]
    },
    {
        path:"/newsdetails/:id",
        element: <PrivateRoute><NewsDetails></NewsDetails></PrivateRoute>,
        loader:()=>fetch("/news.json")
    },
    
    {
        path:"/*",
        element: <h1>Error Layout 404</h1>
    },
    
])

export default router;