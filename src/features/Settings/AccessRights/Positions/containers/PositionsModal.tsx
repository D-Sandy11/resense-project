import React from "react";

import PositionsModalComponent from "@/features/Settings/AccessRights/Positions/components/PositionsModalComponent";

import { useGetPositionTypesListQuery } from "@/features/Settings/AccessRights/Positions/api";

import { IPositionsModal } from "@/features/Settings/AccessRights/Positions/Positions";

const PositionsModal: React.FC<IPositionsModal> = ({ formik, selectedAction, getAccessRightsData }) => {
  const { data: positionTypes } = useGetPositionTypesListQuery();
  // debugger
  console.log("positionTypes", positionTypes);

  return (
    <PositionsModalComponent
      getAccessRightsData={getAccessRightsData}
      positionTypes={positionTypes?.data?.position_type}
      formik={formik}
      selectedAction={selectedAction}
    />
  );
};

export default PositionsModal;
