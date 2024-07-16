import React from "react";

import { AntdRow, AntdCol, AntdForm, AntdInput, AntdSelect } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { IFacultyAndSubFacultyDetailsEditModal } from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";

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
          <CustomAsteriskMark value={translator("settings.academicMasters.facultyOfStudy.facultyColumn")} />
          <AntdForm.Item
            required
            validateStatus={touched.facultyOfStudy && errors.facultyOfStudy ? "error" : ""}
            help={touched.facultyOfStudy && errors.facultyOfStudy ? translator(errors.facultyOfStudy) : ""}
          >
            <AntdInput
              name="facultyOfStudy"
              placeholder={translator("settings.academicMasters.facultyOfStudy.facultyOfStudyPlaceholder")}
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
          <CustomAsteriskMark value={translator("settings.academicMasters.facultyOfStudy.mapSubFaculty")} />

          <AntdForm.Item
            required
            validateStatus={touched.subFacultyOfStudy && errors.subFacultyOfStudy ? "error" : ""}
            help={touched.subFacultyOfStudy && errors.subFacultyOfStudy ? translator(errors.subFacultyOfStudy) : ""}
          >
            <AntdSelect
              mode="multiple"
              showSearch
              value={values.subFacultyOfStudy}
              defaultValue={defaultSelectedOptions}
              placeholder={translator("settings.academicMasters.facultyOfStudy.subFacultyPlaceholder")}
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
