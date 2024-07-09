import { AntdButton, AntdFlex, AntdInput, AntdTypography } from "@/core/AntdWrappers";
import { ACTIVE, INACTIVE } from "@/features/Settings/constants";
import translator from "@/i18n/translator";
import CustomDraggableRowTable, { DragHandle } from "@/shared/CustomDraggableRowsTable";
import { UniqueIdentifier } from "@dnd-kit/core";
import React, { useState } from "react";
import { DEPARTMENT_LEVEL, INSTITUTE_LEVEL } from "../constants";
import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";
import PositionsModal from "./PositionsModal";
import { useReorderPositionsMutation } from "../api";

const { Text } = AntdTypography;
const { Search } = AntdInput;

interface IDataType {
  [key: string]: UniqueIdentifier;
  designation: string;
}

// use DragHandle component exported from this file
const draggablePositionColumns: ColumnsType<IDataType> = [
  { title: "Position", dataIndex: "designation" },
  {
    title: "Position Type",
    dataIndex: "designation",
    filters: [
      { text: translator("accessRights.positions.instituteLevel"), value: INSTITUTE_LEVEL },
      { text: translator("accessRights.positions.deptLevel"), value: DEPARTMENT_LEVEL },
    ],
    onFilter: (value, record) => record.attributes.status === value,
  },
  {
    title: "Status",
    dataIndex: "designation",
    filters: [
      { text: translator("table.active"), value: ACTIVE },
      { text: translator("table.inactive"), value: INACTIVE },
    ],
    onFilter: (value, record) => record.attributes.status === value,
  },
  { key: "sort", align: "center", width: 80, render: () => <DragHandle /> },
];

// this initial data maybe hardcoded in ui or coming from backend through api
const initialData: IDataType[] = [
  { key: "1", designation: "Director" },
  { key: "2", designation: "Principal" },
  { key: "3", designation: "Professor" },
];

export const positionColumn = () => [
  { title: "Position", dataIndex: "designation" },
  {
    title: "Position Type",
    dataIndex: "designation",
    filters: [
      { text: translator("accessRights.positions.instituteLevel"), value: INSTITUTE_LEVEL },
      { text: translator("accessRights.positions.deptLevel"), value: DEPARTMENT_LEVEL },
    ],
    onFilter: (value, record) => record.attributes.status === value,
  },
  {
    title: "Status",
    dataIndex: "designation",
    filters: [
      { text: translator("table.active"), value: ACTIVE },
      { text: translator("table.inactive"), value: INACTIVE },
    ],
    onFilter: (value, record) => record.attributes.status === value,
  },
  {
    title: translator("employeeMasters.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, record: IPositionData) => {},
    // record.attributes.is_editable && record.attributes.is_deletable ? <ActionPopoverContainer item={record} /> : "",
  },
];

const PositionsComponent: React.FC = () => {
  const [isReordering, setIsReordering] = useState(false);
  const [isPositionsModalOpen, setIsPositionsModalOpen] = useState(false);
  const [reload, setReload] = useState(false);

  const [reorderPositions] = useReorderPositionsMutation();

  const togglePositionsModal = () => {
    setIsPositionsModalOpen(!isPositionsModalOpen);
  };

  const [data, setData] = useState<IDataType[]>(initialData);

  const handleRowReorder = (reorderedData: IDataType[]) => {
    // here we'll get our table data in reorderedData variable
    setData(reorderedData);
  };

  const toggleReordering = () => {
    setIsReordering(!isReordering);
  };

  const handleReorderButtonClick = () => {
    toggleReordering();
  };

  const handleCancelButtonClick = () => {
    setIsReordering(false);
    setReload((prev) => !prev);
  };

  const handleDoneButtonClick = async () => {
    if (data) {
      const uids = data.map((item) => item.key);
      const response = await reorderPositions({
        position: {
          uids: uids,
        },
      });

      const { data: responseData } = response;
      if (responseData?.success) {
        toggleReordering();
      }
    }
  };

  const handleFormSubmit = () => {
    // formik.handleSubmit();
  };

  const handleOnCancel = () => {
    togglePositionsModal();
    // formik.resetForm();
  };

  const handleOnSearch = (searchText: string) => {
    console.log("searchText", searchText);
  };

  const getAccessRightsData = (data) => {
    console.log("access rights data -------------------", data);
  };

  return (
    <>
      <AntdFlex vertical gap="middle" className="rs-card bg-light flex-1 ovf-y">
        <AntdFlex justify="space-between" gap="small" align="center" className="px-1 pt-1">
          <Text className="fw-bold">{translator("accessRights.positions.positions")}</Text>
          <AntdFlex gap={10}>
            {!isReordering ? (
              <>
                <Search
                  className="rs-search-box"
                  placeholder={translator("accessRights.positions.searchPositions")}
                  onSearch={handleOnSearch}
                  onBlur={(event) => handleOnSearch(event.target.value)}
                  onChange={(event) => handleOnSearch(event.target.value)}
                />
                <AntdButton onClick={handleReorderButtonClick} type="primary" ghost>
                  {translator("accessRights.positions.reorder")}
                </AntdButton>
                <AntdButton onClick={togglePositionsModal} type="primary">
                  {translator("employeeMasters.designation.addDesignationButton")}
                </AntdButton>
              </>
            ) : (
              <>
                <AntdButton onClick={handleCancelButtonClick} type="primary" ghost>
                  {translator("modal.cancelButtonText")}
                </AntdButton>
                <AntdButton onClick={handleDoneButtonClick} type="primary">
                  {translator("employeeMasters.designation.doneButton")}
                </AntdButton>
              </>
            )}
          </AntdFlex>
        </AntdFlex>
        <AntdFlex className="px-1">
          {!isReordering ? (
            <CustomTable dataSource={[]} columns={positionColumn()} isPagination={false} className="wp100" />
          ) : (
            <CustomDraggableRowTable<IDataType>
              data={data}
              columns={draggablePositionColumns}
              rowKey="key"
              onRowReorder={handleRowReorder}
            />
          )}
        </AntdFlex>

        <CustomModal
          title={translator("employeeMasters.designation.createTitle")}
          isOpen={isPositionsModalOpen}
          closable={false}
          footer={null}
          width={700}
          primaryButtonText={translator("employeeMasters.createButton")}
          cancelText={translator("employeeMasters.cancelButton")}
          handlePrimaryButtonClick={handleFormSubmit}
          handleOnCancel={handleOnCancel}
          isPrimaryButtonDisabled={false}
          className="rs-org-modal rs-org-modal-md"
        >
          <PositionsModal getAccessRightsData={getAccessRightsData} />
        </CustomModal>
      </AntdFlex>
    </>
  );
};

export default PositionsComponent;
