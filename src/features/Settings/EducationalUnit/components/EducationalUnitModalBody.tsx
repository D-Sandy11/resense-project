import React from "react";

import { AntdFlex, AntdForm, AntdInput } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { IEducationalUnitModal } from "@/features/Settings/EducationalUnit/educational";

const EducationalUnitModalBody: React.FC<IEducationalUnitModal> = ({ formik }) => {
  const { touched, errors, values, handleBlur, handleChange } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical>
        <AntdForm.Item
          required
          label={translator("settings.educationalUnit.modal.nameLabel")}
          validateStatus={touched.name && errors.name ? "error" : ""}
          help={touched.name && errors.name ? translator(errors.name) : ""}
        >
          <AntdInput name="name" type="text" value={values.name} onBlur={handleBlur} onChange={handleChange} />
        </AntdForm.Item>
        <AntdForm.Item
          required
          label={translator("settings.educationalUnit.modal.codeLabel")}
          validateStatus={touched.code && errors.code ? "error" : ""}
          help={touched.code && errors.code ? translator(errors.code) : ""}
        >
          <AntdInput name="code" type="text" value={values.code} onBlur={handleBlur} onChange={handleChange} />
        </AntdForm.Item>
      </AntdFlex>
    </AntdForm>
  );
};

export default EducationalUnitModalBody;
