// Phone mode: used by the Android app (Capacitor) to fit the editor on small screens.
// It can also be tried in a normal browser by adding ?phone to the editor URL.

const isNativeApp = () => {
    try {
        return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    } catch (e) {
        return false;
    }
};

const hasPhoneFlag = () => {
    try {
        return /[?&]phone(=|&|$)/.test(window.location.search);
    } catch (e) {
        return false;
    }
};

const isPhoneMode = () => typeof window !== 'undefined' && (isNativeApp() || hasPhoneFlag());

// Smallest layout size (in CSS pixels) the editor is laid out at in phone mode.
// The app scales this layout to fit the screen.
const PHONE_MIN_WIDTH = 800;
const PHONE_MIN_HEIGHT = 480;

export {
    isPhoneMode,
    isNativeApp,
    PHONE_MIN_WIDTH,
    PHONE_MIN_HEIGHT
};
