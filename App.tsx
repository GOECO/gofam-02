import React, { useState, useEffect } from 'react';
import { AppView, User, UserRole, CartItem, MarketItem, AIDiagnosisRecord } from './types';
import { authService } from './services/authService';
import { farmRepository } from './repositories/farmRepository';

// Auth Components
import SplashScreen from './components/SplashScreen';
import Onboarding from './components/Onboarding';
import Login from './components/Login';

// Layout & Dashboard
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import PlotManagement from './components/PlotManagement';
import AddPlotScreen from './components/AddPlotScreen';
import AreaDetail from './components/AreaDetail';

// AI & Vision Components
import AICameraUpload from './components/AICameraUpload';
import AICameraHistory from './components/AICameraHistory';
import AICameraDetail from './components/AICameraDetail';
import AILiveCamera from './components/AILiveCamera';
import AIAssistant from './components/AIAssistant';
import AIInsightsDashboard from './components/AIInsightsDashboard';

// Marketplace & E-commerce
import MarketplaceScreen from './components/MarketplaceScreen';
import CartScreen from './components/CartScreen';
import CheckoutScreen from './components/CheckoutScreen';
import OrderHistoryScreen from './components/OrderHistoryScreen';

// Agri-Fintech & Web3
import NFTGallery from './components/NFTGallery';
import WalletScreen from './components/WalletScreen';
import InvestmentScreen from './components/InvestmentScreen';
import AdoptionDashboard from './components/AdoptionDashboard';

// Farm Operations & Management
import FarmManagement from './components/FarmManagement';
import FarmDashboardView from './components/FarmDashboardView';
import CropsList from './components/CropsList';
import FarmLogScreen from './components/FarmLogScreen';
import TaskManagement from './components/TaskManagement';
import WorkerManagement from './components/WorkerManagement';
import AttendanceScreen from './components/AttendanceScreen';
import WarehouseScreen from './components/WarehouseScreen';
import AssetScreen from './components/AssetScreen';
import ReportScreen from './components/ReportScreen';
import YieldReport from './components/YieldReport';
import ESGAnalytics from './components/ESGAnalytics';

