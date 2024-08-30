import React from "react";
import PositionsModalComponent from "../components/PositionsModalComponent";
import { useGetPositionTypesListQuery } from "../api";

const PositionsModal: React.FC = ({ formik, selectedAction, getAccessRightsData }) => {
  const { data: positionTypes } = useGetPositionTypesListQuery();

  return (
    <PositionsModalComponent
      getAccessRightsData={getAccessRightsData}
      positionTypes={positionTypes?.data}
      formik={formik}
      selectedAction={selectedAction}
    />
  );
};

export default PositionsModal;
