import { UGPGPHD } from "@/features/Settings/constants";
import { ISelectOption } from "@/features/Settings/settings";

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

//To fetch Label from Value
export const getLabelFromValue = (value: string | undefined, options: IOption[]) => {
  const option = options?.find((option) => option?.value === value);
  return option ? option.label : null;
};

export const mapValuesWithLabelsForDeparments = (
  values: string[],
  options: IOption[] | undefined,
  is_seeded: boolean,
) => {
  if (!options) return values;

  return values.map((value) => {
    const matchingOption = options.find((option) => option.value === value);

    if (!matchingOption) return value;

    if (is_seeded) return matchingOption.label;

    return ["b_ug", "c_pg", "d_phd"].includes(matchingOption.value) ? UGPGPHD : matchingOption.label;
  });
};

// Use this fnction in case of you are showing on Edu level at time

export const mapSingleValueWithLabels = (level: string, options: IOption[] | undefined) => {
  const matchingOption = options?.find((option) => option.value === level);
  return matchingOption ? matchingOption.label : level;
};

//modify label value options to label text
export const modifyArray = (arr: ISelectOption[]) => {
  return arr?.map((item: ISelectOption) => ({
    ...item,
    text: item.label,
    label: undefined, // Remove the 'label' property
  }));
};
