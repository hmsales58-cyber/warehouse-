
import { WarehouseHierarchyData, NavigationItem } from './types';
// Removed: import { convertDriveLink } from './utils/driveLinkConverter';

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { path: '/', label: 'Warehouse Hierarchy' },
];

// Reverted: Pre-converted Google Drive links are no longer used.
const houssinMonaImageUrl = 'https://picsum.photos/id/10/150/150'; // Reverted to generic placeholder
const ahmedAshrafImageUrl = 'https://picsum.photos/id/17/150/150'; // Reverted to generic placeholder


export const WAREHOUSE_HIERARCHY: WarehouseHierarchyData = {
  morningShift: {
    manager: {
      id: 'islam-morad',
      name: 'Islam Morad',
      title: 'Morning Shift Manager',
      imageUrl: 'https://picsum.photos/id/1012/150/150', // Unique placeholder for Islam Morad
      email: 'i.morad@secured-logistics.net',
      phoneNumber: '+971 50 845 9257',
    },
    techSupport: [
      {
        id: 'mostafa-sherif',
        name: 'Mostafa Sherif',
        title: 'Tech Support',
        imageUrl: 'https://picsum.photos/id/1/150/150', // Unique placeholder
        email: 'mostafa.sherif@securedlogistics.com',
        phoneNumber: '+1-555-TS-01',
      },
      {
        id: 'ahmed-issa',
        name: 'Ahmed Issa',
        title: 'Tech Support',
        imageUrl: 'https://picsum.photos/id/11/150/150', // Unique placeholder
        email: 'ahmed.issa@securedlogistics.com',
        phoneNumber: '+1-555-TS-02',
      },
    ],
    supervisor: {
      id: 'hegazy',
      name: 'Hegazy',
      title: 'Supervisor',
      imageUrl: 'https://picsum.photos/id/13/150/150', // Unique placeholder
      email: 'hegazy@securedlogistics.com',
      phoneNumber: '+1-555-SUP-01',
    },
    crew: [
      {
        id: 'mohamed-salah',
        name: 'Mohamed Salah',
        title: 'Crew Member',
        imageUrl: 'https://picsum.photos/id/14/150/150', // Unique placeholder
        email: 'mohamed.salah@securedlogistics.com',
        phoneNumber: '+1-555-CRW-01',
      },
      {
        id: 'mohieldin',
        name: 'Mohieldin',
        title: 'Crew Member',
        imageUrl: 'https://picsum.photos/id/6/150/150', // Unique placeholder
        email: 'mohieldin@securedlogistics.com',
        phoneNumber: '+1-555-CRW-02',
      },
      {
        id: 'faisal',
        name: 'Faisal',
        title: 'Crew Member',
        imageUrl: 'https://picsum.photos/id/2/150/150', // Unique placeholder
        email: 'faisal@securedlogistics.com',
        phoneNumber: '+1-555-CRW-03',
      },
      {
        id: 'mahmoud-i',
        name: 'Mahmoud I.',
        title: 'Crew Member',
        imageUrl: 'https://picsum.photos/id/5/150/150', // Unique placeholder
        email: 'mahmoud.i@securedlogistics.com',
        phoneNumber: '+1-555-CRW-04',
      },
      {
        id: 'hussain-badwi',
        name: 'Hussain Badwi',
        title: 'Crew Member',
        imageUrl: 'https://picsum.photos/id/19/150/150', // Unique placeholder
        email: 'hussain.badwi@securedlogistics.com',
        phoneNumber: '+1-555-CRW-05',
      },
    ],
  },
  nightShift: {
    manager: {
      id: 'hamed-elalfy',
      name: 'Hamed Elalfy',
      title: 'Night Shift Manager',
      imageUrl: 'https://picsum.photos/id/1025/150/150', // Unique placeholder for Hamed Elalfy
      email: 'h.elalfy@secured-logistics.net',
      phoneNumber: '+971 50 979 1957',
    },
    techSupport: [
      {
        id: 'houssin-mona',
        name: 'Houssin Mona',
        title: 'Tech Support',
        imageUrl: houssinMonaImageUrl, // Using generic placeholder
        email: 'houssin.mona@securedlogistics.com',
        phoneNumber: '+1-555-TS-03',
      },
      {
        id: 'khalid-elnady',
        name: 'Khalid Elnady',
        title: 'Tech Support',
        imageUrl: 'https://picsum.photos/id/10/150/150', // Unique placeholder
        email: 'khalid.elnady@securedlogistics.com',
        phoneNumber: '+1-555-TS-04',
      },
    ],
    supervisor: {
      id: 'magdi',
      name: 'Magdi',
      title: 'Supervisor',
      imageUrl: 'https://picsum.photos/id/15/150/150', // Unique placeholder
      email: 'magdi@securedlogistics.com',
      phoneNumber: '+1-555-SUP-02',
    },
    crew: [
      {
        id: 'goda',
        name: 'Goda',
        title: 'Crew Member',
        imageUrl: 'https://picsum.photos/id/18/150/150', // Unique placeholder
        email: 'goda@securedlogistics.com',
        phoneNumber: '+1-555-CRW-06',
      },
      {
        id: 'ayman',
        name: 'Ayman',
        title: 'Crew Member',
        imageUrl: 'https://picsum.photos/id/21/150/150', // Unique placeholder
        email: 'ayman@securedlogistics.com',
        phoneNumber: '+1-555-CRW-07',
      },
      {
        id: 'mohamed-hassan',
        name: 'Mohamed Hassan',
        title: 'Crew Member',
        imageUrl: 'https://picsum.photos/id/16/150/150', // Unique placeholder
        email: 'mohamed.hassan@securedlogistics.com',
        phoneNumber: '+1-555-CRW-08',
      },
      {
        id: 'zaid',
        name: 'Zaid',
        title: 'Crew Member',
        imageUrl: 'https://picsum.photos/id/3/150/150', // Unique placeholder
        email: 'zaid@securedlogistics.com',
        phoneNumber: '+1-555-CRW-09',
      },
      {
        id: 'ahmed-ashraf',
        name: 'Ahmed ASHRAF',
        title: 'Crew Member',
        imageUrl: ahmedAshrafImageUrl, // Using generic placeholder
        email: 'ahmed.ashraf@securedlogistics.com',
        phoneNumber: '+1-555-CRW-10',
      },
      {
        id: 'ahmed-yassin',
        name: 'Ahmed Yassin',
        title: 'Crew Member',
        imageUrl: 'https://picsum.photos/id/20/150/150', // Unique placeholder
        email: 'ahmed.yassin@securedlogistics.com',
        phoneNumber: '+1-555-CRW-11',
      },
    ],
  },
  swingCrew: [
    {
      id: 'yousef',
      name: 'Yousef',
      title: 'Swing Crew',
      imageUrl: 'https://picsum.photos/id/1079/150/150', // Unique placeholder
      email: 'yousef@securedlogistics.com',
      phoneNumber: '+1-555-SWG-01',
    },
    {
      id: 'm-elhousin',
      name: 'M. Elhousin',
      title: 'Swing Crew',
      imageUrl: 'https://picsum.photos/id/1080/150/150', // Unique placeholder
      email: 'm.elhousin@securedlogistics.com',
      phoneNumber: '+1-555-SWG-02',
    },
    {
      id: 'sahil',
      name: 'Sahil',
      title: 'Swing Crew',
      imageUrl: 'https://picsum.photos/id/12/150/150', // Unique placeholder
      email: 'sahil@securedlogistics.com',
      phoneNumber: '+1-555-SWG-03',
    },
  ],
};
