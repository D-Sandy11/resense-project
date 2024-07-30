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
import { ICourseCategoryType } from "../../course_master";
import { humanizeText } from "@/utils/textUtils";
import { FormInstance } from "antd";
import { VALIDATE_ALPHA_NUMERIC, VALIDATE_START_WITH_NUMBER } from "../../../constants";
const { Text } = Typography;

interface ICourseCategoryModalBody {
  formName: string;
  isDeleteAction: boolean;
  form: FormInstance;
  handleFormSubmit: (values: ICourseCategoryType) => void;
  selectedSubFacultyValue?: string;
  selectedSubFacultyLabel?: string;
  initialValues: ICourseCategoryType | undefined;
}

const CourseCategoryModalBody: React.FC<ICourseCategoryModalBody> = ({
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
              <AntdTypography.Title level={5}>{translator("courseMaster.basicInfo")}</AntdTypography.Title>
              <AntdRow gutter={50}>
                <AntdCol span={8}>
                  <AntdFlex vertical gap="small">
                    <Text className="fs-3 form-label-text">{translator("courseMaster.category.sub_faculty")}</Text>
                  </AntdFlex>
                  <AntdForm.Item name="subfaculty_key" hidden initialValue={selectedSubFacultyValue}>
                    <AntdInput type="hidden" />
                  </AntdForm.Item>
                  <AntdForm.Item>
                    <AntdInput
                      readOnly
                      value={selectedSubFacultyLabel ? selectedSubFacultyLabel : initialValues?.subfaculty_key}
                      disabled
                    />
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
            <AntdDivider />
            <AntdFlex vertical={true} gap={12}>
              <AntdTypography.Title level={5}>{translator("courseMaster.category.title")} </AntdTypography.Title>
              <AntdRow gutter={50}>
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("courseMaster.category.course_category")} />
                  <AntdForm.Item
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
                          if (!VALIDATE_ALPHA_NUMERIC.test(value)) {
                            return Promise.reject(translator("courseMaster.validations.alphaNumeric"));
                          }
                          return Promise.resolve();
                        },
                      },
                    ]}
                  >
                    <AntdInput placeholder={translator("courseMaster.category.addPlacholder")} />
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default CourseCategoryModalBody;
