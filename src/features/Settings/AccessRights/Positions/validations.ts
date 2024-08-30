import * as Yup from "yup";

export const positionsValidationSchema = Yup.object().shape({
  positionName: Yup.string().required("Required error msg"),
  positionType: Yup.string().required("Required error msg"),
});