// Public & Community & Utilities
import TraceabilityPublicView from './components/TraceabilityPublicView';
import ForumScreen from './components/ForumScreen';
import VRTourScreen from './components/VRTourScreen';
import Profile from './components/Profile';
import NotificationsScreen from './components/NotificationsScreen';
import AdminPanel from './components/AdminPanel';
import SystemBlueprintView from './components/SystemBlueprintView';
import TestRunnerView from './components/TestRunnerView';
import CloudDashboard from './components/CloudDashboard';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.SPLASH);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [viewParams, setViewParams] = useState<any>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<AIDiagnosisRecord | null>(null);

  useEffect(() => {
    // Check dark mode preference
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Check active session
    const sessionUser = authService.getCurrentUser();
    if (sessionUser) {
      setCurrentUser(sessionUser);
    }
  }, []);

  const handleNavigate = (nextView: AppView, params?: any) => {
    setViewParams(params || null);
    setView(nextView);
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setView(AppView.DASHBOARD);
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    setView(AppView.LOGIN);
  };

  const addToCart = (product: MarketItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: `cart_${Date.now()}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          unit: product.unit,
          quantity: 1,
          imageUrl: product.imageUrl,
          seller: product.seller
        }
      ];
    });
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // 1. Initial Splash Screen
  if (view === AppView.SPLASH) {
    return (
      <SplashScreen
        onFinish={() => {
          if (currentUser) {
            setView(AppView.DASHBOARD);
          } else {
            setView(AppView.ONBOARDING);
          }
        }}
      />
    );
  }

  // 2. Onboarding Carousel
  if (view === AppView.ONBOARDING) {
    return <Onboarding onComplete={() => setView(AppView.LOGIN)} />;
  }

  // 3. Login Screen
  if (view === AppView.LOGIN) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // Render Inner View inside Layout shell
  const renderContent = () => {
    switch (view) {
      case AppView.DASHBOARD:
        return (
          <Dashboard
            user={currentUser!}
            onNavigate={handleNavigate}
            cartCount={cartItems.length}
          />
        );

      case AppView.PLOT_MANAGEMENT:
        return (
          <PlotManagement
            farmId={viewParams?.farmId || currentUser?.activeFarmId || 'f1'}
            onSelectPlot={(plot) => handleNavigate(AppView.AREA_DETAIL, { plotId: plot.id })}
            onAddPlot={() => handleNavigate(AppView.ADD_PLOT)}
            onBack={() => setView(AppView.DASHBOARD)}
          />
        );

      case AppView.ADD_PLOT:
        return (
          <AddPlotScreen
            farmId={viewParams?.farmId || currentUser?.activeFarmId || 'f1'}
            onBack={() => setView(AppView.PLOT_MANAGEMENT)}
            onFinish={() => setView(AppView.PLOT_MANAGEMENT)}
          />
        );

      case AppView.AREA_DETAIL: {
        const farmPlots = farmRepository.getPlotsByFarm(currentUser?.activeFarmId || 'f1');
        const targetPlot = farmPlots.find((p) => p.id === viewParams?.plotId) || farmPlots[0];
        return (
          <AreaDetail
            plot={targetPlot}
            onBack={() => setView(AppView.PLOT_MANAGEMENT)}
          />
        );
      }

      case AppView.AI_DIAGNOSIS:
        return (
          <AICameraUpload
            onAnalyzed={(r) => {
              setSelectedRecord(r);
              setView(AppView.AI_CAMERA_DETAIL);
            }}
            onViewHistory={() => setView(AppView.AI_CAMERA_HISTORY)}
            onBack={() => setView(AppView.DASHBOARD)}
          />
        );

      case AppView.AI_CAMERA_HISTORY:
        return (
          <AICameraHistory
            onSelect={(r) => {
              setSelectedRecord(r);
              setView(AppView.AI_CAMERA_DETAIL);
            }}
            onBack={() => setView(AppView.AI_DIAGNOSIS)}
          />
        );

      case AppView.AI_CAMERA_DETAIL:
        return selectedRecord ? (
          <AICameraDetail
            initialRecord={selectedRecord}
            onBack={() => setView(AppView.AI_CAMERA_HISTORY)}
          />
        ) : (
          <AICameraHistory
            onSelect={(r) => {
              setSelectedRecord(r);
              setView(AppView.AI_CAMERA_DETAIL);
            }}
            onBack={() => setView(AppView.AI_DIAGNOSIS)}
          />
        );

      case AppView.AI_LIVE_CAMERA:
        return <AILiveCamera />;

      case AppView.AI_ASSISTANT:
        return <AIAssistant />;

      case AppView.AI_INSIGHTS:
        return <AIInsightsDashboard onBack={() => setView(AppView.DASHBOARD)} />;

      case AppView.MARKETPLACE:
        return (
          <MarketplaceScreen
            onNavigate={handleNavigate}
            onAddToCart={addToCart}
            cartCount={cartItems.length}
          />
        );

      case AppView.CART:
        return (
          <CartScreen
            items={cartItems}
            onUpdateQty={updateCartQty}
            onNavigate={handleNavigate}
            onClearCart={clearCart}
          />
        );

      case AppView.CHECKOUT:
        return (
          <CheckoutScreen
            items={cartItems}
            onOrderCompleted={() => {
              clearCart();
              setView(AppView.ORDER_HISTORY);
            }}
            onBack={() => setView(AppView.CART)}
          />
        );

      case AppView.ORDER_HISTORY:
        return <OrderHistoryScreen onBack={() => setView(AppView.MARKETPLACE)} />;

      case AppView.NFT_GALLERY:
        return <NFTGallery onBack={() => setView(AppView.DASHBOARD)} />;

      case AppView.WALLET:
        return <WalletScreen onNavigateToNFTs={() => setView(AppView.NFT_GALLERY)} />;

      case AppView.INVESTMENT:
        return <InvestmentScreen />;

      case AppView.ADOPTION:
        return <AdoptionDashboard />;

      case AppView.FARM_MANAGEMENT:
        return <FarmManagement user={currentUser!} onNavigate={handleNavigate} />;

      case AppView.FARM_DASHBOARD:
        return <FarmDashboardView />;

      case AppView.CROPS:
        return <CropsList />;

      case AppView.FARM_LOG:
        return <FarmLogScreen />;

      case AppView.TASKS:
        return <TaskManagement />;

      case AppView.WORKER_MANAGEMENT:
        return <WorkerManagement onBack={() => setView(AppView.DASHBOARD)} />;

      case AppView.ATTENDANCE:
        return <AttendanceScreen />;

      case AppView.WAREHOUSE:
        return <WarehouseScreen />;

      case AppView.ASSETS:
        return <AssetScreen />;

      case AppView.REPORTS:
        return <ReportScreen />;

      case AppView.YIELD_REPORT:
        return <YieldReport />;

      case AppView.ESG_ANALYTICS:
        return <ESGAnalytics onBack={() => setView(AppView.DASHBOARD)} />;

      case AppView.PUBLIC_TRACEABILITY:
        return <TraceabilityPublicView />;

      case AppView.FORUM:
        return <ForumScreen onBack={() => setView(AppView.DASHBOARD)} />;

      case AppView.VR_TOUR:
        return <VRTourScreen onBack={() => setView(AppView.DASHBOARD)} />;

      case AppView.PROFILE:
        return (
          <Profile
            user={currentUser!}
            onUpdate={(u) => {
              setCurrentUser(u);
              authService.saveSession(u);
            }}
            onBack={() => setView(AppView.DASHBOARD)}
          />
        );

      case AppView.NOTIFICATIONS:
        return <NotificationsScreen />;

      case AppView.ADMIN:
        return <AdminPanel />;

      case AppView.SYSTEM_BLUEPRINT:
        return <SystemBlueprintView />;

      case AppView.TEST_RUNNER:
        return <TestRunnerView />;

      case AppView.CLOUD_DASHBOARD:
        return <CloudDashboard />;

      default:
        return (
          <Dashboard
            user={currentUser!}
            onNavigate={handleNavigate}
            cartCount={cartItems.length}
          />
        );
    }
  };

  return (
    <Layout
      currentView={view}
      onNavigate={handleNavigate}
      user={currentUser!}
      cartCount={cartItems.length}
      onLogout={handleLogout}
      isDarkMode={isDarkMode}
      onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
