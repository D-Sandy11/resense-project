import * as Yup from "yup";

const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);

export const validationSchema = Yup.object().shape({
  name: Yup.string().required("erpCoordinator.errors.nameRequired"),
  from: Yup.date()
    .required("erpCoordinator.errors.fromDateRequired")
    .min(yesterday, "erpCoordinator.errors.fromDateGreaterThanToday"),
  to: Yup.date()
    .nullable()
    .min(yesterday, "erpCoordinator.errors.toDateGreaterThanToday")
    .test("is-after-from", "erpCoordinator.errors.toDateGreaterThanFromDate", function (value) {
      const { from } = this.parent;
      if (!value) return true; // If `to` is null, skip validation
      return value > from;
    }),
});
