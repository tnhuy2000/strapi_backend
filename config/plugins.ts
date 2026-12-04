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
      provider: 'nodemailer',
      providerOptions: {
        host: env('SMTP_HOST', 'smtp.gmail.com'),
        port: env.int('SMTP_PORT', 465),
        secure: true, // true cho port 465, false cho port 587
        auth: {
          user: env('SMTP_USERNAME'),
          pass: env('SMTP_PASSWORD'), // Với Gmail: dùng App Password 16 ký tự, KHÔNG dùng mật khẩu đăng nhập thường
        },
      },
      settings: {
        defaultFrom: env('SMTP_FROM', 'no-reply@tnhuy.io.vn'),
        defaultReplyTo: env('SMTP_REPLY_TO', 'no-reply@tnhuy.io.vn'),
      },
    },
  },
});

export default config;
