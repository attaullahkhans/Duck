import { LocalNotifications } from '@capacitor/local-notifications';

// Expose the native notification plugin to the static HTML app.
window.DUCKTRAIL_LOCAL_NOTIFICATIONS = LocalNotifications;
