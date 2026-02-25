import React from "react";

export default function InputContainer({ label, children }) {
    return (
        <div className="input-container">
            {label && (<label>{label}</label>)}
            {children}
        </div>
    );
};