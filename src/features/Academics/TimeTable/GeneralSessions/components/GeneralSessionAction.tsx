import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";
import { ICourseCategoryModalBody } from "../GeneralSession";
import { VALIDATE_START_WITH_NUMBER } from "../constants";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const GeneralSessionModalBody: React.FC<ICourseCategoryModalBody> = ({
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
          <AntdFlex vertical={true}>
            <AntdFlex vertical={true} gap={22}>
              <Text className="fs-5 fw-medium">{translator("courseMaster.category.course_category")}</Text>
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={9}>
                  <CustomAsteriskMark value={translator("courseMaster.category.course_category")} />
                  <Item
                    name="name"
                    rules={[
                      { required: true, message: translator("courseMaster.category.validation.name") },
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
                    <AntdInput placeholder={translator("courseMaster.category.addPlacholder")} />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default GeneralSessionModalBody;
