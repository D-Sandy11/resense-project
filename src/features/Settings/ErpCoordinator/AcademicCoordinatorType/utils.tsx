import AcademicCordinatorActionPopOver from "./containers/AcademicCordinatorActionPopOver";

import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/Settings/constants";

import { IPositionData } from "@/features/Settings/ErpCoordinator/ErpCoordinator";
import { ColumnType } from "antd/es/table";

export interface IAcademicCoordinator {
  key: string;
  type: string;
}

// interface IPositionData {
//   attributes: {
//     name: string;
//   };
// }

export const acdemicCordinatorInitialValues = {
  coordinatorType: "",
};

export const data: IAcademicCoordinator[] = [
  {
    key: "1",
    type: "XYZ Coordinator",
  },
  {
    key: "2",
    type: "Diploma Coordinator",
  },
  {
    key: "3",
    type: "UG & PG Coordinator",
  },
];

export const columns: ColumnType<IPositionData>[] = [
  {
    title: "Academic Coordinator Type",
    dataIndex: ["attributes", "name"],
    key: "type",
  },
  {
    title: "",
    key: "action",
    render: (item: IPositionData) => <AcademicCordinatorActionPopOver item={item} />,
    align: "center",
  },
];

export const getActionListArray = (): IAction[] => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle:
      translator("erpCoordinator.modal.editModalPrefix") + translator("erpCoordinator.academicCoordinatorType"),
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle:
      translator("erpCoordinator.modal.deleteModalPrefix") + translator("erpCoordinator.academicCoordinatorType"),
  },
];
