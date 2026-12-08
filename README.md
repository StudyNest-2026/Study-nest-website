# Study Nest Teacher Registration Website

A responsive, mobile-friendly registration page using Study Nest's navy, white and emerald-green branding.

## Included
- `index.html` — website front end
- `GoogleAppsScript.gs` — optional Google Sheets submission receiver
- No resume, photo, or document uploads
- Mobile-friendly form with validation and consent checkbox

## Connect application submissions
The website is currently in demo mode. It does **not** save or send applications until you connect a receiver.

1. Create a Google Sheet. Keep it private and share it only with Study Nest administrators.
2. In the Sheet, choose **Extensions → Apps Script**.
3. Copy the contents of `GoogleAppsScript.gs` into the Apps Script editor and save.
4. Choose **Deploy → New deployment → Web app**.
5. Set **Execute as: Me**. For a public form, set access to **Anyone**. This lets the form send entries; it does not make the Sheet public.
6. Deploy and copy the Web App URL ending in `/exec`.
7. Open `index.html` and replace the empty value in:
   `const SUBMISSION_ENDPOINT = "";`
   with your Web App URL.
8. Test a sample application and check that it appears in the private Sheet.

Important: Google Apps Script's public web-app setup means anyone who has the form URL can submit an entry. Keep the response Sheet private, do not collect unnecessary sensitive information, and review submissions regularly. Add spam protection before large-scale promotion.

## Publish the website
You can deploy this folder using Firebase Hosting, GitHub Pages, or another static web host. For Firebase Hosting, put `index.html` in your configured public directory and deploy with the Firebase CLI.

The website files are ready, but they are not published to a live domain by this package.
