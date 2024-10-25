import translator from "@/i18n/translator";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import { /*DELETE,*/ EDIT } from "./constants";
import { IEmployeeNumberSeriesColumns, IEmployeeNumberSeriesResponse } from "./EmployeeNumberSeries";
import { FormInstance } from "antd";
import { Rule } from "antd/es/form";
import EmployeeNumberSeriesActionPopoverContainer from "./container/EmployeeNumberSeriesActionPopoverContainer";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const digitsOptions = () => [
  {
    value: 2,
    label: translator("employeeMasters.employeeNumberSeries.2dig"),
  },

  {
    value: 3,
    label: translator("employeeMasters.employeeNumberSeries.3dig"),
  },

  {
    value: 4,
    label: translator("employeeMasters.employeeNumberSeries.4dig"),
  },

  {
    value: 5,
    label: translator("employeeMasters.employeeNumberSeries.5dig"),
  },
];

export const religionsActionList = (/*is_deleteable: boolean*/): IAction[] => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.religions.editb",
  });

  // if (is_deleteable) {
  // actions.push({
  //   key: DELETE,
  //   value: "modal.delete",
  //   modalTitle: "employeeMasters.religions.deleteb",
  // });
  // }

  return actions;
};

export const employeeNumberSeriesColumns = (): IEmployeeNumberSeriesColumns[] => [
  {
    title: translator("employeeMasters.employeeNumberSeries.serName"),
    dataIndex: ["attributes", "name"],
    key: "seriesName",
  },

  {
    title: translator("employeeMasters.employeeNumberSeries.prefix"),
    dataIndex: ["attributes", "prefix"],
    key: "seriesPrefix",
  },

  {
    title: translator("employeeMasters.employeeNumberSeries.nextNumber"),
    dataIndex: ["attributes", "next_number"],
    key: "nextNumber",
  },

  {
    title: translator("employeeMasters.employeeNumberSeries.status"),
    dataIndex: ["attributes", "status"],
    key: "status",
  },

  {
    title: "",
    key: "operation",
    fixed: RIGHT,
    ...onCellStyle(10),

    render: (item: IEmployeeNumberSeriesResponse) => {
      // console.log(item);
      // const isDeleteable = item.attributes.is_deleteable;
      const actionList = religionsActionList(/*isDeleteable ?? false*/);
      return <EmployeeNumberSeriesActionPopoverContainer item={item} actionList={actionList} />;
    },
  },
];

export const validateNextNumber = (form: FormInstance, _: Rule, value: string) => {
  const selectedDigits = form.getFieldValue("no_of_digits");

  if (!value || !selectedDigits) {
    return Promise.resolve();
  }

  // Remove any leading zeros to get actual digit count
  const actualNumber = value.replace(/^0+/, "");

  if (actualNumber.length > selectedDigits) {
    return Promise.reject(`Number cannot exceed ${selectedDigits} digit${selectedDigits > 1 ? "s" : ""}`);
  }

  // Ensure only numbers are entered
  if (!/^\d+$/.test(value)) {
    return Promise.reject("Please enter only numbers");
  }

  return Promise.resolve();
};
