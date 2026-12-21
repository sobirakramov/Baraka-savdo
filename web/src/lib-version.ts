import pkg from '../package.json'

// Single place that knows the app version (kept equal to the root VERSION file by a test).
export const APP_VERSION: string = pkg.version
