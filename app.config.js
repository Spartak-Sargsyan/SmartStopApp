module.exports = {
  name: 'GazelDriver',
  slug: 'gazel-driver',
  version: '1.0.0',
  orientation: 'portrait',
  userInterfaceStyle: 'light',
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.gazel.driver',
    infoPlist: {
      NSLocationWhenInUseUsageDescription:
        'Приложению нужен доступ к геолокации для отслеживания маршрута газели.',
      NSLocationAlwaysAndWhenInUseUsageDescription:
        'Приложению нужен доступ к геолокации для отслеживания маршрута газели.',
      UIBackgroundModes: ['location'],
    },
  },
  android: {
    package: 'com.gazel.driver',
    permissions: [
      'ACCESS_FINE_LOCATION',
      'ACCESS_COARSE_LOCATION',
      'ACCESS_BACKGROUND_LOCATION',
    ],
  },
  extra: {
    eas: {
      projectId: 'cd59019c-7594-45fa-ac56-5a184ba0b5dc',
    },
  },
};
