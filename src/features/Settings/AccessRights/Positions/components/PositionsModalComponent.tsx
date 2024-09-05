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
  // debugger
  console.log("accessRightsData", accessRightsData);

  return (
    <>
      {selectedAction !== DELETE ? (
        <AntdFlex vertical>
          <AntdForm layout="vertical" onFinish={formik.handleSubmit}>
            <AntdRow gutter={120}>
              <AntdCol span={6}>
                <CustomAsteriskMark value={translator("accessRights.positions.positionName")} />
                <AntdForm.Item
                  className="mb-0"
                  required
                  validateStatus={formik.touched.positionName && formik.errors.positionName ? "error" : ""}
                  help={
                    formik.touched.positionName && formik.errors.positionName
                      ? translator(formik.errors.positionName)
                      : ""
                  }
                >
                  <AntdInput
                    name="positionName"
                    placeholder={translator("accessRights.positions.placeholder.name")}
                    onBlur={formik.handleBlur}
                    onChange={formik.handleChange}
                    value={formik.values.positionName}
                  />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={6}>
                <CustomAsteriskMark value={translator("accessRights.positions.positionType")} />
                <AntdForm.Item
                  required
                  validateStatus={formik.touched.positionType && formik.errors.positionType ? "error" : ""}
                  help={
                    formik.touched.positionType && formik.errors.positionType
                      ? translator(formik.errors.positionType)
                      : ""
                  }
                >
                  <Select
                    placeholder={translator("accessRights.positions.placeholder.type")}
                    // onChange={(value: { value: string; label: string }) => setFieldValue("coordinatorType", value)}
                    options={positionTypes}
                    value={formik.values.positionType}
                    onChange={(value) => formik.setFieldValue("positionType", value)}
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
