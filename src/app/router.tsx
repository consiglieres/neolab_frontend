import { createBrowserRouter } from "react-router";
import Authorization from "../pages/authorization/authorization";
import { FormConfiguration } from "../pages/form/formConfiguration/formConfiguration";
import { FormGroup } from "../pages/form/formGroup/formGroup";
import { FormStands } from "../pages/form/formStands/formStands";
import { FormStudent } from "../pages/form/formStudent/formStudent";
import MainLayout from "../pages/layouts/mainLayout/mainLayout";
import { ListStudents } from "../pages/listStudents/listStudents";
import NotFound from "../pages/notFound/notFound";
import { StudentDetails } from "../pages/studentDetails/studentDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Authorization,
  },
  {
    path: "/app",
    Component: MainLayout,
    children: [
      { index: true, Component: ListStudents },
      { path: "form/group", Component: FormGroup },
      { path: "form/configurations", Component: FormConfiguration },
      { path: "form/stands", Component: FormStands },
      { path: "students/new", Component: FormStudent },
      { path: "students/:studentId", Component: StudentDetails },
    ],
  },
  { path: "*", Component: NotFound },
]);

export default router;
