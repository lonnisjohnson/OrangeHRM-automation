export function getfromDate(): Date {
  const date = new Date();
  while (date.getDay() === 0 || date.getDay() == 6) {
    date.setDate(date.getDate() + 1);
  }
  return date;
}

export function gettoDate(fromDate: Date) {
  const date = new Date(fromDate);
  date.setDate(date.getDate() + 1);
  while (date.getDay() === 0 || date.getDay() === 6) {
    date.setDate(date.getDate() + 1);
  }
  return String(date.getDate()).padStart(2, "0");
}
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${day}-${month}`;
}
