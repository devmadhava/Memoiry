// import { useMemo } from "react";

// type CurrentDate = {
//     date: string;
//     month: string;
//     year: string;
// }

// /**
//  * A hook that provides the current date, month, and year as strings.
//  * @returns {CurrentDate} An object containing date, month, and year as strings.
//  */
// function useCurrentDate() : CurrentDate {
//     return useMemo(() => {
//         const currentDate = new Date();
//         const monthNames = [
//             "January", "February", "March", "April", "May", "June", 
//             "July", "August", "September", "October", "November", "December"
//         ];
//         return {
//             date: currentDate.getDate().toString(),
//             month: monthNames[currentDate.getMonth()],
//             year: currentDate.getFullYear().toString(),
//         };
//     }, []);
// }

// export default useCurrentDate;


import { formatDate } from "@/services/dates";
import { useState, useEffect } from "react";

type CurrentDate = {
    currentDate: Date,
    formattedCurrentDate: string;
    date: string;
    month: string;
    year: string;
};

/**
 * A hook that provides the current date, month, and year as strings.
 * Automatically updates when the date changes.
 * @returns {CurrentDate} An object containing date, month, and year as strings.
 */
function useCurrentDate(): CurrentDate {
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
    ];

    const getDateInfo = () => {
        const currentDate = new Date();
        return {
            currentDate,
            formattedCurrentDate: formatDate(currentDate),
            date: currentDate.getDate().toString(),
            month: monthNames[currentDate.getMonth()],
            year: currentDate.getFullYear().toString(),
        };
    };

    const [currentDate, setCurrentDate] = useState<CurrentDate>(getDateInfo);

    useEffect(() => {
        const now = new Date();
        const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
        const timeUntilMidnight = midnight.getTime() - now.getTime();

        // Set timeout to update date at midnight, then set an interval to update daily
        const timeout = setTimeout(() => {
            setCurrentDate(getDateInfo());
            const interval = setInterval(() => {
                setCurrentDate(getDateInfo());
            }, 24 * 60 * 60 * 1000); // 24 hours interval

            return () => clearInterval(interval);
        }, timeUntilMidnight);

        return () => clearTimeout(timeout); // Cleanup on unmount
    }, []);

    return currentDate;
}

export default useCurrentDate;
