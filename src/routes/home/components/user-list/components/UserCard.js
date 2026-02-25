import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-regular-svg-icons";

export default function UserCard({ user, recId, setRecipient }) {
    return (
        <div
            className={`user-card${user.id === recId ? " active" : ""}`}
            onClick={() => setRecipient(user)}
        >
            <div className="user-profile-picture">
                <FontAwesomeIcon icon={faUser} className="user-icon" />
            </div>

            <div className="user-card-info">
                <h4 className="user-name">{user.name} {user.surname}</h4>
                <p className="user-details">details---</p>
                <span className={`user-activity${user.isActive ? " active" : ""}`}></span>
            </div>
        </div>
    );
};