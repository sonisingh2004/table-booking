/**
 * Centralized WhatsApp Business Click-to-Chat Configuration
 *
 * INSTRUCTIONS FOR CLIENT / DEVELOPER:
 * Replace the placeholder strings below with the actual WhatsApp Business numbers
 * for the Hotel Team and Restaurant Team respectively.
 *
 * REQUIRED FORMAT:
 * - Include country code (India: 91)
 * - No '+' sign
 * - No spaces
 * - No hyphens or brackets
 * - Example format only (do not use): "919876543210"
 *
 * You may also set VITE_HOTEL_WHATSAPP_NUMBER and VITE_RESTAURANT_WHATSAPP_NUMBER
 * in your frontend environment file if preferred.
 */

// 1. Insert the HOTEL TEAM's WhatsApp Business number here:
export const HOTEL_WHATSAPP_NUMBER =
  import.meta.env?.VITE_HOTEL_WHATSAPP_NUMBER || 'ADD_HOTEL_WHATSAPP_NUMBER';

// 2. Insert the RESTAURANT TEAM's WhatsApp Business number here:
export const RESTAURANT_WHATSAPP_NUMBER =
  import.meta.env?.VITE_RESTAURANT_WHATSAPP_NUMBER ||
  'ADD_RESTAURANT_WHATSAPP_NUMBER';
