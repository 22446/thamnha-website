# Thamenha Website

A Nuxt 3 application for car evaluation services.

## Features

### Authentication
- **User Registration**: Complete registration system with form validation
  - Name (required, max 250 characters)
  - Country code (required, 2-5 digits)
  - Phone number (required, 9-15 digits)
  - Email (optional, valid email format)
  - Password (required, min 6 characters, mixed case)
  - Password confirmation (required, must match password)
  - Device tracking (device_id, device_type, mac_address)

### API Integration
- Registration endpoint: `POST /user/register`
- Form data submission with proper validation
- Device ID generation and management
- Error handling and success notifications

### Form Validation
- Yup schema validation
- Real-time validation feedback
- Multilingual error messages (Arabic/English)
- Password strength requirements

### UI Components
- Responsive design with Tailwind CSS
- Phone input with country code selection
- Terms and conditions dialog
- Loading states and error handling

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure API base URL in `nuxt.config.ts`:
```typescript
runtimeConfig: {
  public: {
    api_base_url: 'http://thmnha.test/api/'
  }
}
```

3. Run the development server:
```bash
npm run dev
```

## Registration Flow

1. User fills out registration form
2. Form validation occurs in real-time
3. User accepts terms and conditions
4. Registration API call is made with FormData
5. Device ID is generated and stored
6. Success/error feedback is shown
7. User is redirected to login page on success

## File Structure

- `pages/auth/register/index.vue` - Registration page
- `stores/auth.js` - Authentication store with register method
- `validation/register.validation.js` - Form validation schema
- `components/shared/PhoneInput.vue` - Phone input with country selection
- `i18n/locales/` - Translation files for validation messages
