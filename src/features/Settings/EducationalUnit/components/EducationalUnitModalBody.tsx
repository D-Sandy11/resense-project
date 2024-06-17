import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { IEducationalUnitModal } from "@/features/Settings/EducationalUnit/educational";

const { Text } = Typography;

const EducationalUnitModalBody: React.FC<IEducationalUnitModal> = ({ formik }) => {
  const { touched, errors, values, handleBlur, handleChange } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdRow>
        <AntdCol span={12}>
          <Text className="fs-3 form-label-text d-block mb-0.5">
            {translator("settings.educationalUnit.modal.nameLabel")}
            <Text className="error-message fs-2">*</Text>
          </Text>
          <AntdForm.Item
            required
            validateStatus={touched.name && errors.name ? "error" : ""}
            help={touched.name && errors.name ? translator(errors.name) : ""}
          >
            <AntdInput name="name" type="text" value={values.name} onBlur={handleBlur} onChange={handleChange} />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
      <AntdRow>
        <AntdCol span={12}>
          <Text className="fs-3 form-label-text d-block mb-0.5">
            {translator("settings.educationalUnit.modal.codeLabel")}
            <Text className="error-message fs-2">*</Text>
          </Text>
          <AntdForm.Item
            required
            validateStatus={touched.code && errors.code ? "error" : ""}
            help={touched.code && errors.code ? translator(errors.code) : ""}
          >
            <AntdInput name="code" type="text" value={values.code} onBlur={handleBlur} onChange={handleChange} />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};

export default EducationalUnitModalBody;
