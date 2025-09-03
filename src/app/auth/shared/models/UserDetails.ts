export interface UserDetails {
  userId: number;
  userName: string;
  firstName: string;
  lastName: string;
  emailAddress: string;
  phoneNumber: string;
  clientId: string;
  licenseNumber: string;
  country: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  registeredBy: string;
  roleId: string;
  roleDisplayName: string;
  photo: string;
  applicationList: any[];
}

export type UserList = UserDetails[];
