import React from "react";

import {
  AntdCol,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdFlex,
  Typography,
  AntdDivider,
  AntdTypography,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";

import { VALIDATE_START_WITH_NUMBER } from "@/features/Academics/CourseManagement/constants";
import { IElectiveSpecializationModalBody } from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";

const { Text } = Typography;
const { Item } = AntdForm;

const ElectiveSpecializationModalBody: React.FC<IElectiveSpecializationModalBody> = ({
  formName,
  form,
  selectedSubFacultyValue,
  selectedSubFacultyLabel,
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
            <AntdFlex vertical={true} gap={12}>
              <AntdTypography.Text className="fs-5 fw-medium">
                {translator("courseMaster.basicInfo")}
              </AntdTypography.Text>
              <AntdRow gutter={152}>
                <AntdCol span={8}>
                  <AntdFlex vertical>
                    <Text className="fs-3 form-label-text d-block mb-0.5">
                      {translator("courseMaster.category.sub_faculty")}
                    </Text>

                    <Item name="subfaculty_key" hidden initialValue={selectedSubFacultyValue}>
                      <AntdInput type="hidden" />
                    </Item>
                    <Item>
                      <AntdInput
                        readOnly
                        value={selectedSubFacultyLabel ? selectedSubFacultyLabel : initialValues?.subfaculty_key}
                        disabled
                      />
                    </Item>
                  </AntdFlex>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
            <AntdDivider />
            <AntdFlex vertical={true} gap={12}>
              <AntdTypography.Text className="fs-5 fw-medium">
                {translator("courseMaster.elective_specialization.title")}{" "}
              </AntdTypography.Text>
              <AntdRow gutter={50}>
                <AntdCol span={8}>
                  <CustomAsteriskMark
                    value={translator("courseMaster.elective_specialization.elective_specialization")}
                  />
                  <Item
                    name="name"
                    rules={[
                      { required: true, message: translator("courseMaster.elective_specialization.validation.name") },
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
                    <AntdInput placeholder={translator("courseMaster.elective_specialization.addPlacholder")} />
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

export default ElectiveSpecializationModalBody;
