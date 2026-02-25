import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";

import InputContainer from "../../../components/form-elements/InputContainer";
import Button from "../../../components/Button";

import { fireAuth, fireDB } from "../../../firebase/firebase";
import { useUserData } from "../../../global-data/useUserData";
import { doc, getDoc } from "firebase/firestore";

export default function LogIn({ setComponent }) {
    const [userDetails, setUserDetails] = useState({
        email: "",
        password: ""
    });
    const setUserData = useUserData((data) => data.setUserData);

    const handleInputChange = ({target}) => {
        setUserDetails((prev) => ({ ...prev, [target.name]: target.value }));
    }

    const handleLogIn = async () => {
        try {
            const { user } = await signInWithEmailAndPassword(fireAuth, userDetails.email, userDetails.password);
            const res = await getDoc(doc(fireDB, "user_details", user.uid));
            const userData = res.data();
            setUserData({
                isLoggedIn: true,
                id: user.uid,
                name: userData.name,
                surname: userData.surname
            });
        }
        catch(error) {
            console.log(error);
            alert(error.message);
        }
    }

    return (
        <React.Fragment>
            <h3>Log In</h3>

            <InputContainer label="Email">
                <input
                    type="text"
                    name="email"
                    onChange={handleInputChange}
                />
            </InputContainer>
            
            <InputContainer label="Password">
                <input
                    type="password"
                    name="password"
                    onKeyUp={(e) => e.key === "Enter" ? handleLogIn() : null}
                    onChange={handleInputChange}
                />
            </InputContainer>

            <Button text="Log In" onClick={handleLogIn} />

            <p>
                Don't have an account? <span
                    onClick={() => setComponent("signin")}
                >Sign In.</span>
            </p>
        </React.Fragment>
    );
};