import type {ReactElement} from "react";
import "./notFound.css";

let NotFound = (): ReactElement => (
    <main className="not-found">
        <p className="not-found__code">404</p>
        <h1>Страница не найдена</h1>
        <p>Проверьте адрес или вернитесь на главную страницу приложения.</p>
    </main>
)

export default NotFound;