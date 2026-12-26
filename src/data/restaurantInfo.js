// Central restaurant configuration.
// Replace `null` fields with verified business details when available.
export const RESTAURANT_INFO = {
  name: 'Shakti Heritage Inn',
  city: 'Bhubaneswar',
  state: 'Odisha',
  country: 'India',
  addressLine: null, // e.g., 'Plot 123, ...' — pending verification
  fullLocation: 'Bhubaneswar, Odisha, India',
  phone: null, // Verified phone number to be added
  email: null, // Verified email address to be added
  mapsDirectionsUrl: null, // Verified Google Maps link to be added
  mapsEmbedUrl: null, // Verified Google Maps embed URL to be added
  socialLinks: [
    // Add verified social profiles here, e.g. { label: 'Instagram', url: 'https://...' }
  ],
  hours: [
    { day: 'Monday – Friday', time: 'Hours to be confirmed' },
    { day: 'Saturday – Sunday', time: 'Hours to be confirmed' },
  ],
  hoursNote:
    'Official dining hours, telephone, and street address will be updated once confirmed.',
};
