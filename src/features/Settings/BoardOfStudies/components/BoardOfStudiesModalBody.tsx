import React from "react";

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

import { IBoardOfStudiesModalBody } from "../BoardOfStudies";

const { Text } = AntdTypography;

const BoardOfStudiesModalBody: React.FC<IBoardOfStudiesModalBody> = ({ formName, form, isDeleteAction }) => {
  return (
    <AntdForm form={form} layout="vertical" name={formName}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText("xyz")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical gap="small">
            <Text className="fs-5 fw-medium">{translator("settings.boardOfStudies.nameAndcode")}</Text>
            <AntdRow className="wp100" gutter={40}>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.boardOfStudies.name")} />
                <AntdForm.Item>
                  <AntdInput name="bosName" placeholder={translator("settings.boardOfStudies.name")} />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.boardOfStudies.code")} />
                <AntdForm.Item>
                  <AntdFlex>
                    <AntdInput name="bosCode" placeholder={translator("settings.boardOfStudies.code")} />
                  </AntdFlex>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical gap="small" align="flex-start">
            <Text className="fs-5 fw-medium">{translator("settings.boardOfStudies.facultyOfStudy")}</Text>

            <AntdRow className="wp100" gutter={40}>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.boardOfStudies.facultyOfStudy")} />
                <AntdForm.Item>
                  <Select placeholder={translator("settings.selectHere")} />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.boardOfStudies.subFacultyOfStudy")} />
                <AntdForm.Item>
                  <Select mode="multiple" placeholder={translator("settings.selectHere")} disabled />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default BoardOfStudiesModalBody;
