/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import accessRightsPositionsApi, {
  useCreatePositionMutation,
  useGetPositionsListQuery,
  useReorderPositionsMutation,
} from "../api";
import { IPositionReorder } from "../Positions";
import PositionsComponent from "../components";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import { positionsInitialValues } from "../utils";
import { positionsValidationSchema } from "../validations";
import { useUpdateAccessRightsMutation } from "@/shared/AccessRightsTable/api";
import { formatAccessRightsToApiData, transformAccessRightsData } from "@/shared/AccessRightsTable/FormatAccessRights";
import { useGetUserTypesAccessRightsQuery } from "../../UserTypes/api";
import { EMPLOYEE } from "../../UserTypes/utils";

// this initial data maybe hardcoded in ui or coming from backend through api
// const initialData: IPositionReorder[] = [
//   { key: "1", designation: "Director" },
//   { key: "2", designation: "Principal" },
//   { key: "3", designation: "Professor" },
// ];

const Positions: React.FC = () => {
  const [data, setData] = useState<IPositionReorder[]>([]);

  const [isReordering, setIsReordering] = useState(false);
  // const [reload, setReload] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [reorderPositions] = useReorderPositionsMutation();

  const { data: positionsData } = useGetPositionsListQuery();

  const dispatch = useDispatch();

  // --------------------------------------------------------------------------

  // Reorder

  useEffect(() => {
    const transformedData: IPositionReorder[] = positionsData?.data?.map((item: any) => ({
      key: item?.attributes?.uid,
      position: item?.attributes?.name,
      positionType: item?.attributes?.position_type,
      status: item?.attributes?.status,
    }));
    setData(transformedData);
  }, [positionsData?.data]);

  const toggleReordering = () => {
    setIsReordering(!isReordering);
  };

  const handleDoneButtonClick = async () => {
    if (data) {
      const uids = data.map((item) => item.key);
      const response = await reorderPositions({
        position: {
          uids: uids,
        },
      });

      const { data: responseData } = response;
      if (responseData?.success) {
        toggleReordering();
        dispatch(accessRightsPositionsApi.util.invalidateTags(["positionsList"]));
      }
    }
  };

  const handleCancelButtonClick = () => {
    // setIsReordering(false);
    toggleReordering();
    // setReload((prev) => !prev);
  };

  const handleReorderButtonClick = () => {
    toggleReordering();
  };

  const handleRowReorder = (reorderedData: IPositionReorder[]) => {
    // here we'll get our table data in reorderedData variable
    setData(reorderedData);
  };

  // --------------------------------------------------------------------------

  // Access Rights

  const [accessRightsData, setAccessRightsData] = useState();

  const getAccessRightsData = (data) => {
    console.log("getAccessRightsData", data);
    setAccessRightsData(data);
  };

  const [createPosition] = useCreatePositionMutation();
  const [updateAccessRights] = useUpdateAccessRightsMutation();

  const handleCreatePosition = async () => {
    const positionsData = {
      position: {
        name: formik.values.positionName,
        position_type: formik.values.positionType,
      },
    };

    const response = await createPosition(positionsData.position);

    if (response?.data?.success) {
      //access rights banvayche
      const accessRightsApiData = formatAccessRightsToApiData(accessRightsData);
      const updateAccresponse = updateAccessRights(accessRightsApiData);

      if (updateAccresponse?.data?.success) {
        setIsModalOpen(!isModalOpen);
        formik.resetForm();
        dispatch(accessRightsPositionsApi.util.invalidateTags(["positionsList"]));
      }
    }
    setIsModalOpen(!isModalOpen);
  };

  const formik = useFormik<any>({
    initialValues: positionsInitialValues,
    validationSchema: positionsValidationSchema,
    onSubmit: handleCreatePosition,
  });

  // -------------------------------------------------------------------------------------

  // Access Rights

  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  const { data: userTypesAccessRights } = useGetUserTypesAccessRightsQuery({
    user_type: EMPLOYEE,
  });

  useEffect(() => {
    if (userTypesAccessRights?.data) {
      setFormattedAccessRights(transformAccessRightsData(userTypesAccessRights.data));
    }
  }, [userTypesAccessRights]);

  return (
    <>
      <PositionsComponent
        handleDoneButtonClick={handleDoneButtonClick}
        handleCancelButtonClick={handleCancelButtonClick}
        handleReorderButtonClick={handleReorderButtonClick}
        handleCreatePosition={handleCreatePosition}
        handleRowReorder={handleRowReorder}
        isReordering={isReordering}
        data={data}
        formik={formik}
        accessRightsData={formattedAccessRights}
        getAccessRightsData={getAccessRightsData}
      />
    </>
  );
};

export default Positions;
