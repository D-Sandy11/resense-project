interface Option {
  value: string;
  label: string;
}

export const mapEduLevelWithLabels = (eduLevels: string[], facultyOptions: Option[]) => {
  return eduLevels.map((value) => {
    const matchingOption = facultyOptions?.find((option) => option.value === value);
    return matchingOption ? matchingOption.label : value;
  });
};

export const mapSubFacultyWithLabels = (subFacultyValues: string[], subFacultyOptions: Option[]) => {
  return subFacultyValues.map((value) => {
    const matchingOption = subFacultyOptions?.find((option) => option.value === value);
    return matchingOption ? matchingOption.label : value;
  });
};
