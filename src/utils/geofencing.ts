/**
 * Geofencing Utility for Location-Based Clock In/Out
 * Validates if user is within office premises before allowing time tracking
 */

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface OfficeLocation {
  name: string;
  coordinates: LocationCoordinates;
  radiusMeters: number;
}

// Office location configuration
// Update these coordinates with your actual office location
export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    name: "Main Office",
    coordinates: {
      latitude: 40.7128, // Example: New York City
      longitude: -74.0060
    },
    radiusMeters: 200 // 200 meters radius
  },
  // Add more office locations as needed
  // {
  //   name: "Warehouse Branch",
  //   coordinates: {
  //     latitude: 34.0522,
  //     longitude: -118.2437
  //   },
  //   radiusMeters: 150
  // }
];

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param lat1 Latitude of point 1
 * @param lon1 Longitude of point 1
 * @param lat2 Latitude of point 2
 * @param lon2 Longitude of point 2
 * @returns Distance in meters
 */
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const distance = R * c; // Distance in meters
  return distance;
}

/**
 * Check if user is within any configured office location
 * @param userLocation User's current location
 * @returns Object containing validation result and details
 */
export function isWithinOfficeGeofence(userLocation: LocationCoordinates): {
  isWithinGeofence: boolean;
  nearestOffice?: string;
  distance?: number;
  message: string;
} {
  let nearestOffice: OfficeLocation | null = null;
  let minDistance = Infinity;

  // Check against all office locations
  for (const office of OFFICE_LOCATIONS) {
    const distance = calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      office.coordinates.latitude,
      office.coordinates.longitude
    );

    if (distance < minDistance) {
      minDistance = distance;
      nearestOffice = office;
    }

    // If within any office radius, return success
    if (distance <= office.radiusMeters) {
      return {
        isWithinGeofence: true,
        nearestOffice: office.name,
        distance: Math.round(distance),
        message: `You are within ${office.name} (${Math.round(distance)}m away)`
      };
    }
  }

  // Not within any office
  if (nearestOffice) {
    const distanceKm = (minDistance / 1000).toFixed(2);
    return {
      isWithinGeofence: false,
      nearestOffice: nearestOffice.name,
      distance: Math.round(minDistance),
      message: `You are ${distanceKm}km away from ${nearestOffice.name}. Please be within ${nearestOffice.radiusMeters}m to clock in/out.`
    };
  }

  return {
    isWithinGeofence: false,
    message: "Unable to determine your location relative to office."
  };
}

/**
 * Get user's current location using browser Geolocation API
 * @returns Promise with user's coordinates or error
 */
export function getCurrentLocation(): Promise<LocationCoordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            reject(new Error("Location permission denied. Please enable location access."));
            break;
          case error.POSITION_UNAVAILABLE:
            reject(new Error("Location information unavailable."));
            break;
          case error.TIMEOUT:
            reject(new Error("Location request timed out."));
            break;
          default:
            reject(new Error("An unknown error occurred while getting location."));
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });
}

/**
 * Validate location and check if user can clock in/out
 * @returns Promise with validation result
 */
export async function validateLocationForClockInOut(): Promise<{
  isValid: boolean;
  message: string;
  location?: LocationCoordinates;
  nearestOffice?: string;
  distance?: number;
}> {
  try {
    const userLocation = await getCurrentLocation();
    const validation = isWithinOfficeGeofence(userLocation);

    return {
      isValid: validation.isWithinGeofence,
      message: validation.message,
      location: userLocation,
      nearestOffice: validation.nearestOffice,
      distance: validation.distance
    };
  } catch (error) {
    return {
      isValid: false,
      message: error instanceof Error ? error.message : "Failed to get location"
    };
  }
}

/**
 * Check if user can access HRMS module based on location (geofencing)
 * HRMS module is only accessible from within office premises
 * @returns Promise with access validation result
 */
export async function checkHRMSAccess(): Promise<{
  allowed: boolean;
  message: string;
  location?: LocationCoordinates;
  nearestOffice?: string;
  distance?: number;
}> {
  try {
    const userLocation = await getCurrentLocation();
    const validation = isWithinOfficeGeofence(userLocation);

    if (validation.isWithinGeofence) {
      return {
        allowed: true,
        message: `HRMS access granted. You are within ${validation.nearestOffice}.`,
        location: userLocation,
        nearestOffice: validation.nearestOffice,
        distance: validation.distance
      };
    } else {
      const distanceKm = validation.distance
        ? (validation.distance / 1000).toFixed(2)
        : 'unknown';
      return {
        allowed: false,
        message: `HRMS module is only accessible from the office location. You are currently ${distanceKm}km away from ${validation.nearestOffice || 'the office'}.`,
        location: userLocation,
        nearestOffice: validation.nearestOffice,
        distance: validation.distance
      };
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to get location";
    return {
      allowed: false,
      message: `Unable to access HRMS: ${errorMessage}. HRMS requires location services to verify you are at the office.`
    };
  }
}

// Debug mode bypass (set to true to bypass geofencing for testing)
// WARNING: Set to false in production
export const BYPASS_GEOFENCE_FOR_TESTING = true;
