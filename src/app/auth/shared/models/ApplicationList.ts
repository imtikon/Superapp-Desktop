export interface Categories {
  id: number;
  categoryName: string;
  status: boolean;
  user: number;
}

export interface Application {
  applicationId: number,
  userId: number

}

export interface ApplicationDetails {
  applicationName: string;
  version: string;
  asset: string;
  status: boolean;
  webUrl: string;
  backendUrl: string;
  packageNameiOS: string;
  packageNameAndroid: string;
  details: string;
  isSubscribe?: any;
  isActive?: any;
  id: number;
  categories: Categories[];
  appStore: boolean;
  playStore: boolean;
};
export type ApplicationList = ApplicationDetails[];
