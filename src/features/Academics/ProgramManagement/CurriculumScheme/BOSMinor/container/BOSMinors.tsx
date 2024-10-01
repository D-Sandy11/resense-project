import React, { useState } from "react";
import BOSMinorsBody from "@/features/Academics/ProgramManagement/CurriculumScheme/BOSMinor/component/BOSMinorBody";
import { AntdForm } from "@/core/AntdWrappers";
import { generateUID } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import {
  useCreateBOSMinorMutation,
  useFetchBOSMinorsListQuery,
  useFetchBOSMinorsQuery,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import {
  IBOSMinorItem,
  IBOSMinorsContainer,
  ICreateBOSMinorPayload,
  IErrorResponse,
  IPayloadBOSMinors,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";

const BOSMinorsContainer: React.FC<IBOSMinorsContainer> = ({ curriculumSchemeData }) => {
  const [bos_minors_form] = AntdForm.useForm();
  const [isModalOpenBOSMinors, setIsModalOpenBOSMinors] = useState(false);

  const [bosMinorsList, setBosMinorsList] = useState([
    { uid: generateUID(), bos_minor: "", bos_minor_code: "", minor_qualification_title: "" },
  ]);

  const [createBOSMinor] = useCreateBOSMinorMutation();

  const { data } = useFetchBOSMinorsListQuery({ scheme_uid: curriculumSchemeData?.uid || "" });

  const { data: fetchBOSMinors } = useFetchBOSMinorsQuery({ scheme_uid: curriculumSchemeData?.uid || "" });

  const fetchBOSMinorsListData = data?.data?.bos_data_list;
  const fetchMinorsQualificationListData = data?.data?.minor_qual_title_list;

  const bosMinorsTableData = fetchBOSMinors?.data;
  const handleAddBOSMinor = () => {
    const newBOSMinor = {
      uid: generateUID(),
      bos_minor: "",
      bos_minor_code: "",
      minor_qualification_title: "",
    };
    setBosMinorsList((prevList) => [...prevList, newBOSMinor]);
  };

  // Handle removing a BOS Minor by UID
  const handleRemoveBOSMinor = (uid: string) => {
    setBosMinorsList((prevList) => prevList.filter((minor) => minor.uid !== uid));
  };

  // Handle form field changes for BOS Minors
  const handleFieldChange = (uid: string, field: keyof IPayloadBOSMinors, value: string) => {
    setBosMinorsList((prevList) => prevList.map((minor) => (minor.uid === uid ? { ...minor, [field]: value } : minor)));
  };

  const toggleModalOpenBOSMinors = () => setIsModalOpenBOSMinors(!isModalOpenBOSMinors);
  const transformData = (values: IPayloadBOSMinors): ICreateBOSMinorPayload => {
    const { scheme_uid, bos_uid, minor_type, ...rest } = values; // Extract base properties
    const bos_minor_entries: IBOSMinorItem[] = [];

    // Iterate over the remaining keys to extract minor details
    Object.keys(rest).forEach((key) => {
      if (key.startsWith("bos_minor_")) {
        const uniqueId = key.split("_")[2]; // Extract the unique identifier

        // Ensure uniqueId exists and is valid
        if (uniqueId) {
          const name = rest[`bos_minor_${uniqueId}`];
          const code = rest[`bos_minor_code_${uniqueId}`];
          const minor_qual_title_uid = rest[`minor_qualification_title_${uniqueId}`];

          // Push only if name, code, and minor_qual_title_uid are all defined
          if (name && code && minor_qual_title_uid) {
            bos_minor_entries.push({
              name,
              code,
              minor_qual_title_uid,
            });
          }
        }
      }
    });

    // Return the properly structured data
    return {
      scheme_uid,
      bos_uid,
      minor_type,
      bos_minor: bos_minor_entries, // Array of minor items
    };
  };

  const handleOnCreateSubmit = async (values: IPayloadBOSMinors) => {
    const payload = transformData(values);

    const response = await createBOSMinor(payload);
    if (response?.data?.success) {
      const newBOSMinor = {
        uid: generateUID(),
        bos_minor: "",
        bos_minor_code: "",
        minor_qualification_title: "",
      };

      toggleModalOpenBOSMinors();
      bos_minors_form.resetFields();
      setBosMinorsList([newBOSMinor]);
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      bos_minors_form.setFields(fieldErrors);
    }
  };

  const handleOnCancelBOSMinors = () => {
    const newBOSMinor = {
      uid: generateUID(),
      bos_minor: "",
      bos_minor_code: "",
      minor_qualification_title: "",
    };

    toggleModalOpenBOSMinors();
    bos_minors_form.resetFields();
    setBosMinorsList([newBOSMinor]);
  };

  return (
    <BOSMinorsBody
      isModalOpenBOSMinors={isModalOpenBOSMinors}
      form={bos_minors_form}
      handleOnCancel={handleOnCancelBOSMinors}
      toggleModalOpen={toggleModalOpenBOSMinors}
      bosMinorsList={bosMinorsList}
      handleAddBOSMinor={handleAddBOSMinor}
      handleRemoveBOSMinor={handleRemoveBOSMinor}
      handleFieldChange={handleFieldChange}
      curriculumSchemeData={curriculumSchemeData}
      bosMinorsListData={fetchBOSMinorsListData}
      minorsQualificationListData={fetchMinorsQualificationListData}
      bosMinorsTableData={bosMinorsTableData}
      handleFormSubmit={handleOnCreateSubmit}
    />
  );
};

export default BOSMinorsContainer;
