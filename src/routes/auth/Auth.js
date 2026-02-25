import React, { useState, useEffect } from "react";

import LogIn from "./components/LogIn";
import SignIn from "./components/SignIn";

import "./Auth.css";

const components = {
    login: LogIn,
    signin: SignIn
}

export default function Auth() {
    const [component, setComponent] = useState("login");
    const Component = components[component];

    useEffect(() => {
        document.body.classList.add("auth");
        return () => document.body.classList.remove("auth");
    }, []);

    return (
        <div id="auth">
            <h2>Chat App</h2>
            <Component setComponent={setComponent} />
        </div>
    );
};