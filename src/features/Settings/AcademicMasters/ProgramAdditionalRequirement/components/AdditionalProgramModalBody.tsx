import React from "react";

import { AntdRow, AntdCol, AntdForm, AntdInput } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { ICreateAdditionalProgramModal } from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";

const AdditionalProgramModalBody: React.FC<ICreateAdditionalProgramModal> = ({ formik }) => {
  const { touched, errors, values, handleBlur, handleChange } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdRow>
        <AntdCol span={18}>
          <CustomAsteriskMark value={translator("settings.academicMasters.additionalPrograms.label")} />
          <AntdForm.Item
            required
            validateStatus={touched.program && errors.program ? "error" : ""}
            help={touched.program && errors.program ? translator(errors.program) : ""}
          >
            <AntdInput
              count={{
                show: true,
                max: 200,
              }}
              name="program"
              type="text"
              placeholder={translator("settings.academicMasters.additionalPrograms.additionalProgramPlaceholder")}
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
