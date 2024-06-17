import React from "react";

import { AntdRow, AntdCol, AntdForm, AntdInput, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { ICreateAdditionalProgramModal } from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";

const { Text } = Typography;

const AdditionalProgramModalBody: React.FC<ICreateAdditionalProgramModal> = ({ formik }) => {
  const { touched, errors, values, handleBlur, handleChange } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdRow>
        <AntdCol span={18}>
          <Text className="fs-3 form-label-text d-block mb-0.5">
            {translator("settings.academicMasters.additionalPrograms.label")}
            <Text className="error-message fs-2">*</Text>
          </Text>
          <AntdForm.Item
            required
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
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};

export default AdditionalProgramModalBody;
