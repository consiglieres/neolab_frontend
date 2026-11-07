import "./authorization.css"
import {type ReactElement} from "react";
import {Button} from "../../shared/ui/buttons/button";
import { Input } from "../../shared/ui/inputs/input";


const LOGO_SRC: string = "";

function Authorization(): ReactElement {

    return(
        <section className="authorization">
            {LOGO_SRC ? <img src={LOGO_SRC} alt="urfu_logo"/> : null}
            <section className="card">
                <h4 className="card__logo">Webmo<b className="latter">X</b></h4>
                <form className="form"> 
                    <Input className="form__input login"
                           type="text"
                           placeholder="Логин"
                           name="login"
                           autoComplete="username"
                    />
                    <Input className="form__input password"
                           type="password"
                           placeholder="Пароль"
                           name="password"
                           autoComplete="current-password"
                    />
        
                    <Button
                        className="authorization__submit"
                        linkURL="/app"
                    >Войти</Button>
                </form>
            </section>
        </section>
    )
}

export default Authorization;
