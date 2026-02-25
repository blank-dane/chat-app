import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faPaperPlane } from "@fortawesome/free-regular-svg-icons";
import {
    collection,
    query,
    where,
    orderBy,
    onSnapshot,
    addDoc,
    serverTimestamp,
    Timestamp
} from "firebase/firestore";

import InputContainer from "../../../../components/form-elements/InputContainer";

import { fireDB } from "../../../../firebase/firebase";
import { useUserData } from "../../../../global-data/useUserData";
import ChatAnalytics from "./components/ChatAnalytics";

export default function Chat({ recipient }) {
    const [newMessage, setNewMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const userId = useUserData((data) => data.id);
    const recId = recipient?.id;
    const collRef = collection(fireDB, "messages");

    useEffect(() => {
        const q = query(
            collRef,
            where("from", "in", [userId, recId]),
            where("to", "in", [recId, userId]),
            orderBy("created_at", "asc")
        );
        const unsubscribe = onSnapshot(q, (snapshot) => setMessages(snapshot.docs.map(doc => {
            let message = { id: doc.id, ...doc.data() };

            return { ...message, isReceived: message.from !== userId };
        })));

        return () => unsubscribe();
    }, [recId]);

    const sendMessage = async () => {
        await addDoc(collRef, {
            from: userId,
            to: recId,
            message: newMessage,
            created_at: serverTimestamp()
        });
        setNewMessage("");
    }

    return (
        <div id="chat">
            <React.Fragment>
                <div id="chat-header">
                    <div className="user-profile-picture">
                        <FontAwesomeIcon icon={faUser} className="user-icon" />
                    </div>

                    <p id="recipient-name">{recipient.name} {recipient.surname}</p>

                    <ChatAnalytics userId={userId} recId={recId} />
                </div>

                <div id="messages">
                    {messages?.map((m, i) => (
                        <div
                            key={i}
                            className={`message${m.isReceived ? " received" : ""}`}
                        >{m.message}</div>
                    ))}
                </div>

                <div id="new-message">
                    <InputContainer>
                        <input
                            type="text"
                            name="new-message"
                            placeholder="Write message..."
                            value={newMessage}
                            onKeyUp={(e) => e.key === "Enter" ? sendMessage() : null}
                            onChange={({ target }) => setNewMessage(target.value)}
                        />
                    </InputContainer>

                    <FontAwesomeIcon
                        icon={faPaperPlane}
                        className="send-icon"
                        onClick={sendMessage}
                    />
                </div>
            </React.Fragment>
        </div>
    );
};