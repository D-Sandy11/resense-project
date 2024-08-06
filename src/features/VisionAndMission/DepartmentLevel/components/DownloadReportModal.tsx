import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow, AntdSelect } from "@/core/AntdWrappers";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import translator from "@/i18n/translator";

import { UNIVERSITY } from "@/features/VisionAndMission/contants";
import { IDownloadReportProps } from "@/features/VisionAndMission/DepartmentLevel/department";

import "@/features/VisionAndMission/UniversityInstituteLevel/components/styles.scss";

const DownloadReportModal: React.FC<IDownloadReportProps> = ({
  formik,
  selectedEducationalist,
  selectedDepartmentLabel,
  selectedDepartmentValue,
  selectedEducationalistLabel,
  concatenatedYears,
}) => {
  const {
    data: {
      attributes: { organisation_type },
    },
  } = useAppSelector((state: RootState) => state.login);

  return (
    <AntdForm layout="vertical">
      <AntdRow gutter={60}>
        {organisation_type === UNIVERSITY && (
          <AntdCol span={12}>
            <AntdForm.Item
              label={translator("visiosnAndMission.universityOrInstitue.educationalUnit")}
              required
              validateStatus={formik.touched.edu_unit_uid && formik.errors.edu_unit_uid ? "error" : ""}
              help={
                formik.touched.edu_unit_uid && formik.errors.edu_unit_uid ? translator(formik.errors.edu_unit_uid) : ""
              }
            >
              <AntdInput name="educationalist" type="hidden" value={selectedEducationalist} />
              <AntdInput readOnly value={selectedEducationalistLabel} />
            </AntdForm.Item>
          </AntdCol>
        )}
        <AntdCol span={12}>
          <AntdForm.Item
            label={translator("visiosnAndMission.department.departmentList")}
            required
            validateStatus={formik.touched.dept_uid && formik.errors.dept_uid ? "error" : ""}
            help={formik.touched.dept_uid && formik.errors.dept_uid ? translator(formik.errors.dept_uid) : ""}
          >
            <AntdInput name="department" type="hidden" value={selectedDepartmentValue} />
            <AntdInput readOnly value={selectedDepartmentLabel} />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
      <AntdRow gutter={60}>
        <AntdCol span={12}>
          <AntdForm.Item
            className="academic-year"
            label={translator("visiosnAndMission.universityOrInstitue.academicYear")}
            required
            validateStatus={formik.touched.academicYears && formik.errors.academicYears ? "error" : ""}
            help={
              formik.touched.academicYears && formik.errors.academicYears ? translator(formik.errors.academicYears) : ""
            }
          >
            <AntdSelect
              placeholder={translator("visiosnAndMission.universityOrInstitue.selectAcademicYear")}
              onChange={(value) => formik.setFieldValue("academicYears", value)}
              mode="multiple"
              onBlur={formik.handleBlur}
              value={formik.values.academicYears}
              options={concatenatedYears?.map((year) => ({ value: year.value, label: year.label }))}
            />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};

export default DownloadReportModal;
