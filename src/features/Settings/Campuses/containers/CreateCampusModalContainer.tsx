import { useMemo } from "react";

import CreateCampusModalComponent from "@/features/Settings/Campuses/components/CreateCampusModalComponent";

import { RootState } from "@/redux/store";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";

import { useCreateEducationalUnitMutation } from "@/features/Settings/EducationalUnit/api";
import { getCalendarYearOptions } from "@/features/Settings/Campuses/utils";

import {
  ICampusActionValues,
  ICampusModalProps,
  IUpdateCampusResponse,
  Queries,
} from "@/features/Settings/Campuses/campuses";
import { IErrorResponse } from "@/features/Settings/settings";
import departmentsApi from "@/features/Settings/Departments/api";

const CreateCampusModalContainer: React.FC<ICampusModalProps> = ({
  form,
  formName,
  toggleModal,
}: ICampusModalProps) => {
  const dispatch = useAppDispatch();
  const [createEducationalUnitMutation] = useCreateEducationalUnitMutation();

  const { queries } = useAppSelector((state: RootState) => state.universitesInstituteApi) as { queries: Queries };

  const establishmentYearOptions = useMemo(() => {
    const queryKeys = Object.keys(queries);
    if (queryKeys.length > 0) {
      const organisationQuery = queryKeys.find((key) => key.startsWith("fetchOrganisationDetails"));
      const value = queries[organisationQuery as string];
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
    const response: IUpdateCampusResponse = await createEducationalUnitMutation(payload);
    if (response?.data?.success) {
      form.resetFields();
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
      toggleModal();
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
