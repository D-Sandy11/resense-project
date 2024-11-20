import { ILabelValueProps } from "./DayFormatSettings/DayformatSettings.d";

export const getLabelFromUid = (list: ILabelValueProps[], uid: string) => {
  const req_val = list?.find((ele) => ele.value === uid);
  return req_val?.label;
};
