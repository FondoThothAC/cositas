# **App Name**: Cositas

## Core Features:

- User Authentication: Authenticate users using their CURP and a password, 6-digit PIN, or biometric data. Support password recovery via WhatsApp, Telegram, SMS, or email.
- User Roles: Implement two user roles: 'Buyer' and 'Seller'. Sellers require additional verification steps, potentially involving an ambassador and a dedicated web interface.
- Seller Mini-App: Allow buyers to access a seller's 'mini-app' using a unique name or code. Support both individual sellers and businesses with multiple locations (Mod Empresa).
- Offline Payment Processing: Enable offline payments by storing transaction data (seller code, product code, amount, and last known balance) locally with a hash. Sync the data when internet connectivity is restored, then deduct the amount. Schedule deductions to prevent abuse.
- Balance Management: Manage user balances, allowing deposits via bank transfer. Restrict withdrawals to sellers only, with commission taken upon withdrawal.
- Admin web interface: Web interface to configure parameters of the application and act as an admin. In addition to normal administrator function this interface can serve as a tool for content moderation and can flag suspicious behaviour such as unusual transaction activity.

## Style Guidelines:

- Primary color: Saturated violet (#A050A0). It's intense without being overly trendy and evokes feelings of both trustworthiness and creative possibility.
- Background color: Light desaturated violet (#F0E5F0).
- Accent color: Blue-violet (#6050A0), providing a strong contrast but with a visual association with the primary color.
- Font pairing: 'Belleza' (sans-serif) for headlines, 'Alegreya' (serif) for body text. These fonts create an artful balance of contemporary and traditional styles.
- Minimalist icons for product categories and payment methods.
- Mobile-first design with a focus on readability on low-end devices. Simplified layouts and optimized image sizes to ensure fast loading times.
- Subtle animations for loading and transaction confirmations. Animation is to be used sparingly in order to reduce CPU load on the devices.