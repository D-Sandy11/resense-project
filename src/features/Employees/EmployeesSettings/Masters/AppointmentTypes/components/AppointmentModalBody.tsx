import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";

import { IGenderModalProps } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const AppointmentModalBody: React.FC<IGenderModalProps> = ({ formik }) => {
  return (
    <AntdForm onFinish={formik.handleSubmit}>
      <AntdRow>
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("employeeMasters.appointments.title")} />
          <AntdForm.Item
            required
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
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};
export default AppointmentModalBody;
