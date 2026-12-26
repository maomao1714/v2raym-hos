/**
 * Minimal Scan Kit declarations for building with the public OpenHarmony SDK,
 * which does not ship Scan Kit. Signatures follow the HarmonyOS Scan Kit API
 * reference (scanBarcode); the implementation is provided by the HarmonyOS
 * system at runtime.
 * @file
 * @kit ScanKit
 */
import type Context from './application/Context';
import type scanCore from './@hms.core.scan.scanCore';
/**
 * Barcode scanning by default UI.
 * @namespace scanBarcode
 * @syscap SystemCapability.Multimedia.Scan.ScanBarcode
 * @since 10
 */
declare namespace scanBarcode {
    /**
     * Scanning options.
     * @typedef ScanOptions
     * @syscap SystemCapability.Multimedia.Scan.ScanBarcode
     * @since 10
     */
    interface ScanOptions {
        scanTypes?: Array<scanCore.ScanType>;
        enableMultiMode?: boolean;
        enableAlbum?: boolean;
    }
    /**
     * Scanning result.
     * @typedef ScanResult
     * @syscap SystemCapability.Multimedia.Scan.ScanBarcode
     * @since 10
     */
    interface ScanResult {
        scanType: scanCore.ScanType;
        originalValue: string;
    }
    /**
     * Bring up the default scanning UI and return the result.
     * @param { Context } context - Context of the ability.
     * @param { ScanOptions } [options] - Scanning options.
     * @returns { Promise<ScanResult> } Promise used to return the result.
     * @syscap SystemCapability.Multimedia.Scan.ScanBarcode
     * @since 10
     */
    function startScanForResult(context: Context, options?: ScanOptions): Promise<ScanResult>;
}
export default scanBarcode;
