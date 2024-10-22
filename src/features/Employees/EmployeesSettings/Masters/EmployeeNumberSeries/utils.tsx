import translator from "@/i18n/translator";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";
import { DELETE, EDIT } from "./constants";
import { IEmployeeNumberSeriesColumns, IEmployeeNumberSeriesResponse } from "./EmployeeNumberSeries";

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
    label: "2 digits",
  },

  {
    value: 3,
    label: "3 digits",
  },

  {
    value: 4,
    label: "4 digits",
  },

  {
    value: 5,
    label: "5 digits",
  },
];

export const religionsActionList = (is_deleteable: boolean): IAction[] => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.religions.editb",
  });

  if (is_deleteable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.religions.deleteb",
    });
  }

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
      console.log(item);
      // const isDeleteable = item.attributes.is_deleteable;
      // const actionList = religionsActionList(isDeleteable ?? false);
      return <> </>;
      // return <EmployeeNumberSeriesPopoverContainer item={item} actionList={actionList} />;
    },
  },
];
