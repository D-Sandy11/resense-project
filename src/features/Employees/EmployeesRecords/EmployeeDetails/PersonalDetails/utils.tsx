import translator from "@/i18n/translator";

export const handicappedDropdownData = () => [
  {
    value: translator("yes"),
    label: translator("yes"),
  },

  {
    value: translator("no"),
    label: translator("no"),
  },
];

export const locationCategoryDropdownData = () => [
  {
    value: translator("employee.address.rural"),
    label: translator("employee.address.rural"),
  },

  {
    value: translator("employee.address.urban"),
    label: translator("employee.address.urban"),
  },

  {
    value: translator("employee.address.semi-urban"),
    label: translator("employee.address.semi-urban"),
  },

  {
    value: translator("employee.address.metroPolitan"),
    label: translator("employee.address.metroPolitan"),
  },
];
