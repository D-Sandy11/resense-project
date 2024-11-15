/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import {
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdRow,
  AntdSelect,
  AntdTypography,
  Typography,
} from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";

import { ISelectOption } from "../../../settings";
import { ACADEMIC_PATTERN_CONSTANTS } from "../../../AcademicMasters/ProgramStructures/constants";
import { FORM_KEYS } from "../../constants";
import { getLabelFromValue } from "@/utils/mapKeyWithLabels";
import { yesOrNoSelectOptions } from "../../../utils";
import { examPatterColumn } from "../../utils";
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Text } = Typography;

const { SEMESTER, TRIMESTER } = ACADEMIC_PATTERN_CONSTANTS;
const { PROGRAM_STRUCTURE, TERM_DISPLAY_PREFERENCE } = FORM_KEYS;

interface IProgramStructureModal {
  isEditMode: boolean;
  programStructureData: any;
  programStructureOptions: ISelectOption[];
  handleOnProgramStructure: (value: string) => void;
  selectedProgramStructure: string | null;
  systemConstantsData: any;
  classDetails: any;
  isViewMode: boolean;
  isMappedWithBosProgram: boolean;
}

const ProgramStructureModal: React.FC<IProgramStructureModal> = ({
  isEditMode,
  programStructureData,
  programStructureOptions,
  handleOnProgramStructure,
  selectedProgramStructure,
  systemConstantsData,
  classDetails,
  isViewMode,
  isMappedWithBosProgram,
}) => {
  const isTermDisplayPreference =
    programStructureData?.academic_pattern === SEMESTER || programStructureData?.academic_pattern === TRIMESTER;

  return (
    <>
      <AntdFlex vertical gap={20}>
        <AntdTypography.Title level={5} className=" fw-medium left-align-title">
          {translator("settings.program.programStructure.title")}
        </AntdTypography.Title>

        <AntdFlex vertical className="px-0.5">
          <AntdRow gutter={152}>
            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("settings.program.programStructure.label.programStructureName")} />
              <AntdForm.Item
                name={PROGRAM_STRUCTURE}
                rules={[
                  {
                    required: !isViewMode, //true
                    message: translator("settings.program.programStructure.message.programStructure"),
                  },
                ]}
              >
                <AntdSelect
                  disabled={isEditMode || (isViewMode && isMappedWithBosProgram)}
                  options={programStructureOptions}
                  onChange={handleOnProgramStructure}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              {isTermDisplayPreference && (
                <CustomAsteriskMark
                  value={translator("settings.program.programStructure.label.termDisplaypreference")}
                />
              )}
              <AntdForm.Item
                hidden={!isTermDisplayPreference}
                name={TERM_DISPLAY_PREFERENCE}
                rules={[
                  {
                    required: isTermDisplayPreference && !isViewMode,
                    message: translator("settings.program.programStructure.message.termDisplaypreference"),
                  },
                ]}
              >
                <AntdSelect
                  disabled={isViewMode || isMappedWithBosProgram}
                  options={systemConstantsData?.term_display_pref}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      </AntdFlex>

      <AntdDivider className="mt-0" />

      {selectedProgramStructure !== null && (
        <AntdFlex vertical>
          {/* Primary information */}
          <AntdFlex vertical gap={20}>
            <Text className="fs-5 fw-medium">
              {translator("settings.academicMasters.programStructure.primaryInformation")}
            </Text>
            <AntdFlex vertical className="px-0.5">
              <AntdRow gutter={152} className="pb-1">
                <AntdCol span={8}>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {translator("settings.academicMasters.programStructure.programStructureName")}
                  </Text>

                  <Text className="fs-4 form-text">{programStructureData?.name}</Text>
                </AntdCol>
                <AntdCol span={8}>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {translator("settings.academicMasters.programStructure.programDuration")}
                  </Text>

                  <Text className="fs-4 form-text">{programStructureData?.duration}</Text>
                </AntdCol>
                <AntdCol span={8}>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {translator("settings.academicMasters.programStructure.noOfClasses")}
                  </Text>

                  <Text className="fs-4 form-text">{programStructureData?.no_of_classes}</Text>
                </AntdCol>
              </AntdRow>
              <AntdRow gutter={152}>
                <AntdCol span={8}>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {translator("settings.academicMasters.programStructure.academicPattern")}
                  </Text>

                  <Text className="fs-4 form-text">
                    {getLabelFromValue(programStructureData?.academic_pattern, systemConstantsData?.academic_patterns)}
                  </Text>
                </AntdCol>
                <AntdCol span={8}>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {translator("settings.academicMasters.programStructure.academicAndExamPattern")}
                  </Text>

                  <Text className="fs-4 form-text">
                    {getLabelFromValue(
                      programStructureData?.academic_exam_pattern,
                      systemConstantsData?.academic_exam_patterns,
                    )}
                  </Text>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
          </AntdFlex>
          <AntdDivider />

          {/* Class Details */}
          <AntdFlex vertical={true} gap={20}>
            <AntdTypography.Text className="fs-5 fw-medium">
              {translator("settings.academicMasters.programStructure.academicAndExamPatternDetails")}
            </AntdTypography.Text>
            <AntdFlex vertical className="px-0.5">
              <AntdRow>
                <CustomTable
                  dataSource={classDetails}
                  columns={examPatterColumn()}
                  isPagination={false}
                  scroll={{ x: true }}
                  className="table-with-footer class-details-table"
                />
              </AntdRow>
            </AntdFlex>
          </AntdFlex>
          <AntdDivider />

          {/* Internship Details */}
          <AntdFlex vertical gap={20}>
            <AntdTypography.Text className="fs-5 fw-medium">
              {translator("settings.academicMasters.programStructure.internshipDetails")}
            </AntdTypography.Text>

            <AntdFlex vertical className="px-0.5">
              <AntdRow gutter={152}>
                <AntdCol span={8}>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {translator("settings.academicMasters.programStructure.additionalMandatoryInternship")}{" "}
                  </Text>

                  <Text className="fs-4 form-text">
                    {getLabelFromValue(programStructureData?.additional_internship_required, yesOrNoSelectOptions)}
                  </Text>
                </AntdCol>
                {programStructureData?.additional_internship_required === "yes" && (
                  <>
                    <AntdCol span={8}>
                      <Text className="fs-3 form-label-text d-block mb-0.5">
                        {translator("settings.academicMasters.programStructure.internshipDuration")}{" "}
                      </Text>

                      <Text className="fs-4 form-text">
                        {programStructureData?.additional_internship_duration} Years
                      </Text>
                    </AntdCol>
                    {programStructureData?.internship_no_of_credits && (
                      <AntdCol span={8}>
                        <Text className="fs-3 form-label-text d-block mb-0.5">
                          {translator("settings.academicMasters.programStructure.noOfCredits")}{" "}
                        </Text>

                        <Text className="fs-4 form-text">{programStructureData?.internship_no_of_credits}</Text>
                      </AntdCol>
                    )}
                  </>
                )}
              </AntdRow>
            </AntdFlex>
          </AntdFlex>
          <AntdDivider />

          {/* Promotion Algorithm and Term Types */}
          <AntdFlex vertical gap={20}>
            <AntdTypography.Text className="fs-5 fw-medium">
              {translator("settings.academicMasters.programStructure.promotionAlgorithmAndTermTypes")}
            </AntdTypography.Text>

            <AntdFlex vertical className="px-0.5">
              <AntdRow gutter={152}>
                <AntdCol span={8}>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {translator("settings.academicMasters.programStructure.promotionAlgorithmn")}{" "}
                  </Text>

                  <Text className="fs-4 form-text">
                    {getLabelFromValue(programStructureData?.apply_promotion_algo, yesOrNoSelectOptions)}
                  </Text>
                </AntdCol>

                <AntdCol span={8}>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {translator("settings.academicMasters.programStructure.termType")}{" "}
                  </Text>

                  <Text className="fs-4 form-text">
                    {programStructureData?.term_type.map((item: { term_item: string }) => item.term_item).join(", ")}
                  </Text>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
          </AntdFlex>
        </AntdFlex>
      )}
    </>
  );
};

export default ProgramStructureModal;
