import { AdMob, BannerAdPluginEvents } from '@capacitor-community/admob';

// The game uses a static HTML shell, so bundle the Capacitor plugin bridge explicitly.
window.DUCKTRAIL_ADMOB_PLUGIN = AdMob;

// Feed the native banner's measured size back to the HTML layout so it can
// keep the ad clear of game controls on different Android screen sizes.
AdMob.addListener(BannerAdPluginEvents.SizeChanged, size => {
  window.dispatchEvent(new CustomEvent('ducktrail:banner-size', { detail: size }));
}).catch(error => console.warn('Could not observe AdMob banner size', error));

AdMob.addListener(BannerAdPluginEvents.FailedToLoad, error => {
  console.warn('AdMob banner failed to load', error);
  window.dispatchEvent(new CustomEvent('ducktrail:ad-error', { detail: error }));
}).catch(error => console.warn('Could not observe AdMob banner errors', error));

