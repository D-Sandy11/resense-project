import translator from "@/i18n/translator";

import BatchSchemeMappingActionPopoverContainer from "@/features/Academics/ProgramManagement/BatchSchemeMapping/container/BatchSchemeMappingActionPopoverContainer";

import {
  IBatchSchemeMappingColumns,
  IBatchSchemeMappingResponseData,
} from "@/features/Academics/ProgramManagement/BatchSchemeMapping/BatchSchemeMapping";

import { LEFT, RIGHT } from "@/shared/CustomColumnSelector/constants";
import { EDIT, UPDATE_BATCH_SCHEME } from "@/features/Academics/ProgramManagement/BatchSchemeMapping/constants";

export const batchSchemeMappingList = (isCurriculumSchemePresent: boolean) => [
  {
    key: isCurriculumSchemePresent ? EDIT : UPDATE_BATCH_SCHEME,
    value: isCurriculumSchemePresent ? "modal.edit" : "programManagement.batch-scheme-mapping.mapModalTitle",
    modalTitle: isCurriculumSchemePresent
      ? translator("programManagement.batch-scheme-mapping.editModalTitle")
      : translator("programManagement.batch-scheme-mapping.mapModalTitle"),
  },
];

export const batchSchemeMappingColumns = (): IBatchSchemeMappingColumns[] => {
  const baseColumns: IBatchSchemeMappingColumns[] = [
    {
      title: translator("programManagement.batch-scheme-mapping.batch"),
      dataIndex: ["attributes", "batch"],
      key: "batch",
      fixed: LEFT,
      width: 150,
    },
    {
      title: translator("programManagement.batch-scheme-mapping.curriculumScheme"),
      key: "curriculumScheme",
      dataIndex: ["attributes", "scheme_name"],
      width: 150,
    },

    {
      title: "",
      key: "operation",
      fixed: RIGHT,
      width: 10,

      render: (item: IBatchSchemeMappingResponseData) => {
        const isCurriculumSchemePresent = !!item.attributes.scheme_uid;
        const actionList = batchSchemeMappingList(isCurriculumSchemePresent);

        return <BatchSchemeMappingActionPopoverContainer item={item} actionList={actionList} />;
      },
    },
  ];

  return baseColumns;
};
