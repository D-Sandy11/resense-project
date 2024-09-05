import React from "react";

import PositionsModalComponent from "@/features/Settings/AccessRights/Positions/components/PositionsModalComponent";

import { useGetPositionTypesListQuery } from "@/features/Settings/AccessRights/Positions/api";

import { IPositionsModal } from "@/features/Settings/AccessRights/Positions/Positions";

const PositionsModal: React.FC<IPositionsModal> = ({
  formik,
  selectedAction,
  getAccessRightsData,
  positionData,
  accessRightsData,
}) => {
  const { data: positionTypes } = useGetPositionTypesListQuery();
  // debugger
  console.log("positionTypes", positionTypes, accessRightsData);

  return (
    <PositionsModalComponent
      getAccessRightsData={getAccessRightsData}
      positionTypes={positionTypes?.data?.position_type}
      formik={formik}
      selectedAction={selectedAction}
      positionData={positionData}
      accessRightsData={accessRightsData}
    />
  );
};

export default PositionsModal;
