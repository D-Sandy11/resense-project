import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";
import React from "react";

const PositionsModal: React.FC = ({ getAccessRightsData }) => {
  return <AccessRightsTable accessRigthsData={""} getAccessRightsData={getAccessRightsData} mode={"edit"} />;
};

export default PositionsModal;
