// src/providers/strapi-provider-email-resend/index.js
'use strict';

const { Resend } = require('resend');

module.exports = {
  init(providerOptions, settings) {
    const resend = new Resend(providerOptions.apiKey);

    return {
      async send(options) {
        const { from, to, cc, bcc, replyTo, subject, text, html } = options;

        const { error } = await resend.emails.send({
          from: from || settings.defaultFrom,
          to,
          cc,
          bcc,
          replyTo: replyTo || settings.defaultReplyTo,
          subject,
          text: text || '',
          html: html || text || '',
        });

        if (error) {
          throw new Error(error.message);
        }
      },
    };
  },
};