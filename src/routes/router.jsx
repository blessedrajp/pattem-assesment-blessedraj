import { createBrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Layout from "../components/layouts/layout"
import Home from "../pages/Home"
import JobDetails from "../pages/JobDetails"



export  const ApplicationRouter=createBrowserRouter([
{
    path:'/' , element:<Layout />,
    children:[
        // {path:'',element:<Navigate to="/jobs"/>},
        {path:'',element:<Home/>},
        {path:'jobs/:id',element:<><JobDetails/></>}
    ]

}
])