export interface LocationItem {
  id: string;
  sku: string;
  name: string;
  location: string;
  zone: string;
  aisle: string;
  shelf: string;
  bin: string;
  quantity: number;
  lastUpdated: string;
  distance?: string;
  walkTime?: string;
}

export interface SearchResult {
  item: LocationItem;
  exactMatch: boolean;
  confidence: number;
}

export const mockItems: LocationItem[] = [
  {
    id: "1",
    sku: "IPAD-PRO-128",
    name: "iPad Pro 128GB Space Gray",
    location: "A1-B2-S3-01",
    zone: "Zone A",
    aisle: "A1",
    shelf: "B2",
    bin: "S3-01",
    quantity: 45,
    lastUpdated: "2024-01-15 09:30",
    distance: "45m",
    walkTime: "1 min"
  },
  {
    id: "2",
    sku: "IPHONE-15-BLK",
    name: "iPhone 15 128GB Black",
    location: "A2-C1-S1-05",
    zone: "Zone A",
    aisle: "A2",
    shelf: "C1",
    bin: "S1-05",
    quantity: 12,
    lastUpdated: "2024-01-15 08:15",
    distance: "32m",
    walkTime: "45 sec"
  },
  {
    id: "3",
    sku: "AIRPODS-PRO",
    name: "AirPods Pro (2nd Gen)",
    location: "B1-A3-S2-08",
    zone: "Zone B",
    aisle: "B1",
    shelf: "A3",
    bin: "S2-08",
    quantity: 0,
    lastUpdated: "2024-01-14 16:45",
    distance: "120m",
    walkTime: "3 min"
  }
];
