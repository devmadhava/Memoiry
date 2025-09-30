export function formatDate(date: Date) {
    const formattedDate = date.toISOString().slice(0, 10);
    return formattedDate;
}

export function compareStringDates(date1: string, date2: string) : 'CAN_CREATE' | 'CANNOT_CREATE' {
// export function compareDates(date1: string, date2: string) : 'CAN_CREATE_SAME_DAY' | 'CAN_CREATE' | 'CANNOT_CREATE' {
    const entry = new Date(date1);
    const journal = new Date(date2);

    if (entry.getTime() === journal.getTime()) {
        return 'CAN_CREATE'; // Same day: Journal exists, entry is valid
      } else if (entry.getTime() > journal.getTime()) {
        return 'CAN_CREATE'; // Entry is in the future: Valid
      } else {
        return 'CANNOT_CREATE'; // Entry is in the past: Invalid
      }
}


type CompareDatesForValidityData = {
  journal: Date, 
  selected: Date, 
  current: Date
}

export function isValidDateBetweenCreatedJournalAndCurrent({journal, selected, current}: CompareDatesForValidityData) : 'VALID_DATE' | 'INVALID_DATE' {

  journal.setHours(0, 0, 0, 0);
  selected.setHours(0, 0, 0, 0);
  current.setHours(0, 0, 0, 0);

  if (journal <= selected && selected <= current) {
    return 'VALID_DATE';
  } else {
    return 'INVALID_DATE';
  }
}

type IsDateOnOrBeforeCurrentData = {
  selected: Date, 
  current: Date
}

export function isDateOnOrBeforeCurrent({selected, current}: IsDateOnOrBeforeCurrentData) : 'VALID_DATE' | 'INVALID_DATE' {
  selected.setHours(0, 0, 0, 0);
  current.setHours(0, 0, 0, 0);

  if (selected <= current) {
    return 'VALID_DATE';
  } else {
    return 'INVALID_DATE';
  }
}


type IsDateCurrentDateData = {
  selected: Date, 
  current: Date
}

export function isDateCurrentDate({selected, current}: IsDateCurrentDateData) : boolean {
  selected.setHours(0, 0, 0, 0);
  current.setHours(0, 0, 0, 0);

  return selected.getTime() === current.getTime();

  // if (selected === current) {
  //   return true;
  // } else {
  //   return false;
  // }
}