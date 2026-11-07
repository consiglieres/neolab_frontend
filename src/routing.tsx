import {createBrowserRouter} from "react-router";
import Authorization from "./pages/authorization/authorization.tsx";
import NotFound from "./pages/notFound/notFound.tsx";
import MainLayout from "./pages/layouts/mainLayout/mainLayout.tsx";
import AuthorizationLayout from "./pages/layouts/authorizationLayout/authorizationLayout.tsx";
import { ListStudents } from "./pages/listStudents/listStudents.tsx";
import { FormGroup } from "./pages/form/formGroup/formGroup.tsx";


const router = createBrowserRouter([
    {
        path: "/",
        Component: AuthorizationLayout,
        children: [
            {
                index: true,
                Component: Authorization,
            }
        ]
    },
    {
        path: "/app",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: ListStudents
            },
            {
                path: "form/group",
                Component: FormGroup
            },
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
