export interface GatekeeperLoginResponse {
  token: string;
  userId: string;
  name: string;
  email: string;
  userType: string;
  vendorId: string | null;
  countries: string[];
  permissions: string[];
  roles: string[];
  dashboards: string[];
  expiresAt: string;
}
