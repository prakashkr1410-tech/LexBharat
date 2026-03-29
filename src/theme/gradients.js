/**
 * Shared gradient presets (React Native uses StyleSheet + LinearGradient, not CSS).
 * Use with expo-linear-gradient: colors, optional locations, start/end for diagonal flow.
 */
export const G = {
  header: ['#040814', '#0C1848', '#1A237E', '#3D56C4'],
  headerLocations: [0, 0.28, 0.58, 1],
  pageMesh: ['#DDE4F7', '#EEF1FA', '#F6F7FC'],
  pageMeshLocations: [0, 0.45, 1],
  sunset: ['#FF4D00', '#FF6B00', '#FF9F4A', '#FFC078'],
  sunsetLocations: [0, 0.35, 0.7, 1],
  indigoCard: ['#1A237E', '#2A3A9E', '#4A5FC8'],
  indigoCardLocations: [0, 0.5, 1],
  splash: ['#020617', '#0F172A', '#1E3A8A', '#312E81'],
  splashLocations: [0, 0.35, 0.7, 1],
  onboarding: ['#020617', '#1E1B4B', '#312E81', '#4C1D95'],
  onboardingLocations: [0, 0.3, 0.65, 1],
  chatUser: ['#1A237E', '#4338CA', '#6366F1'],
  chatUserLocations: [0, 0.55, 1],
  sendBtn: ['#FF6B00', '#FF8533', '#FFA64D'],
  tabBar: ['#FFFFFF', '#F4F6FF'],
};

export const gradientStart = { x: 0, y: 0 };
export const gradientEnd = { x: 1, y: 1 };
export const gradientStartBottom = { x: 0, y: 1 };
export const gradientEndTop = { x: 1, y: 0 };
