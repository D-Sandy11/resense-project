import React from "react";
import { AntdCol, AntdForm, AntdInput, AntdRow, AntdFlex, Typography } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { IResultToolTypeType } from "../../course_master";
import { humanizeText } from "@/utils/textUtils";
import { FormInstance } from "antd";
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
          <AntdRow gutter={16}>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("courseMaster.result_tool_type.result_tool_type")} />
              <AntdForm.Item
                name="name"
                rules={[{ required: true, message: translator("courseMaster.result_tool_type.validation.name") }]}
              >
                <AntdInput placeholder={translator("courseMaster.result_tool_type.addPlacholder")} />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </>
      )}
    </AntdForm>
  );
};

export default ResultToolTypeModalBody;
