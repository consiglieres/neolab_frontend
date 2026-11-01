import "./mainLayout.css";
import {type ReactElement} from "react";
import {Outlet} from "react-router";
import { Header } from "../../../widgets/header/header.tsx";

export default function MainLayout(): ReactElement {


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
