import {createBrowserRouter, Form} from "react-router";
import Authorization from "./pages/authorization/authorization.tsx";
import NotFound from "./pages/notFound/notFound.tsx";
import MainLayout from "./pages/layouts/mainLayout/mainLayout.tsx";
import AuthorizationLayout from "./pages/layouts/authorizationLayout/authorizationLayout.tsx";
import { ListStudents } from "./pages/listStudents/listStudents.tsx";


const router = createBrowserRouter([
    {
        path: "/login",
        Component: AuthorizationLayout,
        children: [
            {
                index: true,
                Component: Authorization,
            }
        ]
    },
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: ListStudents
            },
            // {
            //     path: "form/group",
            //     Component: FormGroup
            // },
            // {
            //     path: "form/configurations",
            //     Component: FormConfigurations
            // },
            // {
            //     path: "form/stands",
            //     Component: FormStands
            // },
        ]
    },
    {
        path: "*",
        Component: NotFound
    }
]);

export default router;
