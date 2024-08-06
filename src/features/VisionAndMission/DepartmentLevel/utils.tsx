import * as Yup from "yup";

import { DELETE, EDIT, FREEZE, UNFREEZE } from "@/features/VisionAndMission/contants";
import { IPermissions } from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";

export const initialValues = {
  edu_unit_uid: "",
  dept_uid: "",
  from_year: "",
  to_year: "",
  vision: "",
  vision_approved_in: "",
  mission: "",
  mission_approved_in: "",
  mission_components: [
    {
      uid: "",
      label: "",
      description: "",
      is_removable: false,
    },
  ],
};

export const createInitialValues = {
  edu_unit_uid: "",
  dept_uid: "",
  from_year: "",
  to_year: "",
  vision: "",
  vision_approved_in: "",
  mission: "",
  mission_approved_in: "",
  mission_components: [
    {
      label: "",
      description: "",
    },
  ],
  academicYears: [] as string[],
  documents: [],
};

export const validationSchema = Yup.object().shape({
  from_year: Yup.string().required("visiosnAndMission.validations.fromYearIsRequired"),
  to_year: Yup.string().required("visiosnAndMission.validations.toYearIsRequired"),
  vision: Yup.string()
    .required("visiosnAndMission.validations.visionIsRequired")
    .max(500, "visiosnAndMission.validations.visionCharacterLimit"),
  mission: Yup.string()
    .required("visiosnAndMission.validations.missionIsReuired")
    .max(800, "visiosnAndMission.validations.missionCharacterLimit"),
  mission_components: Yup.array().of(
    Yup.object().shape({
      description: Yup.string().required("visiosnAndMission.validations.descrptionIsRequired"),
    }),
  ),
});

export const createValidationSchema = Yup.object().shape({
  from_year: Yup.string().required("visiosnAndMission.validations.fromYearIsRequired"),
  to_year: Yup.string().required("visiosnAndMission.validations.toYearIsRequired"),
  vision: Yup.string()
    .required("visiosnAndMission.validations.visionIsRequired")
    .max(500, "visiosnAndMission.validations.visionCharacterLimit"),
  mission: Yup.string()
    .required("visiosnAndMission.validations.missionIsReuired")
    .max(800, "visiosnAndMission.validations.missionCharacterLimit"),
  mission_components: Yup.array().of(
    Yup.object().shape({
      description: Yup.string().required("visiosnAndMission.validations.descrptionIsRequired"),
    }),
  ),
});

export const downloadInitalValues = {
  edu_unit_uid: "",
  dept_uid: "",
  from_year: "",
  to_year: "",
  mission_components: [],
  academicYears: [] as string[],
  documents: [],
};

export const downloadValidationSchema = Yup.object().shape({
  academicYears: Yup.array()
    .min(1, "visiosnAndMission.validations.academicRequired")
    .required("visiosnAndMission.validations.academicRequired"),
});

export const departmentActionList = (permissions: IPermissions) =>
  [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: "visiosnAndMission.department.updateModalTitle",
      visible: permissions.can_update,
    },
    {
      key: FREEZE,
      value: "modal.freeze",
      modalTitle: "visiosnAndMission.department.freezeModalTitle",
      visible: permissions.can_freeze,
    },
    {
      key: UNFREEZE,
      value: "modal.unfreeze",
      modalTitle: "visiosnAndMission.department.unfreezeModalTitle",
      visible: permissions.can_unfreeze,
    },
    {
      key: DELETE,
      value: "modal.delete",
      modalTitle: "visiosnAndMission.department.deleteModalTitle",
      visible: permissions.can_delete,
    },
  ].filter((action) => action.visible);
