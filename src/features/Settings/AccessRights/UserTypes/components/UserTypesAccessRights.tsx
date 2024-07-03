import React from "react";

import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";

import translator from "@/i18n/translator";
import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";

const { Text } = AntdTypography;

const UserTypesAccessRightsModal: React.FC = ({ getAccessRightsData, userType }) => {
  return (
    <AntdFlex vertical>
      <Text>User Type</Text>
      <Text>{userType}</Text>
      {/* TODO: will be uncommented on merging access rights PR */}
      {/* edit mode */}

      <AccessRightsTable accessRigthsData={""} getAccessRightsData={getAccessRightsData} mode={"edit"} />
      {/* <>Access Right Table</> */}
    </AntdFlex>
  );
};

export default UserTypesAccessRightsModal;
