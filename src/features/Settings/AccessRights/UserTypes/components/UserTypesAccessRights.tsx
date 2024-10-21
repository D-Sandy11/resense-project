/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";

import translator from "@/i18n/translator";
import { AntdDivider, AntdFlex, AntdTypography } from "@/core/AntdWrappers";

const { Text } = AntdTypography;

interface IUserTypesAccessRightsModal {
  getAccessRightsData: (data: any) => void;
  userType: string;
  accessRightsData: any;
}
const UserTypesAccessRightsModal: React.FC<IUserTypesAccessRightsModal> = ({
  getAccessRightsData,
  userType,
  accessRightsData,
}) => {
  return (
    <AntdFlex vertical style={{ height: "100%" }}>
      <AntdFlex vertical gap="small" className="mb-0.5">
        <Text className="form-label-text fs-3">{translator("accessRights.userTypes.userType")}</Text>
        <Text className="form-text fs-4">{userType}</Text>
      </AntdFlex>

      {/* edit mode */}
      <AntdDivider />
      
        {accessRightsData && (
          <AccessRightsTable
            accessRigthsData={accessRightsData}
            getAccessRightsData={getAccessRightsData}
            mode={"edit"}
          />
        )}
    </AntdFlex>
  );
};

export default UserTypesAccessRightsModal;
