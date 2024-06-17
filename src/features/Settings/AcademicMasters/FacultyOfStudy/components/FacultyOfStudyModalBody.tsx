import React from "react";

import { AntdRow, AntdCol, AntdForm, AntdInput, AntdSelect, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { IFacultyAndSubFacultyDetailsEditModal } from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";

const { Text } = Typography;

const FacultyOfStudyModalBody: React.FC<IFacultyAndSubFacultyDetailsEditModal> = ({
  formik,
  defaultSelectedOptions,
  subFacultyOptions,
}) => {
  const { touched, errors, values, handleBlur, handleChange, setFieldValue } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdRow>
        <AntdCol span={12}>
          <Text className="fs-3 form-label-text d-block mb-0.5">
            {translator("settings.academicMasters.facultyOfStudy.facultyColumn")}
            <Text className="error-message fs-2">*</Text>
          </Text>
          <AntdForm.Item
            required
            validateStatus={touched.facultyOfStudy && errors.facultyOfStudy ? "error" : ""}
            help={touched.facultyOfStudy && errors.facultyOfStudy ? translator(errors.facultyOfStudy) : ""}
          >
            <AntdInput
              name="facultyOfStudy"
              type="text"
              value={values.facultyOfStudy}
              onBlur={handleBlur}
              onChange={handleChange}
            />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
      <AntdRow>
        <AntdCol span={12}>
          <Text className="fs-3 form-label-text d-block mb-0.5">
            {translator("settings.academicMasters.facultyOfStudy.mapSubFaculty")}
            <Text className="error-message fs-2">*</Text>
          </Text>
          <AntdForm.Item
            required
            validateStatus={touched.subFacultyOfStudy && errors.subFacultyOfStudy ? "error" : ""}
            help={touched.subFacultyOfStudy && errors.subFacultyOfStudy ? translator(errors.subFacultyOfStudy) : ""}
          >
            <AntdSelect
              mode="multiple"
              showSearch
              defaultValue={defaultSelectedOptions}
              onBlur={handleBlur}
              onChange={(value) => setFieldValue("subFacultyOfStudy", value)}
              options={subFacultyOptions}
            />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};

export default FacultyOfStudyModalBody;
