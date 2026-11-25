import { createRoot } from 'react-dom/client'
import './styles.css'
import {RouterProvider} from "react-router";
import router from "./router";

createRoot(document.getElementById('app')!).render(
    <RouterProvider router={router}/>
)
