import React, { useEffect } from "react";

import {
  AntdCol,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdFlex,
  AntdTypography,
  AntdCard,
  AntdButton,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";

import { VALIDATE_START_WITH_NUMBER } from "@/features/Academics/CourseManagement/constants";
import { IResultToolTypeModalBody } from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { DELETE_BUTTON } from "@/assets/all-svg";
import { PlusOutlined } from "@/core/AntdIconsWrappers";

const { Text } = AntdTypography;
const { Item, List } = AntdForm;

const ResultToolTypeModalBody: React.FC<IResultToolTypeModalBody> = ({
  formName,
  form,
  initialValues,
  isDeleteAction,
  handleFormSubmit,
  isEditAction,
}) => {
  useEffect(() => {
    if (isEditAction || isDeleteAction) {
      // Transform and set initial values using form.setFieldsValue
      const transformedInitialValues = {
        final_result_tool_types: [{ name: initialValues?.name || "" }],
      };
      form.setFieldsValue(transformedInitialValues);
    } else {
      // Set default initial values when not editing or deleting
      form.setFieldsValue({ final_result_tool_types: [""] });
    }
  }, [form, initialValues, isEditAction, isDeleteAction]);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText(initialValues?.name || "")}?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdCard className="rs-ord-add-card-custom">
            <AntdFlex className="pt-1 px-1">
              <CustomAsteriskMark value={translator("courseMaster.result_tool_type.result_tool_type")} />
            </AntdFlex>

            <List name="final_result_tool_types">
              {(fields, { add, remove }) => (
                <>
                  {fields.map((field, index) => (
                    <AntdRow gutter={24} key={field.key} className="px-1 pt-1">
                      <AntdCol span={20}>
                        <Item
                          key={field.key}
                          name={[field.name, "name"]}
                          validateTrigger={["onChange", "onBlur"]}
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

                                return Promise.resolve();
                              },
                            },
                          ]}
                        >
                          <AntdInput placeholder={translator("courseMaster.result_tool_type.addPlacholder")} />
                        </Item>
                      </AntdCol>

                      {!isEditAction && fields.length > 1 && index >= 1 && (
                        <AntdCol span={4}>
                          <AntdButton
                            type="text"
                            className="p-0.5"
                            onClick={() => {
                              remove(field.name);
                            }}
                          >
                            <DELETE_BUTTON />
                          </AntdButton>
                        </AntdCol>
                      )}
                    </AntdRow>
                  ))}

                  {!isEditAction && (
                    <AntdFlex className="rs-ord-add-card-footer px-1 py-0.75">
                      <AntdButton
                        type="primary"
                        className="footer-action-btn mr-0.5 blue-hover-btn"
                        icon={<PlusOutlined />}
                        onClick={() => add()}
                      />
                      <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                        {translator("courseMaster.result_tool_type.addToolType")}
                      </AntdTypography.Text>
                    </AntdFlex>
                  )}
                </>
              )}
            </List>
          </AntdCard>
        </>
      )}
    </AntdForm>
  );
};

export default ResultToolTypeModalBody;
