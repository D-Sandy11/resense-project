import { useMemo } from "react";
import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";

import CreateCampusModalComponent from "../components/CreateCampusModalComponent";

import { useCreateEducationalUnitMutation } from "../../EducationalUnit/api";
import { getCalendarYearOptions } from "../utils";

import { ICampusActionValues, ICampusModalProps } from "../campuses";
import { IErrorResponse } from "../../settings";

const CreateCampusModalContainer: React.FC<ICampusModalProps> = ({
  form,
  formName,
  toggleModal,
}: ICampusModalProps) => {
  const [createEducationalUnitMutation] = useCreateEducationalUnitMutation();

  const { queries } = useAppSelector((state: RootState) => state.universitesInstituteApi);

  const establishmentYearOptions = useMemo(() => {
    const queryKeys = Object.keys(queries);
    if (queryKeys.length > 0) {
      const organisationQuery = queryKeys.find((key) => key.startsWith("fetchOrganisationDetails"));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const value: any = queries[organisationQuery as string];
      if (value?.status === "fulfilled") {
        const startYear = value.data?.data?.attributes?.starting_academic_year?.slice(0, 4);
        return getCalendarYearOptions(startYear, "");
      }
    }
    return [];
  }, [queries]);

  const handleOnCreateSubmit = async (values: ICampusActionValues) => {
    const payload = {
      edu_unit_type: "campus",
      ...values,
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const response: any = await createEducationalUnitMutation(payload);
    if (response?.data?.success) {
      toggleModal();
      form.resetFields();
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  return (
    <CreateCampusModalComponent
      form={form}
      formName={formName}
      isDeleteAction={false}
      establishmentYearOptions={establishmentYearOptions}
      handleOnSubmit={handleOnCreateSubmit}
    />
  );
};

export default CreateCampusModalContainer;
