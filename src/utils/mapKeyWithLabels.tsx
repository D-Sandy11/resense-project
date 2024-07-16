//TODO : To use this file for mapping const values to display values inplace of Key
interface IOption {
  value: string;
  label: string;
}

export const mapValuesWithLabels = (values: string[], options: IOption[]) => {
  return values.map((value) => {
    const matchingOption = options?.find((option) => option.value === value);
    return matchingOption ? matchingOption.label : value;
  });
};
