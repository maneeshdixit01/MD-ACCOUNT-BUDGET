import { AdMob } from '@capacitor-community/admob';
import { Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.__mdAdmobStatus = window.__mdAdmobStatus || {
  bundleLoaded: true,
  umpState: 'idle',
  lastError: null
};

async function requestUMPConsentAndInit(adMobPlugin) {
  const plugin = adMobPlugin || AdMob;
  if (!plugin) {
    window.__mdAdmobStatus.umpState = 'missing_plugin';
    return { consentStatus: 'UNKNOWN' };
  }

  try {
    window.__mdAdmobStatus.umpState = 'checking';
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
      window.__mdAdmobStatus.umpState = 'showing_form';
      info = await plugin.showConsentForm();
    }

    window.__mdAdmobStatus.umpState = (info && info.status) || 'ready';
    return info || { consentStatus: 'UNKNOWN' };
  } catch (err) {
    window.__mdAdmobStatus.umpState = 'error';
    window.__mdAdmobStatus.lastError = 'UMP: ' + (err && (err.message || String(err)));
    console.log('UMP consent error:', err);
    return { consentStatus: 'ERROR', error: err };
  }
}

window.MDAdMob = AdMob;
window.MDRequestUMPConsent = requestUMPConsentAndInit;
window.MDFilesystem = Filesystem;
window.MDShare = Share;
