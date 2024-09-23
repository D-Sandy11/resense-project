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
    <AntdFlex vertical>
      <AntdFlex vertical gap="small" className="mb-0.5">
        <Text className="form-label-text fs-3">{translator("accessRights.userTypes.userType")}</Text>
        <Text className="form-text fs-4">{userType}</Text>
      </AntdFlex>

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
    </AntdFlex>
  );
};

export default UserTypesAccessRightsModal;
