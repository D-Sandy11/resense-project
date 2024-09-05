/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState, useEffect } from "react";

import { AntdForm } from "@/core/AntdWrappers";

import ApprovalBasedModuleComponent from "@/features/Settings/ApprovalBasedModule/components";

import translator from "@/i18n/translator";

import {
  IApprovalBasedModule,
  IApproverOrIssuerRole,
  IRequesterRole,
  ITransformedValues,
  IValueResponse,
  IRequesterItem,
  IRoleableId,
  IRequester,
  Iitem,
} from "@/features/Settings/ApprovalBasedModule/ApprovalBasedModule";

import { IModuleData } from "@/features/Settings/ApprovalBasedModule/ApprovalBasedModule";

import {
  useFetchApprovalListQuery,
  useFetchEmployeesListQuery,
  useFetchPostionListQuery,
  useUpdateApprovalBasedModuleMutation,
  useLazyFetchApprovalDataQuery,
} from "@/features/Settings/ApprovalBasedModule/api";

const ApprovalBasedModuleContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<IModuleData | null>(null);
  const { data: approvalList } = useFetchApprovalListQuery();
  const [fetchApprovalData, { data: approvalListData }] = useLazyFetchApprovalDataQuery();

  const isIssuerRequired = approvalListData?.data?.attributes?.is_issuer_required;

  const [form] = AntdForm.useForm();

  const { data: employeeResponse } = useFetchEmployeesListQuery();
  const { data: positionResponse } = useFetchPostionListQuery();

  const [updateApprovalBasedModule] = useUpdateApprovalBasedModuleMutation();

  useEffect(() => {
    if (selectedRecord) {
      form.setFieldsValue({
        requester:
          selectedRecord?.requester?.[0]?.user_type || translator("settings.approvalBasedModule.requesterName"),
        approver:
          selectedRecord.approver.length > 0
            ? translator("settings.approvalBasedModule.yesLabel")
            : translator("settings.approvalBasedModule.noLabel"),
        issuer:
          selectedRecord.issuer.length > 0
            ? translator("settings.approvalBasedModule.yesLabel")
            : translator("settings.approvalBasedModule.noLabel"),
      });
    }
  }, [selectedRecord, form]);

  const handleEdit = (record: IModuleData) => {
    setSelectedRecord(record);
    setIsModalOpen(true);
    fetchApprovalData({ uid: record.key });
  };

  const handleSave = async (values: IValueResponse) => {
    const payload = transformFormValuesToPayload(values, selectedRecord);
    try {
      await updateApprovalBasedModule({ uid: selectedRecord?.key, payload }).unwrap();
      setIsModalOpen(false);
      setSelectedRecord(null);
      form.resetFields();
      // window.location.reload();
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setSelectedRecord(null);
    form.resetFields();
    window.location.reload();
  };

  //TODO make up N

  const findMaxOrder = (existingApproverRoles: any) => {
    const orders = existingApproverRoles.map((item: any) => item.attributes.order);
    // Find the maximum order value
    console.log("orders", orders);
    const maxOrder = Math.max(...orders);

    return maxOrder;
  };

  //   // If requester is Student or Employee, delete all existing requester roleable IDs
  //   if (
  //     newValues.requester === translator("settings.approvalBasedModule.requesterName") ||
  //     newValues.requester === translator("settings.approvalBasedModule.EmployeeName")
  //   ) {
  //     const existingRequesterRoles = approvalListData?.data?.attributes?.requester?.data ?? [];
  //     to_delete.push(...existingRequesterRoles.map((item: Iitem) => item.attributes.uid));
  //   }

  //   // If approver is No, delete all existing approver roleable IDs
  //   if (newValues.approver === translator("settings.approvalBasedModule.noLabel")) {
  //     const existingApproverRoles = approvalListData?.data?.attributes?.approver?.data ?? [];
  //     to_delete.push(...existingApproverRoles.map((item: Iitem) => item.attributes.uid));
  //   }

  //   // Consolidate all existing roleable_ids from the approvalListData
  //   const existingRoles = [
  //     ...(approvalListData?.data?.attributes?.requester?.data ?? []),
  //     ...(approvalListData?.data?.attributes?.approver?.data ?? []),
  //     ...(approvalListData?.data?.attributes?.issuer?.data ?? []),
  //   ];

  //   // Determine which roleable_ids are no longer present in new values
  //   const newApproverIds = new Set(
  //     newValues.approver === translator("settings.approvalBasedModule.noLabel")
  //       ? []
  //       : approverLevels.flatMap((level) => [
  //           ...(newValues[`approverPosition${level}`] ?? []),
  //           ...(newValues[`approverEmployee${level}`] ?? []),
  //         ]),
  //   );

  //   const newIssuerIds = new Set(newValues.issuer ?? []);
  //   existingRoles.forEach((item) => {
  //     if (
  //       item.attributes.roleable_id &&
  //       !newIssuerIds.has(item.attributes.roleable_id) &&
  //       item.attributes.role === "issuer"
  //     ) {
  //       to_delete.push(item.attributes.uid);
  //     }
  //   })
  //   existingRoles.forEach((item) => {
  //     if (
  //       item.attributes.roleable_id &&
  //       !newApproverIds.has(item.attributes.roleable_id) &&
  //       item.attributes.role === "approver"
  //     ) {
  //       to_delete.push(item.attributes.uid);
  //     }
  //   });

  //   return to_delete;
  // };

  const getDeletedRoleableIds = (newValues: IValueResponse) => {
    const to_delete: string[] = [];

    // Handling requester role
    const existingRequesterRoles = approvalListData?.data?.attributes?.requester?.data ?? [];
    if (newValues.requester === "Student") {
      // Fetch existing requester roles from the approvalListData
      const existingRequesterRoles = approvalListData?.data?.attributes?.requester?.data ?? [];

      // Iterate over the existing requester roles
      existingRequesterRoles.forEach((item: any) => {
        // Check if the roleable_id of the existing requester is not in the newRequesterIds set
        if (item.attributes.roleable_id) {
          // Push the uid to to_delete array for requesters to be deleted
          to_delete.push(item.attributes.uid);
        }
      });
    } else {
      const newRequesterIds = new Set([...(newValues.requesterPosition || []), ...(newValues.requesterEmployee || [])]);
      existingRequesterRoles.forEach((item: any) => {
        if (!newRequesterIds.has(item.attributes.roleable_id)) {
          to_delete.push(item.attributes.uid);
        }
      });
    }

    // Handling approver role
    const existingApproverRoles = approvalListData?.data?.attributes?.approver?.data ?? [];
    console.log("upexistingApprover", approvalListData);
    if (newValues.approver === "no") {
      // Adjust this condition based on your actual logic
      to_delete.push(...existingApproverRoles.map((item: Iitem) => item.attributes.uid));
    } else {
      const maxOrder = findMaxOrder(existingApproverRoles); // Get max order

      // Iterate through levels from 1 to maxOrder
      for (let level = 1; level <= maxOrder; level++) {
        const newApproverIds = new Set([
          ...(newValues[`approverPosition${level}`] || []),
          ...(newValues[`approverEmployee${level}`] || []),
        ]);

        console.log(newApproverIds, "newApproverIds");

        // Filter and iterate over existing approvers of the current level
        const existingApproverRoles = approvalListData?.data?.attributes?.approver?.data ?? [];
        existingApproverRoles
          .filter((item: any) => item.attributes.order === level) // Filter by current level
          .forEach((item: any) => {
            if (!newApproverIds.has(item.attributes.roleable_id)) {
              // Push uid to to_delete if roleable_id not present in newApproverIds
              to_delete.push(item.attributes.uid);
            }
          });
      }
    }

    // Handling issuer role
    const existingIssuerRoles = approvalListData?.data?.attributes?.issuer?.data ?? [];
    const newIssuerIds = new Set([...(newValues.issuerPosition || []), ...(newValues.issuerEmployee || [])]);
    existingIssuerRoles.forEach((item: any) => {
      if (!newIssuerIds.has(item.attributes.roleable_id)) {
        to_delete.push(item.attributes.uid);
      }
    });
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
        .map((item: IRequesterItem) => item.attributes.roleable_id)
        .filter((id: string | number | null) => id !== null) ?? [],
    );

    const existingApproverIds = new Set(
      approvalListData?.data?.attributes?.approver?.data
        .map((item: IRequesterItem) => item.attributes.roleable_id)
        .filter((id: string | number | null) => id !== null) ?? [],
    );

    const existingIssuerIds = new Set(
      approvalListData?.data?.attributes?.issuer?.data
        .map((item: IRequesterItem) => item.attributes.roleable_id)
        .filter((id: string | number | null) => id !== null) ?? [],
    );

    // Step 2: Extract new roleable_ids from form values and determine their type
    const requester: IRequesterRole[] = [];
    if (values.requester === translator("settings.approvalBasedModule.positionEmployeeLabel")) {
      if (values.requesterPosition) {
        requester.push(
          ...values.requesterPosition.map((id) => ({
            roleable_type: translator("settings.approvalBasedModule.PositionName"),
            roleable_id: id,
          })),
        );
      }
      if (values.requesterEmployee) {
        requester.push(
          ...values.requesterEmployee.map((id) => ({
            roleable_type: translator("settings.approvalBasedModule.EmployeeName"),
            roleable_id: id,
          })),
        );
      }
    }
    console.log(values.requester, "requester");
    if (values.requester === "Student" || values.requester === "Employee") {
      // If requester is Student or Employee, send user_type: Student or user_type: Employee
      requester.push({ user_type: values.requester });
    } else {
      // If not the case, extract requester roleable_id match with current and push it
      const existingRequesterRoles = approvalListData?.data?.attributes?.requester?.data ?? [];
      const newRequesterIds = new Set([...(values.requesterPosition || []), ...(values.requesterEmployee || [])]);
      const matchedRequesterIds = existingRequesterRoles
        .filter((item: any) => newRequesterIds.has(item.attributes.roleable_id))
        .map((item: any) => item.attributes.roleable_id);

      requester.push(...matchedRequesterIds);
    }
    console.log("values", values);
    const approverLevels = ["1", "2", "3"];
    const approver: IApproverOrIssuerRole[] = [];
    if (values.approver === translator("settings.approvalBasedModule.yesLabel")) {
      approverLevels.forEach((level) => {
        if (values[`approverPosition${level}`]) {
          approver.push(
            ...values[`approverPosition${level}`].map((id) => ({
              roleable_type: translator("settings.approvalBasedModule.PositionName"),
              roleable_id: id,
              order: level,
            })),
          );
        }
        if (values[`approverEmployee${level}`]) {
          approver.push(
            ...values[`approverEmployee${level}`].map((id) => ({
              roleable_type: translator("settings.approvalBasedModule.EmployeeName"),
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
            roleable_type: translator("settings.approvalBasedModule.PositionName"),
            roleable_id: id,
          })),
        );
      }
      if (values.issuerEmployee) {
        issuer.push(
          ...values.issuerEmployee.map((id) => ({
            roleable_type: translator("settings.approvalBasedModule.EmployeeName"),
            roleable_id: id,
          })),
        );
      }
    }

    // Step 3: Determine newly added roleable_ids
    const newRequester = requester.some((item: IRequester) => item.roleable_id)
      ? requester.filter((item: IRequester) => item.roleable_id && !existingRequesterIds.has(item.roleable_id))
      : requester;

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

  const approvalBasedData =
    approvalList?.data?.map((module: IApprovalBasedModule) => ({
      key: module.attributes.uid,
      moduleName: module.attributes.name,
      requester:
        module.attributes.requester?.data
          .filter((role: IRoleableId) => role.attributes.roleable_name !== null)
          .map((role: IRoleableId) => role.attributes.roleable_name) || [],
      approver:
        module.attributes.approver?.data
          .filter((role: IRoleableId) => role.attributes.roleable_name !== null)
          .map((role: IRoleableId) => role.attributes.roleable_name) || [],
      issuer:
        module.attributes.issuer?.data
          .filter((role: IRoleableId) => role.attributes.roleable_name !== null)
          .map((role: IRoleableId) => role.attributes.roleable_name) || [],
    })) || [];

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
