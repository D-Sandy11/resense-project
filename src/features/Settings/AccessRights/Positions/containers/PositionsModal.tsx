import React from "react";

import PositionsModalComponent from "@/features/Settings/AccessRights/Positions/components/PositionsModalComponent";

import { useGetPositionTypesListQuery } from "@/features/Settings/AccessRights/Positions/api";

import { IPositionsModal } from "@/features/Settings/AccessRights/Positions/Positions";

const PositionsModal: React.FC<IPositionsModal> = ({
  formik,
  selectedAction,
  getAccessRightsData,
  positionData,
  acessRightsData,
}) => {
  const { data: positionTypes } = useGetPositionTypesListQuery();
  // debugger
  console.log("positionTypes", positionTypes, acessRightsData);

  return (
    <PositionsModalComponent
      getAccessRightsData={getAccessRightsData}
      positionTypes={positionTypes?.data?.position_type}
      formik={formik}
      selectedAction={selectedAction}
      positionData={positionData}
      acessRightsData={acessRightsData}
    />
  );
};

export default PositionsModal;
