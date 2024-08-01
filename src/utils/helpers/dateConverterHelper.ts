export function convertToDateStr(dateStr: string): string {
  // ==> DD/MM/YY
  const date = new Date(dateStr);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // getMonth() is zero-based
  const year = String(date.getFullYear()).slice(-2); // Get last 2 digits of the year

  return `${day}/${month}/${year}`;
}

export function convertToStandardFormat(dateStr: string): string {
  // ==> DD/MM/YYYY
  const date = new Date(dateStr);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // getMonth() is zero-based
  const year = String(date.getFullYear());

  return `${day}-${month}-${year}`;
}
