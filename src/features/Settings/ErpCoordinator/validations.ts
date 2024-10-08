import * as Yup from "yup";

const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);

export const validationSchema = (isAcademicCoordinator: boolean) => {
  if (isAcademicCoordinator)
    return Yup.object().shape({
      name: Yup.string().required("erpCoordinator.errors.nameRequired"),
      coordinatorType: Yup.string().required("erpCoordinator.errors.coordinatorTypeRequired"), // Apply required validation if isAcademicCoordinator is true
      from: Yup.date().required("erpCoordinator.errors.fromDateRequired"),
      to: Yup.date()
        .nullable()
        .test("is-after-from", "erpCoordinator.errors.toDateGreaterThanFromDate", function (value) {
          const { from } = this.parent;
          if (!value) return true; // If `to` is null, skip validation
          return value > from;
        }),
    });
  else
    return Yup.object().shape({
      name: Yup.string().required("erpCoordinator.errors.nameRequired"),
      from: Yup.date().required("erpCoordinator.errors.fromDateRequired"),
      to: Yup.date()
        .nullable()
        .test("is-after-from", "erpCoordinator.errors.toDateGreaterThanFromDate", function (value) {
          const { from } = this.parent;
          if (!value) return true; // If `to` is null, skip validation
          return value > from;
        }),
    });
};

export const academicValidationSchema = Yup.object().shape({
  coordinatorType: Yup.string().required("erpCoordinator.errors.coordinatorTypeRequired"),
});
