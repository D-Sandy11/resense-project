/* eslint-disable @typescript-eslint/no-explicit-any */
// Define the TypeScript interfaces for your data
export interface AccessRight {
  uid: string;
  menu_name: string;
  menu_key: string;
  is_leaf_node: boolean;
  can_view: AccessRightEnum;
  can_create: AccessRightEnum;
  can_update: AccessRightEnum;
  can_delete: AccessRightEnum;
  can_verify: AccessRightEnum;
  can_freeze: AccessRightEnum;
  can_unfreeze: AccessRightEnum;
  can_administrative: AccessRightEnum;
  org_uid: string;
  user_type: string;
  parent_menu_key: string | null;
  resourceable_id: string | null;
  resourceable_type: string | null;
  childModules?: AccessRight[];
}

export interface ApiData {
  id: string;
  type: string;
  attributes: {
    uid: string;
    menu_key: string;
    can_create: string;
    can_update: string;
    can_delete: string;
    can_view: string;
    can_verify: string;
    can_freeze: string;
    can_unfreeze: string;
    can_administrative: string;
    org_uid: string;
    menu_name: string;
    user_type: string;
    parent_menu_key: string | null;
    is_leaf_node: boolean;
    resourceable_id: string | null;
    resourceable_type: string | null;
    created_at: string;
    updated_at: string;
  };
}

// Enum for Access Rights
export enum AccessRightEnum {
  Allowed = "allowed",
  NotAllowed = "not_allowed",
  Restricted = "restricted",
}

// Helper function to convert API data to the desired format
export const transformAccessRightsData = (data: ApiData[]): AccessRight[] => {
  const map = new Map<string, AccessRight>();

  // Convert API data to AccessRight objects and add to map
  data?.forEach((item) => {
    const attributes = item.attributes;
    map?.set(attributes.menu_key, {
      uid: attributes.uid,
      menu_name: attributes.menu_name,
      menu_key: attributes.menu_key,
      is_leaf_node: attributes.is_leaf_node,
      can_view: attributes.can_view as AccessRightEnum,
      can_create: attributes.can_create as AccessRightEnum,
      can_update: attributes.can_update as AccessRightEnum,
      can_delete: attributes.can_delete as AccessRightEnum,
      can_verify: attributes.can_verify as AccessRightEnum,
      can_freeze: attributes.can_freeze as AccessRightEnum,
      can_unfreeze: attributes.can_unfreeze as AccessRightEnum,
      can_administrative: attributes.can_administrative as AccessRightEnum,
      org_uid: attributes.org_uid,
      user_type: attributes.user_type,
      parent_menu_key: attributes.parent_menu_key,
      resourceable_id: attributes.resourceable_id,
      resourceable_type: attributes.resourceable_type,
    });
  });

  const result: AccessRight[] = [];

  // Build the nested structure
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  map?.forEach((value, _key) => {
    if (value.parent_menu_key === null) {
      result.push(value);
    } else {
      const parent = map?.get(value.parent_menu_key);
      if (parent) {
        if (!parent.childModules) {
          parent.childModules = [];
        }
        parent.childModules.push(value);
      }
    }
  });

  return result;
};

// Helper function to convert AccessRight data to API format
export const formatAccessRightsToApiData = (
  data: AccessRight[] | undefined,
  resourceable_id?: string,
  resourceable_type?: string,
  employee_uids?: string[],
) => {
  const formattedData: any[] = [];

  const transformData = (items: AccessRight[] | undefined) => {
    items?.forEach((item) => {
      const {
        childModules, // Remove childModules from the destructured object
        ...rest // Include all other fields
      } = item;

      const formattedItem = {
        ...rest,
        has_more_permission: !!childModules?.length,
        resourceable_id: resourceable_id || item.resourceable_id,
        resourceable_type: resourceable_type ? resourceable_type || item.resourceable_type : null,
        employee_uids: employee_uids || null,
        user_type: resourceable_type && resourceable_id ? null : item.user_type,
      };

      formattedData.push(formattedItem);

      if (childModules && childModules.length > 0) {
        transformData(childModules); // Recursively transform childModules
      }
    });
  };

  transformData(data);

  return {
    access_rights: formattedData,
  };
};

// export const formatAccessRightsToApiData = (
//   data: AccessRight[],
//   resourceable_id: string,
//   resourceable_type: string,
// ): { access_rights: ApiData[] } => {
//   const flattenAccessRights = (items: AccessRight[]): ApiData[] => {
//     return items.reduce((acc, item) => {
//       const {
//         uid,
//         menu_name,
//         menu_key,
//         is_leaf_node,
//         can_view,
//         can_create,
//         can_update,
//         can_delete,
//         can_verify,
//         can_freeze,
//         can_unfreeze,
//         can_administrative,
//         resourceable_type,
//         resourceable_id,
//         childModules,
//       } = item;

//       const formattedItem = {
//         uid,
//         menu_name,
//         menu_key,
//         can_view,
//         can_create,
//         can_update,
//         can_delete,
//         can_verify,
//         can_freeze,
//         can_unfreeze,
//         can_administrative,
//         has_more_permission: !!childModules, // true if there are child modules
//         resourceable_type,
//         resourceable_id,
//         is_leaf_node,
//       };

//       // Add the current item to the accumulator array
//       acc.push(formattedItem);

//       // Recursively flatten and add child modules to the accumulator array
//       if (childModules && childModules.length > 0) {
//         acc.push(...flattenAccessRights(childModules));
//       }

//       return acc;
//     }, [] as ApiData[]);
//   };

//   return {
//     access_rights: flattenAccessRights(data),
//   };
// };

// export const formatAccessRightsToApiData = (data: AccessRight[], resourceable_id, resourceable_type): ApiData[] => {
//   debugger
//   const result: ApiData[] = [];

//   // Helper function to process each node and its children
//   const processNode = (node: AccessRight): void => {
//     result.push({
//       id: node.uid, // Assuming uid can be used as an id
//       type: "access_rights", // Assuming type for API data
//       attributes: {
//         uid: node.uid,
//         menu_key: node.menu_key,
//         can_create: node.can_create,
//         can_update: node.can_update,
//         can_delete: node.can_delete,
//         can_view: node.can_view,
//         can_verify: node.can_verify,
//         can_freeze: node.can_freeze,
//         can_unfreeze: node.can_unfreeze,
//         can_administrative: node.can_administrative,
//         org_uid: node.org_uid,
//         menu_name: node.menu_name,
//         user_type: node.user_type,
//         parent_menu_key: node.parent_menu_key,
//         is_leaf_node: node.is_leaf_node,
//         resourceable_id: node.resourceable_id,
//         resourceable_type: node.resourceable_type,
//       },
//     });

//     // Process child modules recursively
//     node.childModules?.forEach(processNode);
//   };

//   data.forEach(processNode);

//   return result;
// };
