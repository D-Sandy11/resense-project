import React from "react";
import { AntdCol, AntdForm, AntdInput, AntdRow, AntdFlex, Typography, AntdTypography } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { IResultToolTypeType } from "../../course_master";
import { humanizeText } from "@/utils/textUtils";
import { FormInstance } from "antd";
import { VALIDATE_ALPHA_NUMERIC, VALIDATE_START_WITH_NUMBER } from "../../../constants";
const { Text } = Typography;

interface IResultToolTypeModalBody {
  formName: string;
  isDeleteAction: boolean;
  form: FormInstance;
  handleFormSubmit: (values: IResultToolTypeType) => void;
  initialValues: IResultToolTypeType;
}

const ResultToolTypeModalBody: React.FC<IResultToolTypeModalBody> = ({
  formName,
  form,
  initialValues,
  isDeleteAction,
  handleFormSubmit,
}) => {
  return (
    <AntdForm form={form} layout="vertical" initialValues={initialValues} name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText(initialValues?.name || "")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true} gap={12}>
            <AntdTypography.Title level={5}>{translator("courseMaster.result_tool_type.title")} </AntdTypography.Title>
            <AntdRow gutter={50}>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("courseMaster.result_tool_type.result_tool_type")} />
                <AntdForm.Item
                  name="name"
                  rules={[
                    { required: true, message: translator("courseMaster.result_tool_type.validation.name") },
                    {
                      validator: (_, value) => {
                        if (!value) {
                          return Promise.resolve();
                        }
                        if (VALIDATE_START_WITH_NUMBER.test(value)) {
                          return Promise.reject(translator("courseMaster.validations.startWithNumber"));
                        }
                        if (!VALIDATE_ALPHA_NUMERIC.test(value)) {
                          return Promise.reject(translator("courseMaster.validations.alphaNumeric"));
                        }
                        return Promise.resolve();
                      },
                    },
                  ]}
                >
                  <AntdInput placeholder={translator("courseMaster.result_tool_type.addPlacholder")} />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default ResultToolTypeModalBody;
