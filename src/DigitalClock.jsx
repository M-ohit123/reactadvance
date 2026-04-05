import React, { useState, useEffect } from "react";

function DigitalClock() {
    const curTime = new Date().toLocaleTimeString();
    const [time, setTime] = useState(curTime);

    const update = () => {
        const curTime = new Date().toLocaleTimeString();
        setTime(curTime);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            update();
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div className="container">
                <h1>Digital Clock</h1>
                <h1>{time}</h1>
            </div>
        </>
    );
}

export default DigitalClock;