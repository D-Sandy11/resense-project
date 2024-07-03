import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { IGenderModalProps } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const DesignationModalBody: React.FC<IGenderModalProps> = ({ formik }) => {
  return (
    <AntdForm onFinish={formik.handleSubmit}>
      <AntdRow>
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("employeeMasters.designation.title")} />
          <AntdForm.Item
            required
            validateStatus={formik.touched.designation && formik.errors.designation ? "error" : ""}
            help={formik.touched.designation && formik.errors.designation ? translator(formik.errors.designation) : ""}
          >
            <AntdInput
              name="designation"
              placeholder={translator("employeeMasters.designation.addPlacholder")}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.designation}
            />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};
export default DesignationModalBody;
