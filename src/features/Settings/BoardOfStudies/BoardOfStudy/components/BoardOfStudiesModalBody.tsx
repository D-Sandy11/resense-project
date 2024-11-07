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

import { bosCodeRegex } from "@/utils/constants/validateConstant";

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
          <AntdFlex vertical={true}>
            <AntdFlex vertical={true} gap={22}>
              <AntdFlex vertical gap="small">
                <Text className="fs-5 fw-medium">{translator("settings.boardOfStudies.basicInfo")}</Text>
                <AntdRow gutter={40} className="wp100 px-0.5">
                  <AntdCol span={12}>
                    <CustomAsteriskMark value={translator("settings.boardOfStudies.name")} />
                    <Item
                      name="name"
                      rules={[{ required: true, message: translator("settings.boardOfStudies.validations.name") }]}
                    >
                      <AntdInput placeholder={translator("settings.boardOfStudies.namePlaceHolder")} />
                    </Item>
                  </AntdCol>
                  <AntdCol span={12}>
                    <CustomAsteriskMark value={translator("settings.boardOfStudies.code")} />
                    <Item
                      name="code"
                      rules={[
                        { required: true, message: translator("settings.boardOfStudies.validations.code") },
                        {
                          pattern: bosCodeRegex,
                          message: translator("settings.boardOfStudies.validations.codePattern"),
                        },
                      ]}
                    >
                      <AntdInput placeholder={translator("settings.boardOfStudies.codePlaceHolder")} />
                    </Item>
                  </AntdCol>
                </AntdRow>
              </AntdFlex>
            </AntdFlex>

            <AntdDivider />
            <AntdFlex vertical={true} gap={22}>
              <AntdFlex vertical gap="small" align="flex-start">
                <Text className="fs-5 fw-medium">{translator("settings.boardOfStudies.facultyDetail")}</Text>
                <AntdRow className="wp100 px-0.5" gutter={40}>
                  <AntdCol span={12}>
                    <CustomAsteriskMark value={translator("settings.boardOfStudies.facultyOfStudy")} />
                    <Item
                      name="faculty_of_study_uid"
                      rules={[
                        { required: true, message: translator("settings.boardOfStudies.validations.facultyOfstudy") },
                      ]}
                    >
                      <Select
                        placeholder={translator("settings.selectHere")}
                        onChange={handleFacultyChange}
                        options={facultyData}
                      />
                    </Item>
                  </AntdCol>
                  <AntdCol span={12}>
                    <CustomAsteriskMark value={translator("settings.boardOfStudies.subFacultyOfStudy")} />
                    <Item
                      name="subfaculty_of_study"
                      rules={[
                        {
                          required: true,
                          message: translator("settings.boardOfStudies.validations.subFacultyOfstudy"),
                        },
                      ]}
                    >
                      <Select
                        // mode="multiple"
                        placeholder={translator("settings.boardOfStudies.subFacultyPlaceHolder")}
                        options={subFacultyData}
                      />
                    </Item>
                  </AntdCol>
                </AntdRow>
              </AntdFlex>
            </AntdFlex>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default BoardOfStudiesModalBody;
