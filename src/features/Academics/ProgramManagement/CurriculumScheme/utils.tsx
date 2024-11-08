import translator from "@/i18n/translator";
import {
  IBOSMinorColumns,
  IBOSMinorResponseData,
  IDepartmentData,
  IHonor,
  IHonorsColumns,
  IMinorColumns,
  IProgram,
  ISchemeMinorResponse,
  ITransformedProgram,
  IValueLabel,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import { LEFT, RIGHT } from "@/shared/CustomColumnSelector/constants";
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import { DELETE, EDIT } from "@/features/Settings/constants";
import HonorsActionPopoverContainer from "@/features/Academics/ProgramManagement/CurriculumScheme/Honors/container/HonorsActionPopoverContainer";
import { FormInstance, RuleObject } from "antd/es/form";
import BOSMinorsActionPopoverContainer from "@/features/Academics/ProgramManagement/CurriculumScheme/BOSMinor/container/BOSMinorsActionPopoverContainer";
import MinorsActionPopoverContainer from "@/features/Academics/ProgramManagement/CurriculumScheme/Minors/container/MinorsActionPopoverContainer";

// Function to generate unique IDs
export const generateUID = () => Math.random().toString(36).substr(2, 9);

export const curriculumSchemeTypeDropdownData = () => [
  {
    value: translator("programManagement.honors.tier1"),
    label: translator("programManagement.honors.tier1"),
  },

  {
    value: translator("programManagement.honors.tier2"),
    label: translator("programManagement.honors.tier2"),
  },
];

export const getMinorTypeDropdownData = () => [
  {
    value: translator("programManagement.bos-minors.Compulsory"),
    label: translator("programManagement.bos-minors.Compulsory"),
  },
  {
    value: translator("programManagement.bos-minors.Optional"),
    label: translator("programManagement.bos-minors.Optional"),
  },
];

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const honorsColumns = (curriculumSchemeProgramDropdown: IValueLabel[]): IHonorsColumns[] => {
  const baseColumns: IHonorsColumns[] = [
    {
      title: translator("programManagement.curriculum-scheme.honors"),
      dataIndex: ["attributes", "name"],
      key: "honors",
      fixed: LEFT,
    },

    {
      title: translator("programManagement.honors.code"),
      dataIndex: ["attributes", "code"],
      key: "honors",
      fixed: LEFT,
    },
    {
      title: "",
      key: "operation",
      fixed: RIGHT,
      ...onCellStyle(10),

      render: (item: IHonor) => {
        const isDeleteable = item?.attributes?.is_deleteable; // Get the is_deleteable flag
        const actionList = getHonorsActionList(isDeleteable ?? false); // Pass the flag

        return (
          <HonorsActionPopoverContainer
            item={item}
            actionList={actionList}
            curriculumSchemeProgramDropdown={curriculumSchemeProgramDropdown}
          />
        );
      },
    },
  ];

  return baseColumns;
};

const getTitle = (isUniversity: boolean, bosScheme: boolean) => {
  if (isUniversity && bosScheme) {
    return translator("programManagement.curriculum-scheme.editUnivBOSScheme");
  } else if (isUniversity && !bosScheme) {
    return translator("programManagement.curriculum-scheme.editNONBOSInstituteScheme");
  } else {
    return translator("programManagement.curriculum-scheme.edit");
  }
};

export const getCurriculumSchemesActionList = (
  isDeleteable: boolean,
  isUniversity: boolean,
  bosScheme: boolean,
): Array<IAction> => {
  const actionList: Array<IAction> = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: getTitle(isUniversity, bosScheme),
    },

    // Conditionally include the delete action
    ...(isDeleteable
      ? [
          {
            key: DELETE,
            value: "modal.delete",
            modalTitle: translator("programManagement.curriculum-scheme.delete"),
          },
        ]
      : []),
  ];

  return actionList;
};

export const getHonorsActionList = (isDeleteable: boolean): Array<IAction> => {
  const actionList: Array<IAction> = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: translator("programManagement.honors.edit"),
    },

    // Conditionally include the delete action
    ...(isDeleteable
      ? [
          {
            key: DELETE,
            value: "modal.delete",
            modalTitle: translator("programManagement.honors.delete"),
          },
        ]
      : []),
  ];

  return actionList;
};

export const transformPrograms = (programs: IProgram[]): ITransformedProgram[] => {
  return programs.map(({ value, label }) => ({
    uid: generateUID(),
    programUid: value,
    programValue: label,
  }));
};

export const validateUniqueName = (_: RuleObject, value: string, honorUid: string, form: FormInstance) => {
  const fieldValues = form.getFieldsValue(); // Get all form values
  const allNames = Object.keys(fieldValues)
    .filter((key) => key.startsWith("honor_name_")) // Filter only honor name fields
    .map((key) => ({ name: fieldValues[key], uid: key.split("_")[2] })); // Extract names and UIDs

  const duplicate = allNames.some((item) => item.name === value && item.uid !== honorUid);

  if (duplicate) {
    return Promise.reject(new Error("Names must be unique"));
  }
  return Promise.resolve();
};

export const validateUniqueHonorCode = (_: RuleObject, value: string, honorUid: string, form: FormInstance) => {
  const fieldValues = form.getFieldsValue(); // Get all form values

  // Extract honor codes from form values
  const allCodes = Object.keys(fieldValues)
    .filter((key) => key.startsWith("honor_code_")) // Filter only honor code fields
    .map((key) => ({ code: fieldValues[key], uid: key.split("_")[2] })); // Extract codes and UIDs

  const duplicate = allCodes.some((item) => item.code === value && item.uid !== honorUid);

  if (duplicate) {
    return Promise.reject(new Error("Codes must be unique"));
  }
  return Promise.resolve();
};

