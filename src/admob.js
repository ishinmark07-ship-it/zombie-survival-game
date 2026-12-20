import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  BannerAdSize,
  BannerAdPosition,
  BannerAdPluginEvents
} from '@capacitor-community/admob';

const TEST_BANNER_ID = 'ca-app-pub-3940256099942544/6300978111';
const isAndroidApp =
  Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';

let initialized = false;
let bannerVisible = false;
let syncing = false;
let startAttempted = false;

function setAdStatus(message) {
  console.info('[SPACE IMPACT ADS]', message);
  let status = document.getElementById('ad-debug-status');
  if (!status) {
    status = document.createElement('div');
    status.id = 'ad-debug-status';
    status.style.cssText = 'position:fixed;left:8px;right:8px;top:calc(8px + env(safe-area-inset-top));z-index:99999;padding:4px 7px;border:1px solid #69eaff;background:#07152eee;color:#bdf8ff;font:10px monospace;text-align:center;border-radius:6px;pointer-events:none;max-height:26px;overflow:hidden';
    document.body.appendChild(status);
  }
  status.textContent = 'AD TEST STATUS: ' + message;
}


function isMenuVisible() {
  const overlay = document.getElementById('overlay');
  return !!overlay && getComputedStyle(overlay).display !== 'none';
}

async function syncMenuBanner() {
  if (!isAndroidApp || !initialized || syncing) return;
  syncing = true;
  try {
    // Keep native banner away from menu/navigation buttons. Show only while the menu is closed.\n    const shouldShow = !isMenuVisible() && document.visibilityState === 'visible';
    if (shouldShow && !bannerVisible) {
      setAdStatus('requesting test banner…');
      await AdMob.showBanner({
        adId: TEST_BANNER_ID,
        adSize: BannerAdSize.ADAPTIVE_BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        margin: 90, // Lift the native banner 90 dp above the bottom edge.
        isTesting: true
      });
      bannerVisible = true;
      setAdStatus('banner requested; waiting for Google test ad');
    } else if (!shouldShow && bannerVisible) {
      await AdMob.hideBanner();
      bannerVisible = false;
      setAdStatus('hidden during gameplay');
    }
  } catch (error) {
    setAdStatus('banner error: ' + String(error?.message || error));
  } finally {
    syncing = false;
  }
}

async function startTestAds() {
  if (!isAndroidApp || initialized || startAttempted) return;
  startAttempted = true;
  try {
    setAdStatus('checking consent…');
    let consent = await AdMob.requestConsentInfo();
    if (
      consent.isConsentFormAvailable &&
      consent.status === AdmobConsentStatus.REQUIRED
    ) {
      consent = await AdMob.showConsentForm();
    }
    if (!consent.canRequestAds) {
      setAdStatus('waiting for consent; no ad request made');
      return;
    }
    setAdStatus('initializing Google Mobile Ads…');
    await AdMob.initialize();
    initialized = true;
    setAdStatus('SDK ready');
    await syncMenuBanner();
  } catch (error) {
    setAdStatus('setup error: ' + String(error?.message || error));
    startAttempted = false;
  }
}

window.addEventListener('load', () => {
  if (!isAndroidApp) return;
  const overlay = document.getElementById('overlay');
  if (overlay) {
    new MutationObserver(() => { void syncMenuBanner(); }).observe(overlay, {
      attributes: true,
      attributeFilter: ['style', 'class']
    });
  }
  document.addEventListener('visibilitychange', () => {
    void syncMenuBanner();
  });
  void AdMob.addListener(BannerAdPluginEvents.Loaded, () => {
    setAdStatus('Google test ad loaded');
  });
  void AdMob.addListener(BannerAdPluginEvents.FailedToLoad, (error) => {
    setAdStatus('Google test ad failed: ' + String(error?.message || error));
  });
  // Wait until the native Android activity and WebView are fully visible.
  window.setTimeout(() => { void startTestAds(); }, 1200);
});
