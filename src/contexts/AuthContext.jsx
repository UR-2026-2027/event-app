import { useState } from "react";
import { AuthContext } from "../auth-context";
import { signInRequest } from "../api";
import { useNavigate } from "react-router-dom";

export function AuthProvider({ children }) {

    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    async function signIn(creditentials) {
        const response = await signInRequest(creditentials);
        setUser(response);
    }

    async function signOut() {
        setUser(null);
        navigate("/login");
    }


    return(
        <AuthContext.Provider value={ {user, signIn, signOut} }>
            {children}
        </AuthContext.Provider>
    )

}