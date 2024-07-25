export const formatDateToStnadardDateFormat = (dateString: string) => {
  if (!dateString) return null;
  const date = new Date(dateString);
  const formattedDate = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;

  return formattedDate;
};
