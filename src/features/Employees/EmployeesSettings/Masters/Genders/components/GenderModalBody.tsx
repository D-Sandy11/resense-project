import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { IGenderModalProps } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const GenderModalBody: React.FC<IGenderModalProps> = ({ formik }) => {
  return (
    <AntdForm onFinish={formik.handleSubmit}>
      <AntdRow>
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("employeeMasters.gender.title")} />
          <AntdForm.Item
            required
            validateStatus={formik.touched.gender && formik.errors.gender ? "error" : ""}
            help={formik.touched.gender && formik.errors.gender ? translator(formik.errors.gender) : ""}
          >
            <AntdInput
              name="gender"
              placeholder={translator("employeeMasters.gender.addPlacholder")}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.gender}
            />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};
export default GenderModalBody;
