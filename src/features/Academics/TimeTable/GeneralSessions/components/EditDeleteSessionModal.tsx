import React from "react";

import { AntdCol, AntdForm, AntdInput, AntdRow, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";
import { ICourseCategoryModalBody } from "../GeneralSession";
import { NAME, VALIDATE_START_WITH_NUMBER } from "../constants";

const { Text } = AntdTypography;
const { Item } = AntdForm;
// edit form updation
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
              {/* <Text className="fs-5 fw-medium">{translator("timetable.modal.editModalTitle")}</Text> */}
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
                            return Promise.reject(translator("courseMaster.validations.startWithNumber"));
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
