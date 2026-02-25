import React, { useState } from "react";

import UserList from "./components/user-list/UserList";
import Chat from "./components/chat/Chat";

import "./Home.css";

export default function Home() {
    const [recipient, setRecipient] = useState(null);

    return (
        <div id="home">
            <UserList recId={recipient?.id} setRecipient={setRecipient} />

            <div id="chat-container">
                {recipient ? (
                    <Chat recipient={recipient} />
                ) : (
                    <p id="no-recipient">Select a person you wish to chat with.</p>
                )}
            </div>
        </div>
    );
};