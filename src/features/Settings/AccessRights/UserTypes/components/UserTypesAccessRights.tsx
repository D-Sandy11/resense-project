import React from "react";

import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";

import translator from "@/i18n/translator";
import { AntdDivider, AntdFlex, AntdTypography } from "@/core/AntdWrappers";

const { Text } = AntdTypography;

const UserTypesAccessRightsModal: React.FC = ({ getAccessRightsData, userType, accessRightsData }) => {
  console.log("UserTypesAccessRightsModal", accessRightsData);
  return (
    <AntdFlex vertical>
      <AntdFlex vertical gap="small" className="mb-0.5">
        <Text className="form-label-text fs-3">{translator("accessRights.userTypes.userType")}</Text>{" "}
        <Text className="form-text fs-4">{userType}</Text>
      </AntdFlex>
      {/* TODO: will be uncommented on merging access rights PR */}
      {/* edit mode */}

      <AntdDivider />
      <AntdFlex vertical gap="small">
        <Text className="form-text fs-5 fw-medium">{translator("accessRights.userTypes.generalSettings")}</Text>
        {accessRightsData && (
          <AccessRightsTable
            accessRigthsData={accessRightsData}
            getAccessRightsData={getAccessRightsData}
            mode={"edit"}
          />
        )}
      </AntdFlex>
      {/* <>Access Right Table</> */}
    </AntdFlex>
  );
};

export default UserTypesAccessRightsModal;
