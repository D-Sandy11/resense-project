export const humanizeText = (name: string) => {
  // Replace underscores and special characters with spaces
  const cleanedName = name.replace(/[_\W]/g, " ");

  // Capitalize each word
  const humanizedName = cleanedName.replace(/\w\S*/g, (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });

  return humanizedName;
};
