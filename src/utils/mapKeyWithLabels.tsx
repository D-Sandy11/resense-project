//TODO : To use this file for mapping const values to display values inplace of Key
interface IOption {
  value: string;
  label: string;
}

export const mapEduLevelWithLabels = (eduLevels: string[], facultyOptions: IOption[]) => {
  return eduLevels.map((value) => {
    const matchingOption = facultyOptions?.find((option) => option.value === value);
    return matchingOption ? matchingOption.label : value;
  });
};

export const mapSubFacultyWithLabels = (subFacultyValues: string[], subFacultyOptions: IOption[]) => {
  return subFacultyValues.map((value) => {
    const matchingOption = subFacultyOptions?.find((option) => option.value === value);
    return matchingOption ? matchingOption.label : value;
  });
};
