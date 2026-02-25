import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartSimple } from "@fortawesome/free-solid-svg-icons";
import BarChart from "./BarChart";

export default function ChatAnalytics({ userId, recId }) {
    const [show, setShow] = useState(false);
    const chartData = [
        { time: "00:00", msgCount: 2 },
        { time: "01:00", msgCount: 5 },
        { time: "02:00", msgCount: 4 },
        { time: "03:00", msgCount: 3 },
        { time: "04:00", msgCount: 1 },
        { time: "05:00", msgCount: 5 },
        { time: "06:00", msgCount: 6 },
        { time: "07:00", msgCount: 3 },
        { time: "08:00", msgCount: 2 },
        { time: "09:00", msgCount: 1 },
        { time: "10:00", msgCount: 2 },
        { time: "11:00", msgCount: 4 },
        { time: "12:00", msgCount: 2 },
        { time: "13:00", msgCount: 2 },
        { time: "14:00", msgCount: 7 },
        { time: "15:00", msgCount: 6 },
        { time: "16:00", msgCount: 5 },
        { time: "17:00", msgCount: 8 },
        { time: "18:00", msgCount: 4 },
        { time: "19:00", msgCount: 2 },
        { time: "20:00", msgCount: 1 },
        { time: "21:00", msgCount: 7 },
        { time: "22:00", msgCount: 9 },
        { time: "23:00", msgCount: 6 },
    ]

    const closePopup = () => setShow(false);

    return (
        <div id="chat-analytics">
            <FontAwesomeIcon
                icon={faChartSimple}
                className="chart-icon"
                onClick={() => setShow(true)}
            />

            {show && <BarChart
                userId={userId}
                recId={recId}
                closePopup={closePopup}
            />}
        </div>
    );
};