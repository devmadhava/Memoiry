import { useMemo } from "react";
import { formatDate } from "@/services/dates";

/**
 * Represents the current date information.
 */
export type CurrentDate = {
  /** The full JavaScript Date object for the current moment */
  currentDate: Date;
  /** The formatted date string, e.g., "2025-10-12" */
  formattedCurrentDate: string;
  /** Day of the month as a string, e.g., "12" */
  date: string;
  /** Month name as a string, e.g., "October" */
  month: string;
  /** Year as a string, e.g., "2025" */
  year: string;
};

/**
 * Custom React hook to get the current date information.
 * 
 * Returns an object containing the current date, formatted date string,
 * day, month name, and year. The values are memoized for performance
 * and do not automatically update unless the component re-renders.
 *
 * @returns {CurrentDate} An object with current date info
 *
 * @example
 * const { currentDate, formattedCurrentDate, date, month, year } = useCurrentDate();
 * console.log(formattedCurrentDate); // "2025-10-12"
 */
function useCurrentDate(): CurrentDate {
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return useMemo(() => {
    const now = new Date();
    return {
      currentDate: now,
      formattedCurrentDate: formatDate(now),
      date: now.getDate().toString(),
      month: monthNames[now.getMonth()],
      year: now.getFullYear().toString(),
    };
  }, []);
}

export default useCurrentDate;
