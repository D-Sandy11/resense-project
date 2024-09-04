import React, { useEffect, useState } from "react";

import { AntdButton, AntdFlex, AntdInput, AntdTypography } from "@/core/AntdWrappers";

import CustomDraggableRowTable from "@/shared/CustomDraggableRowsTable";
import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";

import translator from "@/i18n/translator";
import { draggablePositionColumns, positionColumn } from "../utils";

import { IDataType } from "../Positions";
import { useCreatePositionMutation, useGetPositionsListQuery } from "../api";
import PositionsModal from "../containers/PositionsModal";
import { transformAccessRightsData } from "@/shared/AccessRightsTable/FormatAccessRights";
import { useGetUserTypesAccessRightsQuery } from "../../UserTypes/api";
import { EMPLOYEE } from "../../UserTypes/utils";

const { Text } = AntdTypography;
const { Search } = AntdInput;

// use DragHandle component exported from this file

interface IPositionsComponent {
  handleDoneButtonClick: () => void;
  handleCancelButtonClick: () => void;
  handleReorderButtonClick: () => void;
  handleRowReorder: (reorderedData: IDataType[]) => void;
  isReordering: boolean;
  data: IDataType[];
}

const PositionsComponent: React.FC<IPositionsComponent> = ({
  handleDoneButtonClick,
  handleCancelButtonClick,
  handleReorderButtonClick,
  handleRowReorder,
  isReordering,
  data,
}) => {
  const { data: positionsData } = useGetPositionsListQuery();
  console.log(positionsData);
  const [isPositionsModalOpen, setIsPositionsModalOpen] = useState(false);

  const togglePositionsModal = () => {
    setIsPositionsModalOpen(!isPositionsModalOpen);
  };

  const { data: userTypesAccessRights } = useGetUserTypesAccessRightsQuery({
    user_type: EMPLOYEE,
  });

  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  useEffect(() => {
    if (userTypesAccessRights?.data) {
      // formattedAccessRights = transformAccessRightsData(userTypesAccessRights.data);
      setFormattedAccessRights(transformAccessRightsData(userTypesAccessRights.data));
      console.log("formatted access rights", formattedAccessRights);
    }
  }, [userTypesAccessRights]);

  const [createPosition] = useCreatePositionMutation();

  const handleCreatePosition = (data) => {
    // debugger;
    console.log("inside handle create position", data);
    const response = createPosition();

    if (response?.data) {
    }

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
            <CustomTable
              dataSource={positionsData?.data}
              columns={positionColumn()}
              isPagination={false}
              className="wp100"
            />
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
          <PositionsModal getAccessRightsData={getAccessRightsData} acessRightsData={formattedAccessRights} />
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
