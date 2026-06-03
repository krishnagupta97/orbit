const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const ORDER_ADMIN_BASE_URL = `${API_BASE_URL}/order/api/v1/admin`;
export const ORDER_BASE_URL = `${ORDER_ADMIN_BASE_URL}/orders`;
export const ORDER_PARTNER_BASE_URL = `${API_BASE_URL}/order/api/v1/partner/orders`;
export const CONSUMER_CORE_BASE_URL = `${API_BASE_URL}/consumer/api/v1`;
export const GATEKEEPER_BASE_URL = `${API_BASE_URL}/api/v1/gatekeeper`;
export const STORAGE_BASE_URL = `${API_BASE_URL}/api/v1/upload`;
