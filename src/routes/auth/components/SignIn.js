import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";

import InputContainer from "../../../components/form-elements/InputContainer";
import Button from "../../../components/Button";

import { fireAuth, fireDB } from "../../../firebase/firebase";
import { useUserData } from "../../../global-data/useUserData";

export default function SignIn({ setComponent }) {
    const [userDetails, setUserDetails] = useState({
        name: "",
        surname: "",
        email: "",
        password: ""
    });
    const setUserData = useUserData((data) => data.setUserData);

    const handleInputChange = ({target}) => {
        setUserDetails((prev) => ({ ...prev, [target.name]: target.value }));
    }

    const handleSignIn = async () => {
        try {
            const { user } = await createUserWithEmailAndPassword(fireAuth, userDetails.email, userDetails.password);

            if(user) {
                await setDoc(doc(fireDB, "user_details", user.uid), {
                    name: userDetails.name,
                    surname: userDetails.surname
                });

                setUserData({
                    isLoggedIn: true,
                    id: user.uid,
                    name: userDetails.name,
                    surname: userDetails.surname
                });
            }
        }
        catch(error) {
            alert(error.message);
        }
    }

    return (
        <React.Fragment>
            <h3>Sign In</h3>

            <InputContainer label="Name">
                <input
                    type="text"
                    name="name"
                    onChange={handleInputChange}
                />
            </InputContainer>

            <InputContainer label="Surname">
                <input
                    type="text"
                    name="surname"
                    onChange={handleInputChange}
                />
            </InputContainer>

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
                    onKeyUp={(e) => e.key === "Enter" ? handleSignIn() : null}
                    onChange={handleInputChange}
                />
            </InputContainer>

            <Button text="Sign In" onClick={handleSignIn} />

            <p>
                Already have an account? <span
                    onClick={() => setComponent("login")}
                >Log In.</span>
            </p>
        </React.Fragment>
    );
}