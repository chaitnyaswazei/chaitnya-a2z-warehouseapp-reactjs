/**
 * Scanning Utility Module
 * Provides barcode/QR code scanning validation and parsing functions
 * for warehouse inventory management.
 *
 * @module scanning
 */

/**
 * Validates a scanned barcode or QR code input
 *
 * Rules:
 * - Must be a non-empty string
 * - Must be alphanumeric with allowed special characters (-, _)
 * - Must be between 3 and 50 characters
 *
 * @param input - The scanned barcode/QR string
 * @returns true if valid, false otherwise
 */
export function validateScan(input: string): boolean {
  if (!input || typeof input !== 'string') {
    return false;
  }

  const trimmed = input.trim();

  // Check length constraints
  if (trimmed.length < 3 || trimmed.length > 50) {
    return false;
  }

  // Check format: alphanumeric with hyphens and underscores allowed
  const validFormat = /^[A-Za-z0-9\-_]+$/;
  return validFormat.test(trimmed);
}

/**
 * Parses scanned data to extract SKU or ID information
 *
 * Heuristics:
 * - If starts with standard prefixes (INV-, PT-, TR-, BC-, CD-, WCR-), treat as SKU
 * - If contains only digits, treat as ID
 * - Otherwise, treat as SKU
 *
 * @param input - The scanned barcode/QR string
 * @returns Parsed data with type and value
 */
export function parseScanData(input: string): { type: 'sku' | 'id'; value: string } {
  const trimmed = input.trim().toUpperCase();

  // Common SKU prefixes in the system
  const skuPrefixes = ['PT-', 'TR-', 'BC-', 'CD-', 'WCR-', 'INV-'];

  // Check if starts with known SKU prefix
  const hasSKUPrefix = skuPrefixes.some(prefix => trimmed.startsWith(prefix));

  if (hasSKUPrefix) {
    return { type: 'sku', value: trimmed };
  }

  // If only digits, assume it's an ID
  if (/^\d+$/.test(trimmed)) {
    return { type: 'id', value: `INV-${trimmed.padStart(3, '0')}` };
  }

  // Default: treat as SKU
  return { type: 'sku', value: trimmed };
}

/**
 * Simulates a barcode scan event for testing purposes
 *
 * In a real implementation, this would integrate with actual barcode scanner hardware
 * that sends keyboard events or uses USB HID interface.
 *
 * @param callback - Function to call with scanned data
 * @returns Cleanup function to remove event listener
 */
export function simulateScan(callback: (data: string) => void): () => void {
  const handleKeyPress = (event: KeyboardEvent) => {
    // Barcode scanners typically send data followed by Enter key
    // This is a simplified simulation for testing
    if (event.key === 'Enter' && event.ctrlKey) {
      // Ctrl+Enter simulates a test scan
      const testBarcode = 'PT-PRO-2024';
      callback(testBarcode);
    }
  };

  document.addEventListener('keydown', handleKeyPress);

  // Return cleanup function
  return () => {
    document.removeEventListener('keydown', handleKeyPress);
  };
}

/**
 * Formats a scanned value for display in the UI
 *
 * @param value - The scanned value
 * @returns Formatted string for display
 */
export function formatScanValue(value: string): string {
  return value.trim().toUpperCase();
}

/**
 * Checks if a scan input matches an item's SKU or ID
 *
 * @param scanInput - The scanned input value
 * @param itemSKU - The item's SKU
 * @param itemID - The item's ID
 * @returns true if match found, false otherwise
 */
export function matchesItem(scanInput: string, itemSKU: string, itemID: string): boolean {
  const normalized = scanInput.trim().toUpperCase();
  const normalizedSKU = itemSKU.trim().toUpperCase();
  const normalizedID = itemID.trim().toUpperCase();

  return normalized === normalizedSKU || normalized === normalizedID;
}

/**
 * Extracts numeric portion from an ID string
 * Example: "INV-001" -> "001"
 *
 * @param id - The ID string
 * @returns Numeric portion or original string if no match
 */
export function extractNumericID(id: string): string {
  const match = id.match(/\d+/);
  return match ? match[0] : id;
}
