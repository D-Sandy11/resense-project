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
  positionData,
}) => {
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
                    disabled={positionData?.is_seeded}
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
                    options={positionTypes}
                    value={formik.values.positionType || undefined}
                    onChange={(value) => formik.setFieldValue("positionType", value)} // Update Formik state on change
                    onBlur={() => formik.setFieldTouched("positionType", true)} // Manually trigger Formik's blur
                    disabled={positionData?.is_seeded}
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdForm>
          <AntdDivider className="mt-0" />
          {accessRightsData && (
            <AccessRightsTable
              accessRigthsData={accessRightsData}
              getAccessRightsData={getAccessRightsData}
              mode={"edit"}
            />
          )}
        </AntdFlex>
      ) : (
        <>{translator("deleteConfirmationModalMsg") + formik.values.positionName} </>
      )}
    </>
  );
};

export default PositionsModalComponent;
