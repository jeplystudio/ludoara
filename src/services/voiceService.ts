export const voiceService = {
  init: async () => {
    console.log('Voice Service Initialized');
  },
  startMic: async () => {
    console.log('Microphone Started');
  },
  stopMic: async () => {
    console.log('Microphone Stopped');
  },
  toggleMute: (isMuted: boolean) => {
    console.log('Mute Toggled:', isMuted);
  }
};
