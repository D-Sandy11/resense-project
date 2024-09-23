import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";

import { IDifficultyLevelModalBody } from "@/features/Academics/QuestionBank/QuestionBank";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const DifficultyLevelModalBody: React.FC<IDifficultyLevelModalBody> = ({
  formName,
  isDeleteAction,
  form,
  handleOnSubmit,
  initialValues,
}) => {
  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleOnSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText(initialValues?.name || "")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdRow>
            <AntdCol span={16}>
              <AntdFlex vertical gap="small">
                <AntdFlex gap={12}>
                  <Text className="fs-5 fw-medium">{translator("questionBank.difficultyLevel")}</Text>
                </AntdFlex>
                <CustomAsteriskMark value={translator("questionBank.difficultyLevel")} />
                <Item
                  name="name"
                  rules={[{ required: true, message: translator("questionBank.difficultyLevels.validation.name") }]}
                >
                  <AntdInput placeholder={translator("questionBank.difficultyLevels.addPlaceholder")} />
                </Item>
              </AntdFlex>
            </AntdCol>
          </AntdRow>
        </>
      )}
    </AntdForm>
  );
};

export default DifficultyLevelModalBody;
