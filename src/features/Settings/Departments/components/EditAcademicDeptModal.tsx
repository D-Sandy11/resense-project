import React from "react";
import { AntdFlex, Typography, AntdDivider, AntdForm, AntdInput, Select, AntdCheckbox } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { IEditAcademicModal } from "@/features/Settings/Departments/department";

const { Title, Text } = Typography;

const EditAcademicDeptModal: React.FC<IEditAcademicModal> = ({
  setFieldValue,
  handleChange,
  values,
  errors,
  touched,
}) => {
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap="small">
        <AntdFlex>
          <Title level={5}>{translator("settings.departments.nameAndcode")}</Title>
        </AntdFlex>

        <AntdFlex gap="large">
          <AntdForm.Item
            label={translator("settings.departments.departmentName")}
            validateStatus={touched.departmentName && errors.departmentName ? "error" : ""}
            help={touched.departmentName && errors.departmentName ? translator(errors.departmentName) : ""}
          >
            <AntdInput
              name="departmentName"
              placeholder={translator("settings.departments.departmentName")}
              value={values.departmentName}
              onChange={handleChange}
            />
          </AntdForm.Item>

          <AntdForm.Item label={translator("settings.departments.departmentCode")}>
            <Text>{values.departmentCode}</Text>
          </AntdForm.Item>
        </AntdFlex>
      </AntdFlex>

      <AntdDivider />

      <AntdFlex vertical>
        <AntdFlex>
          <Title level={5}>{translator("settings.departments.eduLevel")}</Title>
        </AntdFlex>

        <AntdForm.Item label={translator("settings.departments.eduLevel")}>
          <Text>{values.eduLevel}</Text>
        </AntdForm.Item>
      </AntdFlex>

      <AntdDivider />

      <AntdFlex vertical align="flex-start">
        <AntdFlex>
          <Title level={5}>{translator("settings.departments.facultyOfStudy")}</Title>
        </AntdFlex>

        <AntdFlex gap="large">
          <AntdForm.Item label={translator("settings.departments.facultyOfStudy")}>
            <Text>{values.facultyOfStudy}</Text>
          </AntdForm.Item>

          <AntdForm.Item
            label={translator("settings.departments.subFacultyOfStudy")}
            validateStatus={touched.subFacultyOfStudy && errors.subFacultyOfStudy ? "error" : ""}
            help={touched.subFacultyOfStudy && errors.subFacultyOfStudy ? translator(errors.subFacultyOfStudy) : ""}
          >
            <Select
              mode="multiple"
              placeholder="Select here"
              value={values.subFacultyOfStudy}
              onChange={(value) => setFieldValue("subFacultyOfStudy", value)}
            >
              <Select.Option value="UG">UG</Select.Option>
              <Select.Option value="PG">PG</Select.Option>
              <Select.Option value="DIPLOMA">DIPLOMA</Select.Option>
              <Select.Option value="School">School</Select.Option>
            </Select>
          </AntdForm.Item>
        </AntdFlex>
      </AntdFlex>

      <AntdDivider />

      <AntdFlex vertical align="flex-start">
        <AntdFlex>
          <Title level={5}>{translator("settings.departments.commencementYear")}</Title>
        </AntdFlex>

        <AntdForm.Item
          label={translator("settings.departments.commencementYear")}
          validateStatus={touched.commencementYear && errors.commencementYear ? "error" : ""}
          help={touched.commencementYear && errors.commencementYear ? translator(errors.commencementYear) : ""}
        >
          <Select
            placeholder={translator("settings.selectHere")}
            onChange={(value) => setFieldValue("commencementYear", value)}
            value={values.commencementYear}
            style={{ width: "100%" }}
          >
            <Select.Option value="India" name="commencementYear">
              2023-24
            </Select.Option>
            <Select.Option value="USA" name="commencementYear">
              2024-25
            </Select.Option>
          </Select>
        </AntdForm.Item>

        <AntdDivider />

        <AntdFlex vertical align="flex-start" gap="large">
          <AntdFlex>
            <Title level={5}>{translator("settings.departments.closureYear")}</Title>
          </AntdFlex>
          <AntdFlex vertical gap="middle">
            <AntdCheckbox>{translator("settings.departments.departmentActiveWarning")}</AntdCheckbox>
          </AntdFlex>

          <AntdForm.Item
            label={translator("settings.departments.closureYear")}
            validateStatus={touched.closureYear && errors.closureYear ? "error" : ""}
            help={touched.closureYear && errors.closureYear ? translator(errors.closureYear) : ""}
          >
            <Select
              placeholder={translator("settings.selectHere")}
              onChange={(value) => setFieldValue("closureYear", value)}
              value={values.closureYear}
              style={{ width: "100%" }}
            >
              <Select.Option value="India" name="closureYear">
                2023-24
              </Select.Option>
              <Select.Option value="USA" name="closureYear">
                2024-25
              </Select.Option>
            </Select>
          </AntdForm.Item>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default EditAcademicDeptModal;
