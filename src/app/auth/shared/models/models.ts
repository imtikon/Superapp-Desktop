export interface SignInResponse {
  jwt: string;
}

export interface SignUpRequestBody {
  address: string;
  city: string;
  country: string;
  emailAddress: string;
  firstName: string;
  lastName: string;
  password: string;
  phoneNumber: string;
  state: string;
  userName: string;
  zipCode: string;
}

export interface AddDevice {
  deviceName: string;
  deviceType: string;
  udid: string;
}
