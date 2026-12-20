import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  BannerAdSize,
  BannerAdPosition
} from '@capacitor-community/admob';

// Google demo banner unit: use for development only.
// Replace with the SPACE IMPACT production unit only after app review/readiness.
const TEST_BANNER_ID = 'ca-app-pub-3940256099942544/6300978111';

const isAndroidApp =
  Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';

let initialized = false;
let bannerVisible = false;
let syncing = false;

function isMenuVisible() {
  const overlay = document.getElementById('overlay');
  return !!overlay && getComputedStyle(overlay).display !== 'none';
}

async function syncMenuBanner() {
  if (!isAndroidApp || !initialized || syncing) return;
  syncing = true;
  try {
    const shouldShow = isMenuVisible() && document.visibilityState === 'visible';
    if (shouldShow && !bannerVisible) {
      await AdMob.showBanner({
        adId: TEST_BANNER_ID,
        adSize: BannerAdSize.ADAPTIVE_BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        margin: 0
      });
      bannerVisible = true;
    } else if (!shouldShow && bannerVisible) {
      await AdMob.hideBanner();
      bannerVisible = false;
    }
  } catch (error) {
    console.warn('[SPACE IMPACT] Test banner unavailable:', error);
  } finally {
    syncing = false;
  }
}

async function startTestAds() {
  if (!isAndroidApp || initialized) return;
  try {
    let consent = await AdMob.requestConsentInfo();
    if (
      consent.isConsentFormAvailable &&
      consent.status === AdmobConsentStatus.REQUIRED
    ) {
      consent = await AdMob.showConsentForm();
    }
    if (!consent.canRequestAds) {
      console.info('[SPACE IMPACT] Ads not requested: consent is not ready.');
      return;
    }
    await AdMob.initialize();
    initialized = true;
    await syncMenuBanner();
  } catch (error) {
    console.warn('[SPACE IMPACT] AdMob test setup failed:', error);
  }
}

window.addEventListener('DOMContentLoaded', () => {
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

  // This build intentionally uses Google's demo ad unit only.
  void startTestAds();
});
