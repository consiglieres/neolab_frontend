import "./mainLayout.css";
import {type ReactElement} from "react";
import {Outlet} from "react-router";
import { isAuthenticated } from "../../../entities/auth";
import { Header } from "../../../widgets/header";
import { Navigate } from "react-router";

export default function MainLayout(): ReactElement {
    if (!isAuthenticated()) {
        return <Navigate to="/" replace />;
    }

    return (
        <section className="main-layout">
            <Header/>

            <div className="main-layout__body">
                <main className="main-layout__content">
                    <Outlet/>
                </main>
            </div>
        </section>
    );
}