export const transformIValueLabelDataForFilters = (data: IValueLabel[]) => {
  return data.map((bosMinor) => ({ value: bosMinor.value, text: bosMinor.label }));
};

export const bosMinorsColumns = (bosMinors: IValueLabel[]): IBOSMinorColumns[] => {
  const baseColumns: IBOSMinorColumns[] = [
    {
      title: translator("programManagement.bos-minors.name"),
      dataIndex: ["attributes", "name"],
      key: "name",
      fixed: LEFT,
    },

    {
      title: translator("programManagement.bos-minors.code"),
      dataIndex: ["attributes", "code"],
      key: "code",
    },

    {
      title: translator("programManagement.bos-minors.bos"),
      dataIndex: ["attributes", "bos_name"],
      key: "bos_uid",
      sorter: (a: IBOSMinorResponseData, b: IBOSMinorResponseData) =>
        a.attributes.bos_name.localeCompare(b.attributes.bos_name, "en", { sensitivity: "base" }),
      filters: transformIValueLabelDataForFilters(bosMinors),
      onFilter: (value, record) => {
        return record.attributes.bos_uid === value;
      },
    },

    {
      title: translator("programManagement.bos-minors.minor-type"),
      dataIndex: ["attributes", "minor_type"],
      key: "minor_type",
      sorter: (a: IBOSMinorResponseData, b: IBOSMinorResponseData) =>
        a.attributes.minor_type.localeCompare(b.attributes.minor_type, "en", { sensitivity: "base" }),
      filters: minorTypeFilters(),
      onFilter: (value, record) => {
        return record.attributes.minor_type === value;
      },
    },

    {
      title: translator("programManagement.bos-minors.minor_qual_title"),
      dataIndex: ["attributes", "minor_qual_title"],
      key: "minor_qual_title",
    },

    {
      title: "",
      key: "operation",
      fixed: RIGHT,
      ...onCellStyle(70),

      render: (item: IBOSMinorResponseData) => {
        return <BOSMinorsActionPopoverContainer item={item} />;
      },
    },
  ];

  return baseColumns;
};

export const bosMinorsQualificationTitlesActionList = (is_deleteable: boolean): IAction[] => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "programManagement.bos-minors.editb",
  });

  if (is_deleteable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "programManagement.bos-minors.deleteb",
    });
  }

  return actions;
};

export const minorTypeFilters = () => [
  {
    text: translator("programManagement.minors.compulsory"),
    value: translator("programManagement.minors.compulsory"),
  },
  {
    text: translator("programManagement.minors.optional"),
    value: translator("programManagement.minors.optional"),
  },
];

export const getMinorsActionList = (isDeleteable: boolean): Array<IAction> => {
  const actionList: Array<IAction> = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: translator("programManagement.minors.editM"),
    },

    // Conditionally include the delete action
    ...(isDeleteable
      ? [
          {
            key: DELETE,
            value: "modal.delete",
            modalTitle: translator("programManagement.minors.deleteM"),
          },
        ]
      : []),
  ];

  return actionList;
};

export const transformOfferedByDataForFilters = (offeredBy: IDepartmentData[]) => {
  return offeredBy.map((department) => ({ value: department.value, text: department.label }));
};

export const minorsColumns = (
  isUniversity: boolean,
  isBosScheme: boolean,
  offeredBy: IDepartmentData[],
): IMinorColumns[] => {
  const baseColumns: IMinorColumns[] = [
    {
      title: translator("programManagement.minors.minor_name"),
      dataIndex: ["attributes", "minor_name"],
      key: "minor-name",
      fixed: "left",
    },
    {
      title: translator("programManagement.minors.minor_code"),
      dataIndex: ["attributes", "minor_code"],
      key: "minor-code",
    },
    // Conditionally add the BOS Minor column if the organization is a university
    ...(isUniversity && isBosScheme
      ? [
          {
            title: translator("programManagement.minors.bos_minor"),
            dataIndex: ["attributes", "bos_minor_name"],
            key: "bos-minor",
          },
        ]
      : []),
    {
      title: translator("programManagement.minors.minor_type"),
      dataIndex: ["attributes", "minor_type"],
      key: "minor-type",
      filters: minorTypeFilters(),
      sorter: (a: ISchemeMinorResponse, b: ISchemeMinorResponse) =>
        a.attributes.minor_type.localeCompare(b.attributes.minor_type, "en", { sensitivity: "base" }),
      onFilter: (value, record) => {
        return record.attributes.minor_type === value;
      },
    },
    {
      title: translator("programManagement.minors.offered_by"),
      dataIndex: ["attributes", "offered_by_name"],
      key: "offered-by",
      filters: transformOfferedByDataForFilters(offeredBy),
      sorter: (a: ISchemeMinorResponse, b: ISchemeMinorResponse) =>
        a.attributes.offered_by_name?.localeCompare(b.attributes.offered_by_name, "en", { sensitivity: "base" }),
      onFilter: (value, record) => {
        return record.attributes.offered_by_uid === value;
      },
    },
    {
      title: translator("programManagement.minors.minor_qual_title"),
      dataIndex: ["attributes", "minor_qual_title"],
      key: "minor-qual-title",
    },
    {
      title: "",
      key: "operation",
      fixed: RIGHT,
      ...onCellStyle(70),

      render: (item: ISchemeMinorResponse) => {
        const isDeleteable = item?.attributes?.is_deleteable; // Get the is-deleteable flag
        const actionList = getMinorsActionList(isDeleteable ?? false); // passing the flag
        return <MinorsActionPopoverContainer item={item} actionList={actionList} />;
      },
    },
  ];

  return baseColumns;
};
