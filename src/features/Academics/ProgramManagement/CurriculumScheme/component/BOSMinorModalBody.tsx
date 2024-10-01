import React from "react";
import { AntdCol, AntdDivider, AntdFlex, AntdForm, AntdRow, AntdSelect, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { getMinorTypeDropdownData } from "../utils";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const BOSMinorModalBody: React.FC = ({
  form,
  formName,
  handleFormSubmit,
  isDeleteAction,
  bosMinorName,
  curriculumSchemeData,
}) => {
  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {bosMinorName}
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            <Text className="fs-5 fw-medium">{translator("evaluationTools.basicInfo")}</Text>
            <AntdFlex vertical={true} gap={5}>
              <AntdRow gutter={152} className="px-0.5">
                {/* Curriculum Scheme Name */}
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-name")} />
                  <Item
                    style={{ marginBottom: "0px" }}
                    name="scheme_uid"
                    initialValue={curriculumSchemeData?.uid}
                    rules={[{ required: true }]}
                  >
                    name
                  </Item>
                </AntdCol>

                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("programManagement.bos-minors.bos")} />
                  {/* BOS Dropdown */}
                  <Item name="bos_uid" rules={[{ required: true }]} style={{ marginBottom: "0px" }}>
                    <AntdSelect />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
            <AntdDivider />
            <Text className="fs-5 fw-medium">{translator("programManagement.bos-minors.programDetails")}</Text>
            <AntdFlex vertical={true} gap={5}>
              <AntdRow gutter={152} className="px-0.5">
                {/* Minor Type Dropdown */}
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("programManagement.bos-minors.minor-type")} />
                  <Item name="minor_type" style={{ marginBottom: "0px" }} rules={[{ required: true }]}>
                    <AntdSelect options={getMinorTypeDropdownData()} />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>

            {/* Add Minors Section */}
            <Text className="mt-0.5 fs-5 fw-medium">{translator("programManagement.bos-minors.addMinors")}</Text>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default BOSMinorModalBody;
