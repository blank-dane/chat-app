import React, { useEffect, useState } from "react";
import { collection, query, onSnapshot } from "firebase/firestore";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import { useShallow } from "zustand/react/shallow";

import UserCard from "./components/UserCard";

import { fireAuth, fireDB } from "../../../../firebase/firebase";
import { useUserData } from "../../../../global-data/useUserData";

export default function UserList({ recId, setRecipient }) {
    const [users, setUsers] = useState([]);
    const userDetails = useUserData(useShallow((data) => ({
        id: data.id,
        name: data.name,
        surname: data.surname
    })));

    useEffect(() => {
        const uid = fireAuth.currentUser ? fireAuth.currentUser.uid : "";
        const q = query(collection(fireDB, "user_details"));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const allUsers = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })).filter((u) => u.id !== uid);

            setUsers(allUsers);
        });

        return () => unsubscribe();
    }, []);

    return (
        <div id="user-list">
            <div id="profile">
                <FontAwesomeIcon icon={faUser} className="user-icon" />
                <h2 className="user-name">{userDetails.name} {userDetails.surname}</h2>
            </div>

            <h3>Chats</h3>

            {users.map((u) => <UserCard
                key={u.id}
                user={u}
                recId={recId}
                setRecipient={setRecipient}
            />)}
        </div>
    );
};