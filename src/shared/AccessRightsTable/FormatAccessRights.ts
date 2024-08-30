// Define the TypeScript interfaces for your data
interface AccessRight {
  uid: string;
  menu_name: string;
  is_leaf_node: boolean;
  can_view: boolean;
  can_create: boolean;
  can_update: boolean;
  can_delete: boolean;
  can_verify: boolean;
  can_freeze: boolean;
  can_unfreeze: boolean;
  can_administrative: boolean;
  org_uid: string;
  user_type: string;
  parent_menu_key: string | null;
  resourceable_id: string | null;
  resourceable_type: string | null;
  childModules?: AccessRight[];
}

interface ApiData {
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

// Helper function to convert API data to the desired format
export const transformAccessRightsData = (data: ApiData[]): AccessRight[] => {
  const map = new Map<string, AccessRight>();
  debugger;
  // Convert API data to AccessRight objects and add to map
  data?.forEach((item) => {
    const attributes = item.attributes;
    map?.set(attributes.menu_key, {
      uid: attributes.uid,
      menu_name: attributes.menu_name,
      is_leaf_node: attributes.is_leaf_node,
      can_view: attributes.can_view === "allowed",
      can_create: attributes.can_create === "allowed",
      can_update: attributes.can_update === "allowed",
      can_delete: attributes.can_delete === "allowed",
      can_verify: attributes.can_verify === "allowed",
      can_freeze: attributes.can_freeze === "allowed",
      can_unfreeze: attributes.can_unfreeze === "allowed",
      can_administrative: attributes.can_administrative === "allowed",
      org_uid: attributes.org_uid,
      user_type: attributes.user_type,
      parent_menu_key: attributes.parent_menu_key,
      resourceable_id: attributes.resourceable_id,
      resourceable_type: attributes.resourceable_type,
    });
  });

  const result: AccessRight[] = [];
  debugger;

  // Build the nested structure
  map?.forEach((value, key) => {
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
