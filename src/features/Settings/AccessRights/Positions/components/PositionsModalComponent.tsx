import React from "react";

import { AntdCol, AntdDivider, AntdFlex, AntdForm, AntdInput, AntdRow, Select } from "@/core/AntdWrappers";
import { DELETE } from "@/features/Settings/constants";

import translator from "@/i18n/translator";
import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { IPositionsModalComponent } from "../Positions";

const PositionsModalComponent: React.FC<IPositionsModalComponent> = ({
  getAccessRightsData,
  positionTypes,
  formik,
  selectedAction,
  accessRightsData,
  // getChildData,
}) => {
  // const { data: userTypesAccessRights } = useGetUserTypesAccessRightsQuery({
  //   user_type: EMPLOYEE,
  // });

  // const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  // useEffect(() => {
  //   if (userTypesAccessRights?.data) {
  //     // formattedAccessRights = transformAccessRightsData(userTypesAccessRights.data);
  //     setFormattedAccessRights(transformAccessRightsData(userTypesAccessRights.data));
  //     console.log("formatted access rights", formattedAccessRights);
  //   }
  // }, [userTypesAccessRights]);

  return (
    <>
      {selectedAction !== DELETE ? (
        <AntdFlex vertical>
          <AntdForm layout="vertical">
            <AntdRow gutter={120}>
              <AntdCol span={6}>
                <CustomAsteriskMark value={translator("accessRights.positions.positionName")} />
                <AntdForm.Item className="mb-0">
                  <AntdInput name="Position Name" placeholder={translator("accessRights.positions.positionName")} />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={6}>
                <CustomAsteriskMark value={translator("accessRights.positions.positionType")} />
                <AntdForm.Item>
                  <Select
                    placeholder={translator("settings.selectHere")}
                    // onChange={(value: { value: string; label: string }) => setFieldValue("coordinatorType", value)}
                    options={positionTypes}
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdForm>
          <AntdDivider className="mt-0" />
          <AccessRightsTable
            accessRigthsData={accessRightsData}
            getAccessRightsData={getAccessRightsData}
            mode={"edit"}
          />
        </AntdFlex>
      ) : (
        <>{translator("deleteConfirmationModalMsg") + formik.values.positionName} </>
      )}
    </>
  );
};

export default PositionsModalComponent;
