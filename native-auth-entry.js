import { FirebaseAuthentication } from '@capacitor-firebase/authentication';

// Expose the Capacitor plugin to the static HTML app after esbuild bundles it.
window.CapacitorFirebaseAuthentication = { FirebaseAuthentication };

