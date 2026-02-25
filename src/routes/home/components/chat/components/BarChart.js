import React, { useEffect, useState } from "react";
import { Timestamp, collection, query, where, onSnapshot } from "firebase/firestore";
import { Modal } from "antd";
import { Chart as ChartJS, defaults } from "chart.js/auto";
import { Bar } from "react-chartjs-2";

import { fireDB } from "../../../../../firebase/firebase";
import getChartDataTemplate from "../functions/getChartDataTemplate";

export default function BarChart({ userId, recId, closePopup }) {
    const [chartData, setChartData] = useState({
        labels: [],
        sent: [],
        received: []
    });
    const collRef = collection(fireDB, "messages");
    
    useEffect(() => {
        let dayAgo = new Date();
        dayAgo.setDate(dayAgo.getDate() - 1);
        dayAgo = Timestamp.fromDate(dayAgo);
        const q = query(
            collRef,
            where("from", "in", [userId, recId]),
            where("to", "in", [recId, userId]),
            where("created_at", ">", dayAgo)
        );
        const unsubscribe = onSnapshot(q, (snapshot) => {
            let { dataTemplate, hoursSorted } = getChartDataTemplate();
            console.log("called");
            snapshot.docs.forEach(doc => {
                let message = { id: doc.id, ...doc.data() };
                const messageHours = `${new Date(message.created_at.seconds * 1000).getHours()}`.padStart(2, "0");
                console.log(messageHours);

                if(message.from !== userId) dataTemplate[messageHours].received++;
                else dataTemplate[messageHours].sent++;
            });

            setChartData({
                labels: hoursSorted,
                sent: hoursSorted.map((h) => dataTemplate[h].sent),
                received: hoursSorted.map((h) => dataTemplate[h].received)
            });
        });

        return () => unsubscribe();
    }, [userId, recId]);

    return (
        <Modal
            title="Last 24 hours chat analytics"
            open={true}
            onCancel={closePopup}
            footer={null}
            className="chat-analytics-popup"
            centered={true}
            destroyOnHidden={true}
        >
            <Bar
                data={{
                    labels: chartData.labels,
                    datasets: [
                        {
                            label: "Sent",
                            data: chartData.sent,
                            borderRadius: 5,
                        },
                        {
                            label: "Received",
                            data: chartData.received,
                            borderRadius: 5,
                        },
                    ],
                }}
                options={{
                    plugins: {
                        title: {
                            text: "Messages count",
                        },
                    },
                }}
            />
        </Modal>
    );
};