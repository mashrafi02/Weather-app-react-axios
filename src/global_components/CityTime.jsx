import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import utcTimezone from 'dayjs/plugin/timezone';


dayjs.extend(utc);
dayjs.extend(utcTimezone);

const CityTime = ({timezoneOffset}) => {

    const [time, setTime] = useState("");
    useEffect(() => {
        const updateTime = () => {
            const localTime = dayjs().utcOffset(timezoneOffset/ 60).format("hh:mm:ss A");
            setTime(localTime)
        }
        updateTime();
        const interval = setInterval(updateTime, 1000)

        return () => clearInterval(interval);
    }, [timezoneOffset])
  return (
    <span className="inline-block text-base text-white tracking-widest mb-4">{time}</span>
  )
}

export default CityTime