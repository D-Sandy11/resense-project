import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { IEducationalUnitModal } from "@/features/Settings/EducationalUnit/educational";

const EducationalUnitModalBody: React.FC<IEducationalUnitModal> = ({ formik }) => {
  const { touched, errors, values, handleBlur, handleChange } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdRow>
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("settings.educationalUnit.modal.nameLabel")} />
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
          <CustomAsteriskMark value={translator("settings.educationalUnit.modal.codeLabel")} />
          <AntdForm.Item
            required
            validateStatus={touched.code && errors.code ? "error" : ""}
            help={touched.code && errors.code ? translator(errors.code) : ""}
          >
            <AntdInput
              name="code"
              type="text"
              value={values.code.toUpperCase()}
              onBlur={handleBlur}
              onChange={handleChange}
            />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};

export default EducationalUnitModalBody;
