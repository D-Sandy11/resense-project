import * as Yup from "yup";

import { AntdTag } from "@/core/AntdWrappers";

import ActionPopoverContainer from "@/features/Settings/Departments/containers/ActionPopoverContainer";

import { IDepartment, IDropdownDataResponse, IEduLevel, IFaculty } from "@/features/Settings/Departments/department2";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

import { EDIT, DELETE, CLOSE_PROGRAM, ACADEMIC, CLOSED_DEPARMENTS } from "@/features/Settings/constants";

import translator from "@/i18n/translator";
import { departmentCodeRegex } from "@/utils/constants/validateConstant";
import { FREEZE, RIGHT } from "@/shared/CustomColumnSelector/constants";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const departmentColumns = (organisationType: string, isClosedDepartment: boolean = false) => {
  const columns = [
    {
      title: translator("settings.departments.departmentName"),
      dataIndex: ["attributes", "name"],
      key: "departmentName",
    },
    {
      title: translator("settings.departments.departmentCode"),
      dataIndex: ["attributes", "code"],
      key: "departmentCode",
    },

    {
      title: translator("settings.departments.eduLevel"),
      dataIndex: ["attributes", "edu_levels"],
      key: "eduLevel",
      render: (item: string[]) => item.map((item: string, index: number) => <AntdTag key={index}>{item}</AntdTag>),
    },
    {
      title: translator("settings.departments.facultyOfStudy"),
      dataIndex: ["attributes", "faculty_of_study"],
      key: "facultyOfStudy",
      render: (item: string) => (item == null ? "-" : item),
    },
    {
      title: translator("settings.departments.subFacultyOfStudy"),
      dataIndex: ["attributes", "subfaculty_of_study"],
      key: "subfacultyOfStudy",
      render: (item: string[]) => item.map((item: string, index: number) => <AntdTag key={index}>{item}</AntdTag>),
    },
    {
      title: translator("settings.departments.commencementYear"),
      dataIndex: ["attributes", "commencement_year"],
      key: "commencementYear",
      render: (item: string) => (item == null ? "-" : item),
    },
    {
      title: translator("timetable.coulmnTitle.action"),
      key: "action",
      fixed: RIGHT,
      visibility: FREEZE,
      checked: true,
      ...onCellStyle(1),
      render: (item: IDepartment) => <ActionPopoverContainer item={item} />,
    },
  ];

  if (isClosedDepartment) {
    columns.splice(6, 0, {
      title: translator("settings.departments.closureYear"),
      dataIndex: ["attributes", "closure_year"],
      key: "closureYear",
    });
  }

  if (organisationType == orgType.UNIVERSITY) {
    columns.splice(2, 0, {
      title: translator("settings.departments.educationUnit"),
      dataIndex: ["attributes", "edu_unit_name"],
      key: "eduLevel",
      render: (item: string) => (item == null ? "-" : item),
    });
  }

  if (organisationType !== orgType.UNIVERSITY && organisationType !== orgType.COLLEGE) {
    return columns.filter((column) => column.key !== "eduLevel");
  }

  return columns;
};

export const nonAcaDepartmentColumns = (organisationType: string) => {
  const columns = [
    {
      title: translator("settings.departments.departmentName"),
      dataIndex: ["attributes", "name"],
      key: "departmentName",
    },
    {
      title: translator("settings.departments.departmentCode"),
      dataIndex: ["attributes", "code"],
      key: "departmentCode",
    },
    {
      title: translator("timetable.coulmnTitle.action"),
      key: "action",
      visibility: FREEZE,
      checked: true,
      // fixed: RIGHT,
      render: (item: IDepartment) => <ActionPopoverContainer item={item} />,
    },
  ];

  if (organisationType == orgType.UNIVERSITY) {
    columns.splice(2, 0, {
      title: translator("settings.departments.educationUnit"),
      dataIndex: ["attributes", "edu_unit_name"],
      key: "eduLevel",
    });
  }

  if (organisationType !== orgType.UNIVERSITY && organisationType !== orgType.COLLEGE) {
    return columns.filter((column) => column.key !== "eduLevel");
  }

  return columns;
};

export const createAcademicInitialValues = {
  departmentName: "",
  departmentCode: "",
  eduLevel: "",
  facultyOfStudy: "",
  subFacultyOfStudy: [],
  commencementYear: "",
  eduUnit: "",
  deptCodePreFix: "",
  selectedClubbedVal: "",
  run_programs_under_department: "",
  is_this_first_year_ug_department: false,
  showPrefix: false,
};

export const createNonAcademicInitialValues = {
  departmentName: "",
  departmentCode: "",
  eduUnit: "",
  deptCodePreFix: "",
  selectedClubbedVal: "",
};

