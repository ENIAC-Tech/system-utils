"use strict";

class SystemUtils {
  static isRunningInElectron() { return !!process.versions.electron; }
  init() { return true; }
  async initAsync() { return true; }
  shutdown() {}
  sendKey() { return false; }
  setMediaState() { return false; }
  getMediaState() { return {}; }
  setBleServiceCallback() { return true; }
  listPairedBleDevices() { return []; }
  openBleService() { return { connectionId: "" }; }
  writeBleService() { return false; }
  closeBleService() { return false; }
  getAllAudioSessions() { return []; }
  setAudioSessionVolume() { return false; }
  getAudioSessionVolume() { return null; }
  getIcon() { return { icons: [] }; }
  macroRecorder() { return { status: "unsupported" }; }
  setMacroStatusCallback() {}
  setMacroRecordingCallback() {}
  startMacroRecording() { return { status: "unsupported" }; }
  stopMacroRecording() { return { status: "unsupported", events: [], duration: 0 }; }
  startMacroPlayback() { return { status: "unsupported" }; }
  stopMacroPlayback() { return { status: "unsupported" }; }
  getMacroRecordingResult() { return { events: [] }; }
}
module.exports = SystemUtils;
module.exports.SystemUtils = SystemUtils;
