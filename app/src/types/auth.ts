export interface User {
  id: string;
  phone: string;
  phoneVerified: boolean;
  emailVerified: boolean;
  firstName: string;
  lastName: string;
  userType: string;
  email: string;
  createdAt: string;
  photo: string;
  updatedAt: string;
  isActive: boolean;
  pkAddress: string;
  Subscription: [
    {
      id: string;
      package: string;
      startDate: string;
      endDate: string;
      type: string;
      isActive: boolean;
    }
  ];
  username: string;
}
