/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";

import { AntdButton, AntdFlex, AntdInput, AntdTypography } from "@/core/AntdWrappers";

import CustomDraggableRowTable from "@/shared/CustomDraggableRowsTable";
import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";

import translator from "@/i18n/translator";
import { draggablePositionColumns, positionColumn } from "../utils";

import { IDataType } from "../Positions";
import { useGetPositionsListQuery } from "../api";
import PositionsModal from "../containers/PositionsModal";
import { transformAccessRightsData } from "@/shared/AccessRightsTable/FormatAccessRights";
import { useGetUserTypesAccessRightsQuery } from "../../UserTypes/api";
import { EMPLOYEE } from "../../UserTypes/utils";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

const { Text } = AntdTypography;

// use DragHandle component exported from this file

interface IPositionsComponent {
  handleDoneButtonClick: () => void;
  handleCancelButtonClick: () => void;
  handleReorderButtonClick: () => void;
  handleRowReorder: (reorderedData: IDataType[]) => void;
  handleCreatePosition: () => void;
  isReordering: boolean;
  data: IDataType[];
  formik: any;
  accessRightsData: any;
  getAccessRightsData: (values: any) => void;
}

const PositionsComponent: React.FC<IPositionsComponent> = ({
  handleDoneButtonClick,
  handleCancelButtonClick,
  handleReorderButtonClick,
  handleRowReorder,
  handleCreatePosition,
  isReordering,
  data,
  formik,
  accessRightsData,
  getAccessRightsData,
}) => {
  const { data: positionsData } = useGetPositionsListQuery();
  const [isPositionsModalOpen, setIsPositionsModalOpen] = useState(false);

  const [filteredData, setFilteredData] = useState(positionsData?.data || []);

  const togglePositionsModal = () => {
    setIsPositionsModalOpen(!isPositionsModalOpen);
  };

  const { data: userTypesAccessRights } = useGetUserTypesAccessRightsQuery({
    user_type: EMPLOYEE,
  });

  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  useEffect(() => {
    if (userTypesAccessRights?.data) {
      setFormattedAccessRights(transformAccessRightsData(userTypesAccessRights.data));
    }
  }, [userTypesAccessRights]);

  const handleOnCancel = () => {
    togglePositionsModal();
    // formik.resetForm();
  };

  useEffect(() => {
    // Update filtered data whenever positionsData changes
    if (positionsData?.data) {
      setFilteredData(positionsData.data);
    }
  }, [positionsData]);

  const handleOnSearch = (text: string) => {
    if (text) {
      const filtered = positionsData?.data.filter((item: IDataType) => {
        return (
          item?.attributes?.name?.toLowerCase().includes(text.toLowerCase()) ||
          item?.attributes?.position_type?.toLowerCase().includes(text.toLowerCase())
        );
      });
      setFilteredData(filtered);
    } else {
      setFilteredData(positionsData?.data || []);
    }
  };

  return (
    <>
      <AntdFlex vertical gap="middle" className="rs-card bg-light flex-1 ovf-y">
        <AntdFlex justify="space-between" gap="small" align="center" className="px-1 pt-1">
          <Text className="fw-bold">{translator("accessRights.positions.positions")}</Text>
          <AntdFlex gap={10}>
            {!isReordering ? (
              <>
                <AntdInput
                  className="rs-search-box rs-search-box-sm fs-2 py-0.5 rs-search-box-clear"
                  placeholder={translator("accessRights.positions.searchPositions")}
                  prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
                  onChange={(event) => handleOnSearch(event.target.value)}
                  allowClear
                />

                <AntdButton onClick={handleReorderButtonClick} type="primary" ghost>
                  {translator("accessRights.positions.reorder")}
                </AntdButton>
                <AntdButton onClick={togglePositionsModal} type="primary">
                  {translator("accessRights.positions.createPosition")}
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
            <CustomTable dataSource={filteredData} columns={positionColumn()} isPagination={false} className="wp100" />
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
          handlePrimaryButtonClick={handleCreatePosition}
          handleOnCancel={handleOnCancel}
          isPrimaryButtonDisabled={false}
          className="full-screen-modal"
        >
          <PositionsModal
            getAccessRightsData={getAccessRightsData}
            acessRightsData={formattedAccessRights}
            formik={formik}
            accessRightsData={accessRightsData}
          />
        </CustomModal>
      </AntdFlex>
    </>
  );
};

export default PositionsComponent;

// diploma ->
// resourceable_type: edu_lvl
// uid: abcd
// employee_type: teach/non

// ug

// first year
// resourceable_type: department
// uid: abcd
// employee_type: teach/non

// educational_levels.ug ? ug

// "educational_levels": {
//             ug: {
//                 "uid": "f753d3ad-6e6f-48de-b778-cdbe499d20d9",
//             },
//             pg: {
//                 "uid": "776ea628-af6a-40dc-9c57-7262ea1c6b62",
//             },
//             phd: {
//                 "uid": "d8efc88a-5a63-4eba-a5ff-93d77aa5a187",
//             },
//             diploma: {
//                 "uid": "70768791-0d92-4d23-937d-ea3848e01c02",
//             }
//           },
//         "academic_departments": {
//             first_year_dept: {
//                 "uid": "43ce5f1d-8322-4353-b8a3-bd9bb317b52a",
//             }
//           }
