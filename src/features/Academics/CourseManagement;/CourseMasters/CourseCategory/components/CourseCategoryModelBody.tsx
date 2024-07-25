import React from "react";
import { AntdCol, AntdForm, AntdInput, AntdRow, AntdFlex, Typography } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { ICourseCategoryType } from "../../course_master";
import { humanizeText } from "@/utils/textUtils";
import { FormInstance } from "antd";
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
          <AntdRow gutter={16}>
            <AntdCol span={6}>
              <CustomAsteriskMark value={translator("courseMaster.category.sub_faculty")} />
              <AntdForm.Item name="subfaculty_key" hidden initialValue={selectedSubFacultyValue}>
                <AntdInput type="hidden" />
              </AntdForm.Item>
              <AntdForm.Item>
                <AntdInput
                  readOnly
                  value={selectedSubFacultyLabel ? selectedSubFacultyLabel : initialValues?.subfaculty_key}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow gutter={16}>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("courseMaster.category.course_category")} />
              <AntdForm.Item
                name="name"
                rules={[{ required: true, message: translator("courseMaster.category.validation.name") }]}
              >
                <AntdInput placeholder={translator("courseMaster.category.addPlacholder")} />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </>
      )}
    </AntdForm>
  );
};

export default CourseCategoryModalBody;
