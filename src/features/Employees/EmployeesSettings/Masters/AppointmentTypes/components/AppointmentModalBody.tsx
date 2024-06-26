import React from "react";

import { AntdFlex, AntdForm, AntdInput } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { IGenderModalProps } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const AppointmentModalBody: React.FC<IGenderModalProps> = ({ formik }) => {
  return (
    <AntdFlex>
      <AntdForm onFinish={formik.handleSubmit}>
        <AntdForm.Item
          required
          label={translator("employeeMasters.appointments.title")}
          validateStatus={formik.touched.appt_type && formik.errors.appt_type ? "error" : ""}
          help={formik.touched.appt_type && formik.errors.appt_type ? translator(formik.errors.appt_type) : ""}
        >
          <AntdInput
            name="appt_type"
            placeholder={translator("employeeMasters.appointments.addPlaceholder")}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.appt_type}
          />
        </AntdForm.Item>
      </AntdForm>
    </AntdFlex>
  );
};
export default AppointmentModalBody;
