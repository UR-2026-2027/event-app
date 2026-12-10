import { useAuth } from "../auth-context";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./LoginPage.css";

export function LoginPage() {
    const navigate = useNavigate();
    const { user, signIn } = useAuth();
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        try {
            await signIn({ login, password });
            navigate("/");
        } catch(apiError) {
            setError(apiError.message);
        }
    }

    if(user) {
        return <p>Jaestes juz zalogowany !</p>
    }

    return (
        <section>
            <h1>Logowanie</h1>
            <form className="login-form" onSubmit={handleSubmit}>
                <label>
                    Login
                    <input type="text" value={login} onChange={(event) => setLogin(event.target.value)} required/>
                </label>
                <label>
                    Hasło
                    <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required/>
                </label>
                { error && <p>{error}</p> }
                <button type="submit">Zaloguj</button>
            </form>
        </section>
    )
}