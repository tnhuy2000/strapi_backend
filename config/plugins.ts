import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  upload: {
    config: {
      sizeLimit: 10 * 1024 * 1024, // 10MB
      provider: 'cloudinary',
      providerOptions: {
        cloud_name: env('CLOUDINARY_NAME'),
        api_key: env('CLOUDINARY_KEY'),
        api_secret: env('CLOUDINARY_SECRET'),
        secure: true,
      },
      actionOptions: {
        upload: {
          folder: env('CLOUDINARY_FOLDER', 'portfolio'),
        },
        uploadStream: {
          folder: env('CLOUDINARY_FOLDER', 'portfolio'),
        },
        delete: {},
      },
    },
  },
  email: {
    config: {
      provider: 'strapi-provider-email-resend',
      providerOptions: {
        apiKey: env('RESEND_API_KEY'),
      },
      settings: {
        defaultFrom: env('RESEND_FROM', 'onboarding@resend.dev'),
        defaultReplyTo: env('RESEND_REPLY_TO', 'onboarding@resend.dev'),
      },
    },
  },
});

export default config;
