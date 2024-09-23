/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import translator from "@/i18n/translator";

import { AntdInput, AntdCol, AntdRow, AntdForm } from "@/core/AntdWrappers";

interface CoordinatorTypeFormProps {
  type: "create" | "edit";
  formik: any;
  initialValue?: string;
}

const AcademicCordinatorModalBody: React.FC<CoordinatorTypeFormProps> = ({ formik }) => {
  return (
    <AntdForm layout="vertical" onFinish={formik.handleSubmit}>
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
            <AntdInput
              name="coordinatorType"
              value={formik.values.coordinatorType}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Coordinator Type"
            />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};

export default AcademicCordinatorModalBody;
