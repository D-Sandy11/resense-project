/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import translator from "@/i18n/translator";

import { AntdInput, AntdCol, AntdRow, AntdForm, AntdTypography, AntdDivider } from "@/core/AntdWrappers";
import AccessRightsTable, { EDIT } from "@/shared/AccessRightsTable/AccessRightsTable";
import { DELETE } from "@/utils/constants/apiConstants";
import { IPositionData } from "../../ErpCoordinator";

interface CoordinatorTypeFormProps {
  type: "create" | "edit";
  formik: any;
  initialValue?: string;
  accessRigthsData?: any;
  getAccessRightsData?: (values: any) => void;
  selectedAction?: string;
  item?: IPositionData;
  erpCoordinatorType?: string;
}

const AcademicCordinatorModalBody: React.FC<CoordinatorTypeFormProps> = ({
  formik,
  accessRigthsData,
  getAccessRightsData,
  selectedAction,
  item,
  erpCoordinatorType,
}) => {
  return (
    <AntdForm className="d-flex flex-column ovf-y" layout="vertical" onFinish={formik.handleSubmit}>
      <AntdRow>
        <AntdCol span={6}>
          <AntdForm.Item
            label="Coordinator Type*"
            validateStatus={formik.touched.coordinatorType && formik.errors.coordinatorType ? "error" : ""}
            help={
              formik.touched.coordinatorType && formik.errors.coordinatorType
                ? translator(formik.errors.coordinatorType)
                : ""
            }
          >
            {selectedAction === DELETE && <AntdTypography.Text>{item?.attributes.name}</AntdTypography.Text>}
            {(selectedAction == EDIT || selectedAction == "Create") && (
              <AntdInput
                name="coordinatorType"
                value={formik.values.coordinatorType}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Coordinator Type"
              />
            )}
            {erpCoordinatorType === "overall" && (
              <AntdTypography.Text>{translator("erpCoordinator.modal.overallErpTitle")}</AntdTypography.Text>
            )}
            {erpCoordinatorType === "office" && (
              <AntdTypography.Text>{translator("erpCoordinator.modal.officeErpTitle")}</AntdTypography.Text>
            )}
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>

      <AntdDivider />
      {accessRigthsData && (
        <AccessRightsTable
          accessRigthsData={accessRigthsData}
          getAccessRightsData={getAccessRightsData}
          mode={selectedAction === DELETE ? "view" : "edit"}
        />
      )}
    </AntdForm>
  );
};

export default AcademicCordinatorModalBody;
