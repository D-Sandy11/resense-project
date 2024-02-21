import React from "react";
import {
  useFetchCollegesQuery,
  useFetchCollegeQuery,
  useAddCollegeMutation,
  useUpdateCollegeMutation,
  useDeleteCollegeMutation,
} from "../../api";

import CollegeList from "../../components/list";

const ListContainer = () => {
  const { data, isLoading, error } = useFetchCollegesQuery();
  const [addCollege] = useAddCollegeMutation();
  const [deleteCollege] = useDeleteCollegeMutation();
  console.log(data, isLoading, error);

  if (isLoading) {
    return null;
  } else {
    return <CollegeList data={data} onAddClick={addCollege} onEditClick={() => {}} onDeleteClick={deleteCollege} />;
  }
};

export default ListContainer;
