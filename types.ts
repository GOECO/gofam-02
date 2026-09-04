export enum AppView {
  SPLASH = 'SPLASH',
  ONBOARDING = 'ONBOARDING',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  FARM_MANAGEMENT = 'FARM_MANAGEMENT',
  PLOT_MANAGEMENT = 'PLOT_MANAGEMENT',
  ADD_PLOT = 'ADD_PLOT',
  AREA_DETAIL = 'AREA_DETAIL',
  PROFILE = 'PROFILE',
  CROPS = 'CROPS',
  NOTIFICATIONS = 'NOTIFICATIONS',
  AI_ASSISTANT = 'AI_ASSISTANT',
  AI_DIAGNOSIS = 'AI_DIAGNOSIS',
  AI_LIVE_CAMERA = 'AI_LIVE_CAMERA',
  AI_CAMERA_HISTORY = 'AI_CAMERA_HISTORY',
  AI_CAMERA_DETAIL = 'AI_CAMERA_DETAIL',
  INVESTMENT = 'INVESTMENT',
  FARM_LOG = 'FARM_LOG',
  WALLET = 'WALLET',
  NFT_GALLERY = 'NFT_GALLERY',
  ATTENDANCE = 'ATTENDANCE',
  TASKS = 'TASKS',
  REPORTS = 'REPORTS',
  WAREHOUSE = 'WAREHOUSE',
  ASSETS = 'ASSETS',
  MARKETPLACE = 'MARKETPLACE',
  CART = 'CART',
  CHECKOUT = 'CHECKOUT',
  ORDER_HISTORY = 'ORDER_HISTORY',
  ADOPTION = 'ADOPTION',
  PUBLIC_TRACEABILITY = 'PUBLIC_TRACEABILITY',
  ADMIN = 'ADMIN',
  SYSTEM_BLUEPRINT = 'SYSTEM_BLUEPRINT',
  TEST_RUNNER = 'TEST_RUNNER',
  CLOUD_DASHBOARD = 'CLOUD_DASHBOARD',
  FARM_DASHBOARD = 'FARM_DASHBOARD',
  ESG_ANALYTICS = 'ESG_ANALYTICS',
  AI_INSIGHTS = 'AI_INSIGHTS',
  YIELD_REPORT = 'YIELD_REPORT',
  WORKER_MANAGEMENT = 'WORKER_MANAGEMENT',
  FORUM = 'FORUM',
  VR_TOUR = 'VR_TOUR'
}

export type UserRole = 'ADMIN' | 'FARM_MANAGER' | 'FARMER' | 'INVESTOR' | 'CONSUMER' | 'AGRONOMIST';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  activeFarmId?: string;
  avatar?: string;
  phone?: string;
  balance?: number;
  walletAddress?: string;
}

export interface Farm {
  id: string;
  name: string;
  location: string;
  areaHectares: number;
  plotsCount: number;
  managerName: string;
  status: 'active' | 'maintenance';
  imageUrl: string;
  coordinates?: { lat: number; lng: number };
  description?: string;
  establishedYear?: number;
}

export interface Plot {
  id: string;
  farmId: string;
  name: string;
  cropType: string;
  areaSqM: number;
  plantingDate: string;
  expectedHarvestDate: string;
  healthStatus: 'healthy' | 'warning' | 'critical';
  soilMoisture: number;
  temperature: number;
  humidity: number;
  phLevel: number;
  npk: { n: number; p: number; k: number };
  currentStage: string;
  lastInspection: string;
  imageUrl?: string;
}

export interface AIDiagnosisRecord {
  id: string;
  date: string;
  plantName: string;
  diseaseName: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high';
  imageUrl: string;
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
  notes?: string;
  status: 'confirmed' | 'suspected' | 'resolved';
}

export interface MarketItem {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  stockQuantity: number;
  seller: string;
  farmId?: string;
  imageUrl: string;
  description: string;
  badge?: string;
  organicCert?: string;
  harvestDate?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  seller: string;
  farmId?: string;
}

export interface NFTItem {
  id: string;
  tokenId: string;
  title: string;
  cropType: string;
  farmName: string;
  harvestYear: number;
  estimatedYieldKg: number;
  priceTokens: number;
  currentRoi: number;
  expectedRoi: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  imageUrl: string;
  ownerAddress: string;
  mintedDate: string;
  certificateId: string;
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'todo' | 'in_progress' | 'completed';
  assignee: string;
  dueDate: string;
  plotId?: string;
  farmId: string;
}

export interface WarehouseItem {
  id: string;
  name: string;
  category: 'Seeds' | 'Fertilizer' | 'Pesticide' | 'Equipment' | 'Harvested';
  quantity: number;
  unit: string;
  minThreshold: number;
  expiryDate?: string;
  location: string;
  lastUpdated: string;
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  farmId: string;
  phone: string;
  status: 'on_duty' | 'off_duty' | 'leave';
  checkInTime?: string;
  tasksCount: number;
  performanceRating: number;
  avatar: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
  shippingAddress: string;
  paymentMethod: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'alert' | 'info' | 'success' | 'task';
  timestamp: string;
  read: boolean;
  actionLink?: string;
}

export interface FarmLog {
  id: string;
  farmId: string;
  plotId?: string;
  author: string;
  action: string;
  category: 'Irrigation' | 'Fertilization' | 'Pest Control' | 'Harvest' | 'Maintenance' | 'Inspection';
  timestamp: string;
  notes: string;
  weatherCondition: string;
}
