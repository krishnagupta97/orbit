export interface Partner {
  name: string;
  vendorId: string;
  country: string;
}

export interface PartnersApiResponse {
  success: boolean;
  data?: Partner[];
  errorCode?: string | null;
  message?: string | null;
}

export type MobileCardProps = {
  partner: Partner;
};

export type MobileCardContainerProps = {
  partners: Partner[];
};
