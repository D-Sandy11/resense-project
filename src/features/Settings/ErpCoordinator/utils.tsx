import { Link } from "react-router-dom";
import { ColumnType } from "antd/es/table";

import { AntdFlex } from "@/core/AntdWrappers";
import { SettingOutlined } from "@/core/AntdIconsWrappers";

import ErpCoordinatorActionPopoverContainer from "./containers/ErpCoordinatorActionPopoverContainer";
import FilesListComponent from "@/shared/DigitalOceanDocsUtils/Components/FilesList";
import StatusTagComponent from "@/features/Settings/Admins/components/StatusTagComponent";

import translator from "@/i18n/translator";
import { formatDateToStnadardDateFormat } from "@/utils/dateUtils";

import { themeConfig } from "@/ThemeConfig";
import { ACADEMIC_ROUTES } from "@/utils/constants/routeConstants";
import { ACTIVE, DELETE, EDIT, INACTIVE } from "@/features/Settings/constants";
import { ACADEMIC, ACADEMIC_COORDINATOR, OFFICE, OFFICE_COORDINATOR, OVERALL, OVERALL_COORDINATOR } from "./constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { IErpCoordinatorData } from "./ErpCoordinator";

// TODO: remove this dummy data once academic coordinator type is done
export const coordinatorTypesList = [
  { value: "Diploma Coordinator", label: "Diploma Coordinator" },
  { value: "UG & PG Coordinator", label: "UG & PG Coordinator" },
];

export const erpCoordinatorTypes = [
  { label: OVERALL, value: "erpCoordinator.overall" },
  { label: ACADEMIC, value: "erpCoordinator.academic" },
  { label: OFFICE, value: "erpCoordinator.office" },
];

export const erpCoordinatorTypesForGetListApi = [
  { label: OVERALL, value: OVERALL_COORDINATOR },
  { label: ACADEMIC, value: ACADEMIC_COORDINATOR },
  { label: OFFICE, value: OFFICE_COORDINATOR },
];

// formik initial values
export const addErpCoordinatorInitialValues = {
  name: undefined,
  from: null,
  documents: [],
  to: null,
};

export const editDeleteErpCoordinatorInitialValues = {
  name: "",
  coordinatorType: "",
  from: null,
  documents: [],
  newDocuments: [],
  to: null,
  employeeUid: "",
  numberOfDocuments: 0,
  joiningDate: null,
};

// actions listing array
export const getActionListArray = (erpCoordinatorType: string): IAction[] => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle:
      translator("erpCoordinator.modal.editModalPrefix") +
      translator(`${erpCoordinatorTypes.find((type) => type.label === erpCoordinatorType)?.value}`) +
      translator("erpCoordinator.modal.editModalSuffix"),
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle:
      translator("erpCoordinator.modal.deleteModalPrefix") +
      translator(`${erpCoordinatorTypes.find((type) => type.label === erpCoordinatorType)?.value}`) +
      translator("erpCoordinator.modal.deleteModalSuffix"),
  },
];

// Erp coordinators listing table columns
export const overallAndOfficeErpCoordinatorColumns = (): ColumnType<IErpCoordinatorData>[] => [
  {
    title: translator("erpCoordinator.name"),
    dataIndex: ["attributes", "employee_name"],
    key: "name",
  },
  {
    title: translator("erpCoordinator.employeeNumber"),
    dataIndex: ["attributes", "employee_number"],
    key: "employeeCode",
  },
  {
    title: translator("erpCoordinator.from"),
    dataIndex: ["attributes", "from_date"],
    key: "from",
    render: (_, record) => formatDateToStnadardDateFormat(record.attributes.from_date),
  },
  {
    title: translator("erpCoordinator.to"),
    dataIndex: ["attributes", "to_date"],
    key: "to",
    render: (_, record) =>
      record.attributes.to_date ? formatDateToStnadardDateFormat(record.attributes.to_date) : "Present",
  },
  {
    title: translator("erpCoordinator.documents"),
    key: "documents",
    render: (item) => (
      <FilesListComponent
        documentsListParentUid={item?.attributes?.uid}
        noOfDoc={item?.attributes?.number_of_documents}
      />
    ),
  },
  {
    title: translator("erpCoordinator.status"),
    dataIndex: ["attributes", "status"],
    key: "status",
    filters: [
      { text: translator("filter.active"), value: ACTIVE },
      { text: translator("filter.inactive"), value: INACTIVE },
    ],
    onFilter: (value, record) => record.attributes.status === value,
    render: (item: string) => <StatusTagComponent item={item} />,
  },
  {
    title: "",
    key: "action",
    align: "center",
    render: (item: IErpCoordinatorData) => <ErpCoordinatorActionPopoverContainer rowData={item} />,
    onCell: () => {
      return {
        style: {
          minWidth: 56,
        },
      };
    },
  },
  

];

const { COORDINATOR_TYPE } = ACADEMIC_ROUTES;

// TODO: use omit or pick to give type here instead of ColumnType<IErpCoordinatorData>[] add type for academic coordinator type in IErpCoordinatorData
export const academicErpCoordinatorColumns = (): ColumnType<IErpCoordinatorData>[] => [
  ...overallAndOfficeErpCoordinatorColumns().slice(0, 2), // Spreaded first three columns

  {
    title: (
      <AntdFlex gap={"middle"}>
        {translator("erpCoordinator.academicCoordinatorType")}
        <Link to={COORDINATOR_TYPE} style={{ color: themeConfig.token.linkIconColor }}>
          <SettingOutlined />
        </Link>
      </AntdFlex>
    ),
    dataIndex: ["attributes", "position_name"],
    key: "academicCoordinatorType",
  },

  ...overallAndOfficeErpCoordinatorColumns().slice(2), // Spreaded the rest of the columns
];