export const createAcademicValidationSchema = (organisationType: string, is_seeded: boolean | undefined = false) =>
  is_seeded
    ? Yup.object().shape({
        departmentName: Yup.string().required("settings.departments.departmentRequired"),
        deptCodePreFix: Yup.string(),
        showPrefix: Yup.boolean(),
        departmentCode: Yup.string()
          .required("settings.departments.departmentCodeRequired")
          .test("combined-length", "settings.departments.departmentUniversityCodeCharacter", function (value) {
            const showPrefix = this.parent.showPrefix;
            const prefixCode = this.parent.deptCodePreFix || "";
            const departmentCode = value || "";
            if (showPrefix) {
              return (
                prefixCode.length + departmentCode.length <= 10 && departmentCodeRegex.test(prefixCode + departmentCode)
              );
            } else {
              return departmentCode.length <= 10 && departmentCodeRegex.test(departmentCode);
            }
          }),
      })
    : Yup.object().shape({
        eduUnit:
          organisationType == orgType.UNIVERSITY
            ? Yup.string().required("settings.departments.eduUnitRequired")
            : Yup.string(),
        departmentName: Yup.string().required("settings.departments.departmentRequired"),
        deptCodePreFix: Yup.string(),
        showPrefix: Yup.boolean(),
        departmentCode: Yup.string()
          .required("settings.departments.departmentCodeRequired")
          .test("combined-length", "settings.departments.departmentUniversityCodeCharacter", function (value) {
            const showPrefix = this.parent.showPrefix;
            const prefixCode = this.parent.deptCodePreFix || "";
            const departmentCode = value || "";
            if (showPrefix) {
              return (
                prefixCode.length + departmentCode.length <= 10 && departmentCodeRegex.test(prefixCode + departmentCode)
              );
            } else {
              return prefixCode.length <= 10 && departmentCodeRegex.test(departmentCode);
            }
          }),
        eduLevel: Yup.string().required("settings.departments.eduLevelRequired"),
        is_this_first_year_ug_department: Yup.string().required(),
        facultyOfStudy: Yup.string().when("is_this_first_year_ug_department", {
          is: "false",
          then: (schema) => schema.required("settings.departments.facultyRequired"),
          otherwise: (schema) => schema,
        }),
        subFacultyOfStudy: Yup.array().when(
          ["facultyOfStudy", "is_this_first_year_ug_department"],
          ([facultyOfStudy, is_this_first_year_ug_department], schema) => {
            if (facultyOfStudy && is_this_first_year_ug_department === "false") {
              return schema.min(1, "settings.departments.subFacultyRequired");
            }
            return schema.default([]); // Always provide a default array to avoid type errors
          },
        ),
        commencementYear: Yup.string().required("settings.departments.commencementYearRequired"),
      });

export const createNonAcademicValidationSchema = (organisationType: string, is_seeded: boolean | undefined = false) =>
  is_seeded == true
    ? Yup.object().shape({
        departmentName: Yup.string().required("settings.departments.departmentRequired"),
      })
    : Yup.object().shape({
        eduUnit:
          organisationType == orgType.UNIVERSITY
            ? Yup.string().required("settings.departments.eduUnitRequired")
            : Yup.string(),
        departmentName: Yup.string().required("settings.departments.departmentRequired"),
        departmentCode: Yup.string()
          .required("settings.departments.departmentCodeRequired")
          .matches(departmentCodeRegex, "settings.departments.departmentUniversityCodeCharacter"),
      });

export const editValidationSchema = (
  selectedAction: string | undefined,
  activeView: string,
  is_seeded: boolean,
  organisationType: string,
) => {
  selectedAction == EDIT
    ? activeView == ACADEMIC
      ? createAcademicValidationSchema(organisationType, is_seeded)
      : createNonAcademicValidationSchema(organisationType, is_seeded)
    : selectedAction == CLOSE_PROGRAM
      ? Yup.object().shape({
          closureYear: Yup.string().required("Faculty of Study is required"),
        })
      : Yup.object().shape({});
};

const filterActionList = (data: Array<IAction>, keys: Array<string>) =>
  data.filter((item: IAction) => keys.includes(item.key));

export const handleActionList = (
  setActionList: (value: Array<IAction>) => void,
  has_employee: boolean,
  has_program: boolean,
  type: string,
  departmentStatus: string,
  is_seeded: boolean,
) => {
  if (has_program == false && has_employee == false) {
    if (type == ACADEMIC && departmentStatus !== CLOSED_DEPARMENTS) {
      return setActionList(filterActionList(programActionList, is_seeded ? [EDIT] : [EDIT, DELETE, CLOSE_PROGRAM]));
    } else {
      return setActionList(filterActionList(programActionList, [EDIT, DELETE]));
    }
  } else {
    return setActionList(filterActionList(programActionList, [EDIT, CLOSE_PROGRAM]));
  }
};

export const programActionList: Array<IAction> = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: translator("settings.departments.editTitle"),
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: translator("settings.departments.deleteTitle"),
  },
  {
    key: CLOSE_PROGRAM,
    value: "modal.closeProgram",
    modalTitle: translator("settings.departments.closePromgram"),
  },
];

export const mapEduLevels = (dropdownData: IDropdownDataResponse): Array<{ value: string; label: string }> => {
  return (
    dropdownData?.data?.edu_level?.map((level: IEduLevel) => ({
      value: level.value,
      label: level.label,
    })) || []
  );
};

export const mapFaculty = (dropdownData: IDropdownDataResponse): Array<{ value: string; label: string }> => {
  return (
    dropdownData?.data?.faculty?.map((level: IFaculty) => ({
      value: level.value,
      label: level.label,
    })) || []
  );
};

// TODO will remove this in future.Will get closure year form backend
export const closureYearArray: { value: string; label: string }[] = [
  { value: "2023-24", label: "2023-24" },
  { value: "2024-25", label: "2024-25" },
];

export const orgType = {
  UNIVERSITY: "University",
  COLLEGE: "College",
};
