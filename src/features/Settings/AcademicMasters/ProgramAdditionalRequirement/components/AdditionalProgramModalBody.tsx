import React from "react";

import { AntdFlex, AntdForm, AntdInput } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { ICreateAdditionalProgramModal } from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";

const AdditionalProgramModalBody: React.FC<ICreateAdditionalProgramModal> = ({ formik }) => {
  const { touched, errors, values, handleBlur, handleChange } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical>
        <AntdForm.Item
          required
          label={translator("settings.academicMasters.additionalPrograms.label")}
          validateStatus={touched.program && errors.program ? "error" : ""}
          help={touched.program && errors.program ? translator(errors.program) : ""}
        >
          <AntdInput
            count={{
              show: true,
              max: 60,
            }}
            name="program"
            type="text"
            value={values.program}
            onBlur={handleBlur}
            onChange={handleChange}
          />
        </AntdForm.Item>
      </AntdFlex>
    </AntdForm>
  );
};

export default AdditionalProgramModalBody;
