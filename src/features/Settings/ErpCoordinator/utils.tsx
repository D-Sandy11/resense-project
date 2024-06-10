import { Link } from "react-router-dom";
import { UploadChangeParam, UploadFile } from "antd/es/upload";
import { ColumnType } from "antd/es/table";

import { AntdFlex } from "@/core/AntdWrappers";
import { SettingOutlined } from "@/core/AntdIconsWrappers";

import ErpCoordinatorActionPopoverContainer from "./containers/ErpCoordinatorActionPopoverContainer";
import FilesListComponent, { IFileElement } from "@/shared/DigitalOceanDocsUtils/Components/FilesList";
import StatusTagComponent from "@/features/Settings/Admins/components/StatusTagComponent";

import translator from "@/i18n/translator";

import { themeConfig } from "@/ThemeConfig";
import { ACADEMIC_ROUTES } from "@/utils/constants/routeConstants";
import { DELETE, EDIT } from "@/features/Settings/constants";
import { ACADEMIC, OFFICE, OVERALL } from "./constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

export interface IErpCoordinatorColumn {
  attributes: {
    uid: string;
    name: string;
    employeeCode: string;
    academicCoordinatorType?: string;
    from: string;
    to: string;
    status: string;
    documents: void; // TODO: file type
  };
}

export const erpCoordinatorData = [
  {
    key: "asdajjk",
    name: "Suraj Ronge",
    name_blunode: "SB Ronge",
    email: "sampleemail@gmail.com",
    contact_no: "96543215",
    status: "active",
  },
  {
    key: "asdajjkgfhg",
    name: "mahima Tripathi",
    name_blunode: "MT Tripathi",
    email: "sampleemail@gmail.com",
    contact_no: "96543215",
    status: "inactive",
  },
];

const erpCoordinatorTypes = [
  { label: OVERALL, value: "erpCoordinator.overall" },
  { label: ACADEMIC, value: "erpCoordinator.academic" },
  { label: OFFICE, value: "erpCoordinator.office" },
];

const getActionListArray = (erpCoordinatorType: string): IAction[] => [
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

export const overallAndOfficeErpCoordinatorColumns = (
  handleDocumentsClick: (documentsListParentUid: string) => void,
  handleDownloadFile: (filePath: string) => void,
  handleUploadFile: (info: UploadChangeParam<UploadFile<File>>, erpCoordinatorUid: string) => void,
  handleDeleteFile: (filePath: string, documentUid: string) => void,
  filesListArray: IFileElement[],
  onFileChange: (info: UploadChangeParam<UploadFile<File>>) => void,
): ColumnType<IErpCoordinatorData>[] => [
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
  },
  {
    title: translator("erpCoordinator.to"),
    dataIndex: ["attributes", "to_date"],
    key: "to",
    render: (to_date) => (to_date ? to_date : "Present"),
  },
  {
    title: translator("erpCoordinator.status"),
    dataIndex: ["attributes", "status"],
    key: "status",
    filters: [
      { text: "Active", value: "active" },
      { text: "Inactive", value: "inactive" },
    ],
    onFilter: (value, record) => record.attributes.status === value,
    render: (item: string) => <StatusTagComponent item={item} />,
  },
  {
    title: translator("erpCoordinator.documents"),
    key: "documents",
    render: (item) => (
      <FilesListComponent
        handleDocumentsClick={handleDocumentsClick}
        handleDownloadFile={handleDownloadFile}
        handleUploadFile={handleUploadFile}
        handleDeleteFile={handleDeleteFile}
        filesListArray={filesListArray}
        documentsListParentUid={item?.attributes?.uid}
        noOfDoc={item?.attributes?.number_of_documents}
        onFileChange={onFileChange}
      />
    ),
  },
  {
    title: translator("erpCoordinator.action"),
    key: "action",
    render: (item: IErpCoordinatorData) => {
      return <ErpCoordinatorActionPopoverContainer rowData={item} getActionListArray={getActionListArray} />;
    },
  },
];

const { COORDINATOR_TYPE } = ACADEMIC_ROUTES;

// TODO: use omit or pick to give type here instead of ColumnType<IErpCoordinatorData>[] add type for academic coordinator type in IErpCoordinatorData
export const academicErpCoordinatorColumns = (
  handleDocumentsClick: (documentsListParentUid: string) => void,
  handleDownloadFile: (filePath: string) => void,
  handleUploadFile: (info: UploadChangeParam<UploadFile<File>>, erpCoordinatorUid: string) => void,
  handleDeleteFile: (filePath: string, documentUid: string) => void,
  filesListArray: IFileElement[],
  onFileChange: (info: UploadChangeParam<UploadFile<File>>) => void,
): ColumnType<IErpCoordinatorData>[] => [
  ...overallAndOfficeErpCoordinatorColumns(
    handleDocumentsClick,
    handleDownloadFile,
    handleUploadFile,
    handleDeleteFile,
    filesListArray,
    onFileChange,
  ).slice(0, 2), // Spreaded first three columns

  {
    title: (
      <AntdFlex gap={"middle"}>
        {translator("erpCoordinator.academicCoordinatorType")}
        <Link to={COORDINATOR_TYPE} style={{ color: themeConfig.token.linkIconColor }}>
          <SettingOutlined />
        </Link>
      </AntdFlex>
    ),
    dataIndex: ["attributes", "academicCoordinatorType"],
    key: "academicCoordinatorType",
  },

  ...overallAndOfficeErpCoordinatorColumns(
    handleDocumentsClick,
    handleDownloadFile,
    handleUploadFile,
    handleDeleteFile,
    filesListArray,
    onFileChange,
  ).slice(2), // Spreaded the rest of the columns
];
