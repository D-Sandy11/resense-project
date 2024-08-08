import React from "react";

import { IBoardOfStudiesModalBody } from "@/features/Settings/BoardOfStudies/BoardOfStudies";

import {
  AntdCol,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdFlex,
  AntdDivider,
  AntdTypography,
  Select,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";

import { CODE_PATTERN } from "@/features/Settings/BoardOfStudies/constant";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const BoardOfStudiesModalBody: React.FC<IBoardOfStudiesModalBody> = ({
  formName,
  form,
  isDeleteAction,
  facultyData,
  subFacultyData,
  handleFacultyChange,
  handleFormSubmit,
  initialValues,
}) => {
  return (
    <AntdForm form={form} layout="vertical" name={formName} initialValues={initialValues} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText(initialValues?.name || "")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical gap="small">
            <Text className="fs-5 fw-medium">{translator("settings.boardOfStudies.nameAndcode")}</Text>
            <AntdRow className="wp100" gutter={40}>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.boardOfStudies.name")} />
                <Item
                  name="name"
                  rules={[{ required: true, message: translator("settings.boardOfStudies.validations.name") }]}
                >
                  <AntdInput placeholder={translator("settings.boardOfStudies.name")} />
                </Item>
              </AntdCol>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.boardOfStudies.code")} />
                <Item
                  name="code"
                  rules={[
                    { required: true, message: translator("settings.boardOfStudies.validations.code") },
                    {
                      pattern: CODE_PATTERN,
                      message: translator("settings.boardOfStudies.validations.codePattern"),
                    },
                  ]}
                >
                  <AntdInput placeholder={translator("settings.boardOfStudies.code")} />
                </Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical gap="small" align="flex-start">
            <Text className="fs-5 fw-medium">{translator("settings.boardOfStudies.facultyOfStudy")}</Text>
            <AntdRow className="wp100" gutter={40}>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.boardOfStudies.facultyOfStudy")} />
                <Item name="faculty_of_study_uid">
                  <Select
                    placeholder={translator("settings.selectHere")}
                    onChange={handleFacultyChange}
                    options={facultyData}
                  />
                </Item>
              </AntdCol>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.boardOfStudies.subFacultyOfStudy")} />
                <Item name="subfaculty_of_study">
                  <Select mode="multiple" placeholder={translator("settings.selectHere")} options={subFacultyData} />
                </Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default BoardOfStudiesModalBody;
