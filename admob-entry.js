import { AdMob } from '@capacitor-community/admob';
import { Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

async function requestUMP ConsentAndInit(adMobPlugin) {
  const plugin = adMobPlugin || AdMob;
  if (!plugin) return { consentStatus: 'UNKNOWN' };

  let info = null;
  if (typeof plugin.requestConsentInfo === 'function') {
    info = await plugin.requestConsentInfo();
  }

  if (
    info &&
    info.isConsentFormAvailable &&
    info.status === 'REQUIRED' &&
    typeof plugin.showConsentForm === 'function'
  ) {
    info = await plugin.showConsentForm();
  }

  return info || { consentStatus: 'UNKNOWN' };
}

window.MDAdMob = AdMob;
window.MDRequestUMPConsent = requestUMP ConsentAndInit;
window.MDFilesystem = Filesystem;
window.MDShare = Share;
