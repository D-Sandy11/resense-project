import React from "react";
import {
  useFetchCollegesQuery,
  useFetchCollegeQuery,
  useAddCollegeMutation,
  useUpdateCollegeMutation,
  useDeleteCollegeMutation,
} from "services/college";

import CollegeList from "components/CollegeList";

const CollegeListContainer = () => {
  const { data, isLoading, error } = useFetchCollegesQuery();
  const [addCollege] = useAddCollegeMutation();
  const [deleteCollege] = useDeleteCollegeMutation();
  const [updateCollege, {  isError }] = useUpdateCollegeMutation();

  console.log(data, isLoading, error);

  if (isLoading) {
    return null;
  } else {
    return <CollegeList data={data} onAddClick={addCollege} onEditClick={updateCollege} onDeleteClick={deleteCollege} />;
  }
};

export default CollegeListContainer;
