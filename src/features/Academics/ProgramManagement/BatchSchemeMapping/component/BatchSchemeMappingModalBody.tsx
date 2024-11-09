import React from "react";

import { AntdForm, AntdSelect, AntdTypography, AntdFlex, AntdRow, AntdCol, AntdDivider } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { IBatchSchemeMappingModalBody } from "@/features/Academics/ProgramManagement/BatchSchemeMapping/BatchSchemeMapping";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { DevTool } from "antd-form-devtools";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const BatchSchemeMappingModalBody: React.FC<IBatchSchemeMappingModalBody> = ({
  form,
  initialValues,
  selectedEduLevel,
  formName,
  handleFormSubmit,
  curriculumSchemesDropdownList,
}) => {
  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit} initialValues={initialValues}>
      <AntdFlex vertical={true}>
        <Text className="fs-5 fw-medium">{translator("evaluationTools.basicInfo")}</Text>

        <AntdFlex vertical={true} gap={5} className="mt-1 mb-0">
          <AntdRow gutter={152} className="px-0.5">
            {/* Program Name - Code */}
            <AntdCol span={12} className="mb-0">
              <Item name="program_uid" initialValue={initialValues?.program_uid}>
                <>
                  <Text className="fs-3 form-label-text d-block mb-0.5">{translator("questionBank.program")}</Text>
                  <Text> {initialValues?.program_name}</Text>
                </>
              </Item>
            </AntdCol>

            {/* Edu Level */}
            <AntdCol span={12} className="mb-0">
              <Item name="edu_level" initialValue={initialValues?.edu_level}>
                <>
                  <Text className="fs-3 form-label-text d-block mb-0.5">{translator("evaluationTools.eduLevel")}</Text>
                  <Text> {selectedEduLevel}</Text>
                </>
              </Item>
            </AntdCol>
          </AntdRow>

          <AntdRow gutter={152} className="px-0.5 mb-0">
            {/* Batch name */}
            <AntdCol span={12} className="mb-0">
              <Item name="batch" initialValue={initialValues && initialValues?.batch}>
                <>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {translator("programManagement.batch-scheme-mapping.batch")}
                  </Text>
                  <Text> {initialValues?.batch}</Text>
                </>
              </Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      </AntdFlex>

      <AntdDivider className="mb-0" />

      <AntdFlex vertical>
        <Text className="fs-4 fw-medium mt-1">{translator("programManagement.curriculum-scheme.scheme-details")}</Text>
        <AntdRow gutter={152} className="px-0.5">
          <AntdCol span={12} className="mb-0">
            <CustomAsteriskMark value={translator("programManagement.batch-scheme-mapping.schemeInfo")} />
            <Item name="scheme_uid" rules={[{ required: true }]}>
              <AntdSelect
                placeholder={translator("programManagement.batch-scheme-mapping.selectCurriculumScheme")}
                options={curriculumSchemesDropdownList}
                onChange={(value) => {
                  form.setFieldsValue({ scheme_uid: value });
                }}
              />
            </Item>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
      <DevTool />
    </AntdForm>
  );
};

export default BatchSchemeMappingModalBody;
