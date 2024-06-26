import React from "react";

import { AntdFlex, AntdForm, AntdInput } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { IGenderModalProps } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const GenderModalBody: React.FC<IGenderModalProps> = ({ formik }) => {
  return (
    <AntdFlex>
      <AntdForm onFinish={formik.handleSubmit}>
        <AntdForm.Item
          required
          label={translator("employeeMasters.gender.title")}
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
      </AntdForm>
    </AntdFlex>
  );
};
export default GenderModalBody;
