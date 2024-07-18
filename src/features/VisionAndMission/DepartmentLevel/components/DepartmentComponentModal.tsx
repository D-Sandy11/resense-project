import React, { useEffect } from "react";

import {
  AntdForm,
  AntdInput,
  AntdButton,
  AntdRow,
  AntdCol,
  AntdSelect,
  AntdTypography,
  AntdUpload,
} from "@/core/AntdWrappers";
import { DeleteOutlined, PlusOutlined } from "@/core/AntdIconsWrappers";
import translator from "@/i18n/translator";

import { IDeaprtmentProps } from "@/features/VisionAndMission/DepartmentLevel/department";

const { Text } = AntdTypography;

const DepartmentComponentModal: React.FC<IDeaprtmentProps> = ({
  formik,
  components,
  fromYearList,
  toYearList,
  handleAddComponent,
  handleComponentChange,
  handleRemoveComponent,
  selectedEducationalist,
  selectedEducationalistLabel,
  selectedDepartmentLabel,
  selectedDepartmentValue,
}) => {
  useEffect(() => {
    if (selectedEducationalist) {
      formik.setFieldValue("edu_unit_uid", selectedEducationalist);
    }
  }, [selectedEducationalist]);

  useEffect(() => {
    if (selectedDepartmentValue) {
      formik.setFieldValue("dept_uid", selectedDepartmentValue);
    }
  }, [selectedDepartmentValue]);

  return (
    <>
      <AntdForm layout="vertical">
        <Text>{translator("visiosnAndMission.universityOrInstitue.primaryInformation")}</Text>
        <AntdRow gutter={45}>
          <AntdCol span={6}>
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
          <AntdCol span={6}>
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

        <Text>{translator("visiosnAndMission.universityOrInstitue.additionalInformation")}</Text>
        <AntdRow gutter={16}>
          <AntdCol span={3}>
            <AntdForm.Item
              label={translator("visiosnAndMission.universityOrInstitue.fromYear")}
              required
              validateStatus={formik.touched.from_year && formik.errors.from_year ? "error" : ""}
              help={formik.touched.from_year && formik.errors.from_year ? translator(formik.errors.from_year) : ""}
            >
              <AntdSelect
                placeholder={translator("visiosnAndMission.universityOrInstitue.selectFromYear")}
                onChange={(value) => formik.setFieldValue("from_year", value)}
                onBlur={formik.handleBlur}
                value={formik.values.from_year}
                options={fromYearList?.map((year) => ({ value: year.value, label: year.label }))}
              />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={3}>
            <AntdForm.Item
              label={translator("visiosnAndMission.universityOrInstitue.toYear")}
              required
              validateStatus={formik.touched.to_year && formik.errors.to_year ? "error" : ""}
              help={formik.touched.to_year && formik.errors.to_year ? translator(formik.errors.to_year) : ""}
            >
              <AntdSelect
                placeholder={translator("visiosnAndMission.universityOrInstitue.selectToYear")}
                onChange={(value) => formik.setFieldValue("to_year", value)}
                onBlur={formik.handleBlur}
                value={formik.values.to_year}
                options={toYearList?.map((year) => ({ value: year.value, label: year.label }))}
              />
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>

        <Text>{translator("visiosnAndMission.universityOrInstitue.vision")}</Text>
        <AntdRow gutter={50}>
          <AntdCol span={18}>
            <AntdForm.Item
              label={translator("visiosnAndMission.universityOrInstitue.vision")}
              required
              validateStatus={formik.touched.vision && formik.errors.vision ? "error" : ""}
              help={formik.touched.vision && formik.errors.vision ? translator(formik.errors.vision) : ""}
            >
              <AntdInput.TextArea
                name="vision"
                rows={4}
                placeholder={translator("visiosnAndMission.universityOrInstitue.enterVision")}
                maxLength={500}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.vision}
              />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={6}>
            <AntdForm.Item
              label={translator("visiosnAndMission.universityOrInstitue.approvedBy")}
              validateStatus={formik.touched.vision_approved_in && formik.errors.vision_approved_in ? "error" : ""}
              help={
                formik.touched.vision_approved_in && formik.errors.vision_approved_in
                  ? translator(formik.errors.vision_approved_in)
                  : ""
              }
            >
              <AntdInput
                name="vision_approved_in"
                placeholder={translator("visiosnAndMission.universityOrInstitue.sampleText")}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.vision_approved_in}
              />
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>

        <Text>{translator("visiosnAndMission.universityOrInstitue.mission")}</Text>
        <AntdRow gutter={50}>
          <AntdCol span={18}>
            <AntdForm.Item
              label={translator("visiosnAndMission.universityOrInstitue.mission")}
              required
              validateStatus={formik.touched.mission && formik.errors.mission ? "error" : ""}
              help={formik.touched.mission && formik.errors.mission ? translator(formik.errors.mission) : ""}
            >
              <AntdInput.TextArea
                name="mission"
                rows={4}
                placeholder={translator("visiosnAndMission.universityOrInstitue.enterMission")}
                maxLength={800}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.mission}
              />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={6}>
            <AntdForm.Item
              label={translator("visiosnAndMission.universityOrInstitue.approvedBy")}
              validateStatus={formik.touched.mission_approved_in && formik.errors.mission_approved_in ? "error" : ""}
              help={
                formik.touched.mission_approved_in && formik.errors.mission_approved_in
                  ? translator(formik.errors.mission_approved_in)
                  : ""
              }
            >
              <AntdInput
                name="mission_approved_in"
                placeholder={translator("visiosnAndMission.universityOrInstitue.sampleText")}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.mission_approved_in}
              />
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>

        <Text>{translator("visiosnAndMission.universityOrInstitue.mission_components")}</Text>

        {components.map((component, index) => (
          <AntdRow key={component.uid}>
            <AntdCol span={2}>
              <AntdButton type="primary" ghost name="label">
                M{component.label}
              </AntdButton>
            </AntdCol>
            <AntdCol span={4}>
              <AntdForm.Item
                validateStatus={
                  formik.touched.mission_components?.[index]?.description &&
                  formik.errors.mission_components?.[index]?.description
                    ? "error"
                    : ""
                }
                help={
                  formik.touched.mission_components?.[index]?.description &&
                  formik.errors.mission_components?.[index]?.description
                    ? translator(formik.errors.mission_components[index].description)
                    : ""
                }
              >
                <AntdInput
                  placeholder={translator("visiosnAndMission.universityOrInstitue.sampleText")}
                  name={`mission_components[${index}].description`}
                  value={formik.values.mission_components[index]?.description}
                  onChange={(e) => handleComponentChange(component.label, e)}
                  onBlur={formik.handleBlur}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={1}>
              <AntdButton
                icon={<DeleteOutlined />}
                onClick={() => handleRemoveComponent(component.label)}
                disabled={component.is_removable}
              />
            </AntdCol>
            <AntdCol span={2}>
              <AntdButton type="primary" icon={<PlusOutlined />} onClick={handleAddComponent} />
            </AntdCol>
          </AntdRow>
        ))}

        <AntdRow>
          <Text>{translator("visiosnAndMission.universityOrInstitue.documentForReference")}</Text>
        </AntdRow>
        <AntdRow>
          <AntdForm.Item>
            <AntdUpload>
              <AntdButton> {translator("visiosnAndMission.universityOrInstitue.upload")}</AntdButton>
            </AntdUpload>
          </AntdForm.Item>
        </AntdRow>
      </AntdForm>
    </>
  );
};

export default DepartmentComponentModal;
