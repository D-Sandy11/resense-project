import * as Yup from "yup";

export const positionsValidationSchema = Yup.object().shape({
  positionName: Yup.string().required("accessRights.positions.positionNameRequired"),
  positionType: Yup.string().required("accessRights.positions.positionTypeRequired"),
});
