import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";

import { ICourseCategoryModalBody } from "../GeneralSession";
import { NAME } from "../constants";
import { VALIDATE_START_WITH_NUMBER } from "../utils";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const GeneralSessionEditModal: React.FC<ICourseCategoryModalBody> = ({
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
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={9}>
                  <CustomAsteriskMark value={translator("timetable.childTitle1")} />
                  <Item
                    name={NAME}
                    rules={[
                      { required: true, message: translator("timetable.validationMessage.edit") },
                      {
                        validator: (_, value) => {
                          if (!value) {
                            return Promise.resolve();
                          }
                          if (VALIDATE_START_WITH_NUMBER.test(value)) {
                            return Promise.reject(translator("timetable.validationMessage.startWithNumber"));
                          }
                          return Promise.resolve();
                        },
                      },
                    ]}
                  >
                    <AntdInput placeholder={translator("timetable.placeholder.editgeneralSessionplaceholder")} />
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

export default GeneralSessionEditModal;
