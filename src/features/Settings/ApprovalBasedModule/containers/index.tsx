/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState, useEffect } from "react";

import { AntdForm } from "@/core/AntdWrappers";

import ApprovalBasedModuleComponent from "@/features/Settings/ApprovalBasedModule/components";

import {
  IApproverOrIssuerRole,
  IRequesterRole,
  // IRole,
  ITransformedValues,
  IValueResponse,
  RequesterItem,
} from "@/features/Settings/ApprovalBasedModule/ApprovalBasedModule";

import {
  useFetchApprovalListQuery,
  useFetchEmployeesListQuery,
  useFetchPostionListQuery,
  useUpdateApprovalBasedModuleMutation,
  useLazyFetchApprovalDataQuery,
} from "@/features/Settings/ApprovalBasedModule/api";

import { IModuleData } from "@/features/Settings/ApprovalBasedModule/utils";

const ApprovalBasedModuleContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<IModuleData | null | any>(null);
  const { data: approvalList } = useFetchApprovalListQuery();
  // const { data: approvalListData } = useFetchApprovalDataQuery({ uid: selectedRecord?.key });
  const [fetchApprovalData, { data: approvalListData }] = useLazyFetchApprovalDataQuery();

  const isIssuerRequired = approvalListData?.data?.attributes?.is_issuer_required;

  const [form] = AntdForm.useForm();

  const { data: employeeResponse } = useFetchEmployeesListQuery();
  const { data: positionResponse } = useFetchPostionListQuery();

  const [updateApprovalBasedModule] = useUpdateApprovalBasedModuleMutation();

  useEffect(() => {
    if (selectedRecord) {
      form.setFieldsValue({
        requester: selectedRecord.requester[0]?.user_type || "student",
        approver: selectedRecord.approver.length > 0 ? "yes" : "no",
        issuer: selectedRecord.issuer.length > 0 ? "yes" : "no",
      });
    }
  }, [selectedRecord, form]);

  const handleEdit = (record: IModuleData) => {
    setSelectedRecord(record);
    setIsModalOpen(true);
    fetchApprovalData({ uid: record.key });
  };

  const handleSave = async (values: IValueResponse) => {
    console.log("values", values);
    const payload = transformFormValuesToPayload(values, selectedRecord);
    try {
      await updateApprovalBasedModule({ uid: selectedRecord?.key, payload }).unwrap();
      console.log("API Response:", payload);
      setIsModalOpen(false);
      setSelectedRecord(null);
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setSelectedRecord(null);
  };

  const approverLevels = ["1", "2", "3"];
  const getDeletedRoleableIds = (newValues: IValueResponse) => {
    console.log("deleteableIds", newValues);

    // Extract roleable_id values from newValues based on categories
    const newRequesterIds = new Set(
      newValues.requester === "Student" || newValues.requester === "Employee"
        ? [...(newValues.requesterPosition ?? []), ...(newValues.requesterEmployee ?? [])]
        : [],
    );

    console.log("newRequesterIDs", newRequesterIds);

    const newApproverIds = new Set(
      newValues.approver === "no"
        ? []
        : approverLevels.flatMap((level) => [
            ...(newValues[`approverPosition${level}`] ?? []),
            ...(newValues[`approverEmployee${level}`] ?? []),
          ]),
    );

    console.log("newApprovaldeleteIds", newApproverIds);

    const newIssuerIds = new Set([...(newValues.issuerPosition ?? []), ...(newValues.issuerEmployee ?? [])]);

    console.log("newIssuerdeleteids", newIssuerIds);

    // Consolidate all existing roleable_ids from the approvalListData
    const existingRoles = [
      ...(approvalListData?.data?.attributes?.requester?.data ?? []),
      ...(approvalListData?.data?.attributes?.approver?.data ?? []),
      ...(approvalListData?.data?.attributes?.issuer?.data ?? []),
    ];

    console.log("ExistingRolesDelete", existingRoles);

    // Determine which roleable_ids are no longer present in new values
    const to_delete = existingRoles
      .filter((item) => {
        if (!item.attributes.roleable_id) return false;

        const isRequesterDeleted =
          (newValues.requester === "Student" || newValues.requester === "Employee") &&
          !newRequesterIds.has(item.attributes.roleable_id);

        const isApproverDeleted = newValues.approver === "no" || !newApproverIds.has(item.attributes.roleable_id);

        return isRequesterDeleted || isApproverDeleted;
      })
      .map((item) => item.attributes.uid);

    return to_delete;
  };

  const transformFormValuesToPayload = (
    values: IValueResponse,
    selectedRecord: IModuleData | null,
  ): ITransformedValues => {
    if (!selectedRecord) {
      throw new Error("No record selected");
    }

    // Step 1: Extract existing roleable_ids categorized by type from approvalListData
    const existingRequesterIds = new Set(
      approvalListData?.data?.attributes?.requester?.data
        .map((item: RequesterItem) => item.attributes.roleable_id)
        .filter((id: string | number | null) => id !== null) ?? [],
    );

    const existingApproverIds = new Set(
      approvalListData?.data?.attributes?.approver?.data
        .map((item: RequesterItem) => item.attributes.roleable_id)
        .filter((id: string | number | null) => id !== null) ?? [],
    );

    const existingIssuerIds = new Set(
      approvalListData?.data?.attributes?.issuer?.data
        .map((item: RequesterItem) => item.attributes.roleable_id)
        .filter((id: string | number | null) => id !== null) ?? [],
    );

    const existingData = [...existingRequesterIds, ...existingApproverIds, ...existingIssuerIds];
    console.log("existingData", existingData);

    // Step 2: Extract new roleable_ids from form values and determine their type
    const requester: IRequesterRole[] = [];
    if (values.requester === "position-employee") {
      if (values.requesterPosition) {
        requester.push(
          ...values.requesterPosition.map((id) => ({
            roleable_type: "Position",
            roleable_id: id,
          })),
        );
      }
      if (values.requesterEmployee) {
        requester.push(
          ...values.requesterEmployee.map((id) => ({
            roleable_type: "Employee",
            roleable_id: id,
          })),
        );
      }
    } else {
      requester.push({ user_type: values.requester });
    }

    const approver: IApproverOrIssuerRole[] = [];
    if (values.approver === "yes") {
      approverLevels.forEach((level) => {
        if (values[`approverPosition${level}`]) {
          approver.push(
            ...values[`approverPosition${level}`].map((id) => ({
              roleable_type: "Position",
              roleable_id: id,
              order: level,
            })),
          );
        }
        if (values[`approverEmployee${level}`]) {
          approver.push(
            ...values[`approverEmployee${level}`].map((id) => ({
              roleable_type: "Employee",
              roleable_id: id,
              order: level,
            })),
          );
        }
      });
    }

    const issuer: IApproverOrIssuerRole[] = [];
    if (isIssuerRequired) {
      if (values.issuerPosition) {
        issuer.push(
          ...values.issuerPosition.map((id) => ({
            roleable_type: "Position",
            roleable_id: id,
          })),
        );
      }
      if (values.issuerEmployee) {
        issuer.push(
          ...values.issuerEmployee.map((id) => ({
            roleable_type: "Employee",
            roleable_id: id,
          })),
        );
      }
    }

    // Step 3: Determine newly added roleable_ids
    const newRequester = requester.filter(
      (item: any) => item.roleable_id && !existingRequesterIds.has(item.roleable_id),
    );

    const newApprover = approver.filter((item) => item.roleable_id && !existingApproverIds.has(item.roleable_id));

    const newIssuer = issuer.filter((item) => item.roleable_id && !existingIssuerIds.has(item.roleable_id));

    // Step 4: Determine which items to delete

    const to_delete: string[] = getDeletedRoleableIds(values);

    return {
      approval_based_module: {
        requester: newRequester,
        approver: newApprover,
        issuer: newIssuer,
        to_delete,
      },
    };
  };

  // const approvalBasedData =
  // //  approvalList?.data?.map((module) => ({
  //     key: module.attributes.uid,
  //     moduleName: module.attributes.name,
  //     requester: module.attributes.requester?.data.map((role: IRole) => role.attributes.user_type) || [],
  //     approver: module.attributes.approver?.data.map((role: IRole) => role.attributes.user_type) || [],
  //     issuer: module.attributes.issuer?.data.map((role: IRole) => role.attributes.user_type) || [],
  //   })) || [];

  const approvalBasedData =
    approvalList?.data?.map((module) => ({
      key: module.attributes.uid,
      moduleName: module.attributes.name,
      requester:
        module.attributes.requester?.data
          .filter((role: any) => role.attributes.roleable_name !== null)
          .map((role: any) => role.attributes.roleable_name) || [],
      approver:
        module.attributes.approver?.data
          .filter((role: any) => role.attributes.roleable_name !== null)
          .map((role: any) => role.attributes.roleable_name) || [],
      issuer:
        module.attributes.issuer?.data
          .filter((role: any) => role.attributes.roleable_name !== null)
          .map((role: any) => role.attributes.roleable_name) || [],
    })) || [];

  console.log("approvalBasedData", approvalBasedData);

  return (
    <ApprovalBasedModuleComponent
      isModalOpen={isModalOpen}
      selectedRecord={selectedRecord}
      approvalBasedData={approvalBasedData}
      approvalListData={approvalListData}
      positionDetails={positionResponse}
      employeeDetails={employeeResponse}
      handleEdit={handleEdit}
      handleSave={handleSave}
      handleCancel={handleCancel}
      form={form}
    />
  );
};

export default ApprovalBasedModuleContainer;
