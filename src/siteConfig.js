// // Fill these in before launch.
// // WhatsApp Business number: country code + number, digits only, e.g. "91" followed by 10 digits.
// export const WHATSAPP_NUMBER = "";
// // Google Play Store link of the app.
// export const PLAY_STORE_URL = "";

// export const PHONE_DISPLAY = WHATSAPP_NUMBER
//   ? `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`
//   : "";

// // Until the values above are filled, buttons stay on this page.
// export const DOWNLOAD_LINK = PLAY_STORE_URL || "#app-showcase";
// export const GURUJI_REGISTER_LINK = WHATSAPP_NUMBER
//   ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("I want to register as a Guruji.")}`
//   : "#contact";




// Fill these in before launch.
// // WhatsApp Business number: country code + number, digits only, e.g. "91" followed by 10 digits.
// export const WHATSAPP_NUMBER = "";
// // Google Play Store link of the app.
// export const PLAY_STORE_URL = "";

// export const PHONE_DISPLAY = WHATSAPP_NUMBER
//   ? `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`
//   : "";

// // Download buttons use the Play Store link when it is filled, otherwise the APK.
// export const APK_URL = "https://my-guruji.in/my-guruji.apk";
// export const DOWNLOAD_LINK = PLAY_STORE_URL || APK_URL;
// export const GURUJI_REGISTER_LINK = WHATSAPP_NUMBER
//   ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("I want to register as a Guruji.")}`
//   : "#contact";

// WhatsApp Business number: country code + number, digits only.
export const WHATSAPP_NUMBER = "918007770031";
// Google Play Store link of the app.
export const PLAY_STORE_URL = "";

export const PHONE_DISPLAY = WHATSAPP_NUMBER ?
    `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}` :
    "";

// Download buttons use the Play Store link when it is filled, otherwise the APK.
export const APK_URL = "https://my-guruji.in/my-guruji.apk";
export const DOWNLOAD_LINK = PLAY_STORE_URL || APK_URL;
export const GURUJI_REGISTER_LINK = WHATSAPP_NUMBER ?
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("I want to register as a Guruji.")}` :
    "#contact";