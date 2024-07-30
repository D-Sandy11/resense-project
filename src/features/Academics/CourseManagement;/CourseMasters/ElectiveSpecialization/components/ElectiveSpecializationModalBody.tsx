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
import { IElectiveSpecializationType } from "../../course_master";
import { humanizeText } from "@/utils/textUtils";
import { FormInstance } from "antd";
import { VALIDATE_ALPHA_NUMERIC, VALIDATE_START_WITH_NUMBER } from "../../../constants";
const { Text } = Typography;

interface IElectiveSpecializationModalBody {
  formName: string;
  isDeleteAction: boolean;
  form: FormInstance;
  handleFormSubmit: (values: IElectiveSpecializationType) => void;
  selectedSubFacultyValue?: string;
  selectedSubFacultyLabel?: string;
  initialValues: IElectiveSpecializationType | undefined;
}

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
              <AntdTypography.Title level={5}>{translator("courseMaster.basicInfo")}</AntdTypography.Title>
              <AntdRow gutter={50}>
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("courseMaster.elective_specialization.sub_faculty")} />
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
              <AntdTypography.Title level={5}>
                {translator("courseMaster.elective_specialization.title")}{" "}
              </AntdTypography.Title>
              <AntdRow gutter={50}>
                <AntdCol span={8}>
                  <CustomAsteriskMark
                    value={translator("courseMaster.elective_specialization.elective_specialization")}
                  />
                  <AntdForm.Item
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
                          if (!VALIDATE_ALPHA_NUMERIC.test(value)) {
                            return Promise.reject(translator("courseMaster.validations.alphaNumeric"));
                          }
                          return Promise.resolve();
                        },
                      },
                    ]}
                  >
                    <AntdInput placeholder={translator("courseMaster.elective_specialization.addPlacholder")} />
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

export default ElectiveSpecializationModalBody;
