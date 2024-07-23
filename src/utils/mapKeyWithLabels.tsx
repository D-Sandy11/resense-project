import { UGPGPHD } from "@/features/Settings/constants";

//TODO : To use this file for mapping const values to display values inplace of Key
interface IOption {
  value: string;
  label: string;
}

export const mapValuesWithLabels = (values: string[], options: IOption[] | undefined) => {
  return values.map((value) => {
    const matchingOption = options?.find((option) => option.value === value);
    return matchingOption ? matchingOption.label : value;
  });
};

export const mapValuesWithLabelsForDeparments = (values: string[], options: IOption[] | undefined) => {
  return values.map((value) => {
    const matchingOption = options?.find((option) => option.value === value);
    return matchingOption
      ? ["b_ug", "c_pg", "d_phd"].includes(matchingOption.value)
        ? UGPGPHD
        : matchingOption.label
      : value;
  });
};

// Use this fnction in case of you are showing on Edu level at time

export const mapSingleValueWithLabels = (level: string, options: IOption[] | undefined) => {
  const matchingOption = options?.find((option) => option.value === level);
  return matchingOption ? matchingOption.label : level;
};
