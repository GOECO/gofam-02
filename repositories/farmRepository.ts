import { Farm, Plot, User } from '../types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Dr. Minh Nguyen',
    email: 'minh.nguyen@gofam.ai',
    role: 'FARM_MANAGER',
    activeFarmId: 'f1',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    phone: '+84 912 345 678',
    balance: 14500000,
    walletAddress: '0x892a7f34be...eF49'
  },
  {
    id: 'u2',
    name: 'Tran Thi Mai',
    email: 'mai.tran@gofam.ai',
    role: 'FARM_MANAGER',
    activeFarmId: 'f2',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    phone: '+84 903 888 999',
    balance: 9200000
  },
  {
    id: 'u3',
    name: 'Pham Minh Tuan',
    email: 'tuan.pham@field.gofam.ai',
    role: 'FARMER',
    activeFarmId: 'f1',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    phone: '+84 988 123 456'
  },
  {
    id: 'u4',
    name: 'Sophia Chen',
    email: 'sophia.c@agricapital.sg',
    role: 'INVESTOR',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    balance: 850000000,
    walletAddress: '0x321a...99aa'
  }
];

export const mockFarms: Farm[] = [
  {
    id: 'f1',
    name: 'Green Valley Smart Farm Alpha',
    location: 'Da Lat, Lam Dong, Vietnam',
    areaHectares: 14.5,
    plotsCount: 6,
    managerName: 'Nguyen Van An',
    status: 'active',
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
    description: 'High-tech hydroponic and greenhouse farming with automated climate control and real-time sensor analytics.',
    establishedYear: 2021
  },
  {
    id: 'f2',
    name: 'Mekong Eco Agro Park',
    location: 'Can Tho, Vietnam',
    areaHectares: 28.0,
    plotsCount: 12,
    managerName: 'Tran Thi Mai',
    status: 'active',
    imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=800&q=80',
    description: 'Organic fruit orchards and clean dragonfruit cultivation with solar-powered precision irrigation.',
    establishedYear: 2019
  },
  {
    id: 'f3',
    name: 'Highland Organic Hub Beta',
    location: 'Gia Lai, Vietnam',
    areaHectares: 9.8,
    plotsCount: 4,
    managerName: 'Le Hoang Nam',
    status: 'maintenance',
    imageUrl: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
    description: 'Specialty Arabica coffee plantation and avocado groves under IoT canopy monitoring.',
    establishedYear: 2022
  }
];

export const mockPlots: Plot[] = [
  {
    id: 'p1',
    farmId: 'f1',
    name: 'Hydroponic Strawberry Zone A',
    cropType: 'Japanese Strawberry (Sachinoka)',
    areaSqM: 2500,
    plantingDate: '2026-07-10',
    expectedHarvestDate: '2026-09-28',
    healthStatus: 'healthy',
    soilMoisture: 72,
    temperature: 23.4,
    humidity: 68,
    phLevel: 6.2,
    npk: { n: 120, p: 65, k: 180 },
    currentStage: 'Fruiting & Ripening',
    lastInspection: '2026-09-03',
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'p2',
    farmId: 'f1',
    name: 'Cherry Tomato Greenhouse B',
    cropType: 'Sweet Chocolate Cherry Tomato',
    areaSqM: 3200,
    plantingDate: '2026-08-01',
    expectedHarvestDate: '2026-10-15',
    healthStatus: 'healthy',
    soilMoisture: 65,
    temperature: 24.8,
    humidity: 62,
    phLevel: 6.5,
    npk: { n: 140, p: 70, k: 190 },
    currentStage: 'Flowering',
    lastInspection: '2026-09-02',
    imageUrl: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'p3',
    farmId: 'f1',
    name: 'Bell Pepper Aeroponics C',
    cropType: 'Dutch Golden Bell Pepper',
    areaSqM: 1800,
    plantingDate: '2026-07-20',
    expectedHarvestDate: '2026-10-01',
    healthStatus: 'warning',
    soilMoisture: 48,
    temperature: 27.2,
    humidity: 78,
    phLevel: 5.8,
    npk: { n: 95, p: 40, k: 130 },
    currentStage: 'Fruit Setting',
    lastInspection: '2026-09-04',
    imageUrl: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'p4',
    farmId: 'f2',
    name: 'Dragon Fruit Orchard Block 1',
    cropType: 'Red Flesh Pitahaya',
    areaSqM: 8000,
    plantingDate: '2025-05-15',
    expectedHarvestDate: '2026-09-20',
    healthStatus: 'healthy',
    soilMoisture: 60,
    temperature: 30.1,
    humidity: 75,
    phLevel: 6.4,
    npk: { n: 110, p: 60, k: 160 },
    currentStage: 'Harvesting',
    lastInspection: '2026-09-01',
    imageUrl: 'https://images.unsplash.com/photo-1527325678964-54921661f888?auto=format&fit=crop&w=600&q=80'
  }
];

class FarmRepository {
  private farms: Farm[] = [...mockFarms];
  private plots: Plot[] = [...mockPlots];
  private users: User[] = [...mockUsers];

  getAllUsers(): User[] {
    return this.users;
  }

  getAllFarms(): Farm[] {
    return this.farms;
  }

  getFarmById(id: string): Farm | undefined {
    return this.farms.find(f => f.id === id);
  }

  getPlotsByFarm(farmId: string): Plot[] {
    return this.plots.filter(p => p.farmId === farmId);
  }

  getAllPlots(): Plot[] {
    return this.plots;
  }

  addPlot(plot: Plot): void {
    this.plots.push(plot);
  }

  updatePlot(id: string, updates: Partial<Plot>): void {
    const idx = this.plots.findIndex(p => p.id === id);
    if (idx !== -1) {
      this.plots[idx] = { ...this.plots[idx], ...updates };
    }
  }
}

export const farmRepository = new FarmRepository();
