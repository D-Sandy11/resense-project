import React, { useEffect, useState } from "react";
import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";

import UniOrInstiDetailsComponent from "@/features/Settings/UniversityOrInstitute/UniOrInstiDetailsComponent";
import { useFetchOrganisationDetailsQuery } from "@/features/Settings/UniversityOrInstitute/api";
import { IOrgnizationData } from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

interface IOrganisationDetails {
  id: string;
  type: string;
  attributes: IOrgnizationData;
}

const UniOrInstiDetails: React.FC = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [organisationDetails, setOrganisationDetails] = useState<IOrganisationDetails | null>(null);
  const { data, isSuccess } = useFetchOrganisationDetailsQuery(attributes.org_uid);

  useEffect(() => {
    if (isSuccess) {
      setOrganisationDetails(data?.data);
    }
  }, [isSuccess, data]);

  return <>{organisationDetails && <UniOrInstiDetailsComponent organisationDetails={organisationDetails} />}</>;
};

export default UniOrInstiDetails;
