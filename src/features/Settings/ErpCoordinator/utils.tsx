import StatusTagComponent from "@/features/Settings/Admins/components/StatusTagComponent";
import ErpCoordinatorActionPopoverContainer from "./containers/ErpCoordinatorActionPopoverContainer";

export interface IErpCoordinatorColumn {
  name: string;
  employeeCode: string;
  academicCoordinatorType: string;
  from: string;
  to: string;
  status: string;
  documents: string; // file type
}

const actionListArray = [
  {
    key: "edit",
    value: "modal.Add",
    modalTitle: "Edit Modal", // use key of translator for showing modal title
  },
  {
    key: "delete",
    value: "modal.Add",
    modalTitle: "Delete Modal", // use key of translator for showing modal title
  },
];

export const overallAndOfficeErpCoordinatorColumns = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Employee Code",
    dataIndex: "employeeCode",
    key: "employeeCode",
  },
  {
    title: "From",
    dataIndex: "from",
    key: "from",
  },
  {
    title: "To",
    dataIndex: "to",
    key: "to",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (item: string) => <StatusTagComponent item={item} />,
  },
  {
    title: "Documents",
    dataIndex: "documents",
    key: "documents",
  },
  {
    title: "Action",
    key: "action",
    render: (item: IErpCoordinatorColumn) => {
      return (
        <>
          <ErpCoordinatorActionPopoverContainer rowData={item} actionListArray={actionListArray} />
        </>
      );
    },
  },
];
