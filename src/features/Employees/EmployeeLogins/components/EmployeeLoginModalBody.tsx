/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import { AntdFlex, AntdForm, AntdTypography } from "@/core/AntdWrappers";

const EmployeeLoginModalBody: React.FC<any> = ({ formName, form, initialValues, handleOnSubmit }) => {
  return (
    <AntdForm layout="vertical" initialValues={initialValues} form={form} name={formName} onFinish={handleOnSubmit}>
      <AntdFlex vertical={true}>
        <AntdFlex vertical={true} gap={12}>
          <AntdTypography.Text className="fs-5 fw-medium">Edit email stuff</AntdTypography.Text>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default EmployeeLoginModalBody;
