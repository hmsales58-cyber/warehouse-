
export interface Person {
  id: string;
  name: string;
  title?: string;
  imageUrl: string;
  email?: string;
  phoneNumber?: string;
  // 'reports' is no longer used in the new dashboard structure
}

export interface WarehouseHierarchyData {
  morningShift: {
    manager: Person;
    techSupport: Person[];
    supervisor: Person;
    crew: Person[];
  };
  nightShift: {
    manager: Person;
    techSupport: Person[];
    supervisor: Person;
    crew: Person[];
  };
  swingCrew: Person[];
}

export interface NavigationItem {
  path: string;
  label: string;
}
