/**
 * Minimal Scan Kit declarations for building with the public OpenHarmony SDK,
 * which does not ship Scan Kit. Values follow the HarmonyOS Scan Kit API
 * reference (scanCore.ScanType); the implementation is provided by the
 * HarmonyOS system at runtime.
 * @file
 * @kit ScanKit
 */
/**
 * Public information about barcode scanning.
 * @namespace scanCore
 * @syscap SystemCapability.Multimedia.Scan.Core
 * @since 10
 */
declare namespace scanCore {
    /**
     * Barcode types.
     * @enum { number }
     * @syscap SystemCapability.Multimedia.Scan.Core
     * @since 10
     */
    enum ScanType {
        QR_CODE = 11,
        ONE_D_CODE = 100,
        TWO_D_CODE = 101,
        ALL = 1001
    }
}
export default scanCore;
