import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";


const router =createBrowserRouter([
    {
        path:"/",
        element: <HomeLayout></HomeLayout>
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