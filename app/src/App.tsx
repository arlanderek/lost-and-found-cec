import { useState } from 'react';
import { 
  Home, 
  PlusCircle, 
  FileText, 
  Bell, 
  User, 
  Search, 
  ChevronLeft,
  MessageCircle,
  CheckCircle,
  Clock,
  Upload,
  Facebook,
  Instagram,
  Phone,
  LogOut,
  Menu,
  X,
  Lock,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

type Screen = 'login' | 'home' | 'report-lost' | 'report-found' | 'item-details' | 'my-reports' | 'notifications' | 'profile';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isGuest, setIsGuest] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [loginPromptAction, setLoginPromptAction] = useState('');

  // Handle guest trying to access restricted feature
  const handleGuestAction = (action: string) => {
    if (isGuest) {
      setLoginPromptAction(action);
      setShowLoginPrompt(true);
      return false;
    }
    return true;
  };

  // Desktop Layout Component
  const DesktopLayout = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Login Prompt Dialog */}
      <Dialog open={showLoginPrompt} onOpenChange={setShowLoginPrompt}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lock size={20} className="text-gray-600" />
              Login Required
            </DialogTitle>
            <DialogDescription>
              You need to login or create an account to {loginPromptAction}.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => setShowLoginPrompt(false)}
            >
              Continue Browsing
            </Button>
            <Button 
              className="flex-1 bg-gray-900 hover:bg-gray-800 text-white"
              onClick={() => {
                setShowLoginPrompt(false);
                setIsGuest(false);
                setCurrentScreen('login');
              }}
            >
              Login
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Sidebar Navigation */}
      {currentScreen !== 'login' && (
        <aside 
          className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 flex-shrink-0 transition-all duration-300 flex flex-col`}
        >
          {/* Logo */}
          <div className="h-16 border-b border-gray-200 flex items-center px-4">
            <div className="w-10 h-10 bg-gray-300 rounded-lg flex-shrink-0"></div>
            {sidebarOpen && (
              <span className="ml-3 font-bold text-gray-900">Lost & Found</span>
            )}
          </div>

          {/* Nav Items */}
          <nav className="flex-1 py-4 px-3 space-y-1">
            <NavItem 
              icon={<Home size={20} />} 
              label="Home" 
              active={currentScreen === 'home'}
              onClick={() => setCurrentScreen('home')}
              collapsed={!sidebarOpen}
            />
            {!isGuest && (
              <>
                <NavItem 
                  icon={<PlusCircle size={20} />} 
                  label="Report Lost" 
                  active={currentScreen === 'report-lost'}
                  onClick={() => setCurrentScreen('report-lost')}
                  collapsed={!sidebarOpen}
                />
                <NavItem 
                  icon={<CheckCircle size={20} />} 
                  label="Report Found" 
                  active={currentScreen === 'report-found'}
                  onClick={() => setCurrentScreen('report-found')}
                  collapsed={!sidebarOpen}
                />
                <NavItem 
                  icon={<FileText size={20} />} 
                  label="My Reports" 
                  active={currentScreen === 'my-reports'}
                  onClick={() => setCurrentScreen('my-reports')}
                  collapsed={!sidebarOpen}
                />
                <NavItem 
                  icon={<Bell size={20} />} 
                  label="Notifications" 
                  active={currentScreen === 'notifications'}
                  onClick={() => setCurrentScreen('notifications')}
                  collapsed={!sidebarOpen}
                />
              </>
            )}
            {!isGuest && (
              <NavItem 
                icon={<User size={20} />} 
                label="Profile" 
                active={currentScreen === 'profile'}
                onClick={() => setCurrentScreen('profile')}
                collapsed={!sidebarOpen}
              />
            )}
          </nav>

          {/* Bottom Actions */}
          <div className="border-t border-gray-200 p-3">
            {isGuest ? (
              <button 
                onClick={() => {
                  setIsGuest(false);
                  setCurrentScreen('login');
                }}
                className="w-full flex items-center gap-3 px-3 py-2 bg-gray-900 text-white rounded-lg transition-colors"
              >
                <LogOut size={20} />
                {sidebarOpen && <span className="text-sm">Login / Sign Up</span>}
              </button>
            ) : (
              <>
                <button 
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="w-full flex items-center gap-3 px-3 py-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                  {sidebarOpen && <span className="text-sm">Collapse</span>}
                </button>
                <button 
                  onClick={() => setCurrentScreen('login')}
                  className="w-full flex items-center gap-3 px-3 py-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors mt-1"
                >
                  <LogOut size={20} />
                  {sidebarOpen && <span className="text-sm">Logout</span>}
                </button>
              </>
            )}
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        {currentScreen !== 'login' && (
          <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
            <h1 className="text-xl font-semibold text-gray-900">
              {currentScreen === 'home' && 'Dashboard'}
              {currentScreen === 'report-lost' && 'Report Lost Item'}
              {currentScreen === 'report-found' && 'Report Found Item'}
              {currentScreen === 'item-details' && 'Item Details'}
              {currentScreen === 'my-reports' && 'My Reports'}
              {currentScreen === 'notifications' && 'Notifications'}
              {currentScreen === 'profile' && 'My Profile'}
            </h1>
            <div className="flex items-center gap-4">
              {isGuest ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-500">Browsing as Guest</span>
                  <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center">
                    <Eye size={16} className="text-gray-500" />
                  </div>
                </div>
              ) : (
                <>
                  <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-gray-900 rounded-full"></span>
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gray-200 rounded-full"></div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-medium text-gray-900">Juan Dela Cruz</p>
                      <p className="text-xs text-gray-500">BSIT - 2nd Year</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </header>
        )}

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );

  // Nav Item Component
  const NavItem = ({ 
    icon, 
    label, 
    active, 
    onClick, 
    collapsed 
  }: { 
    icon: React.ReactNode; 
    label: string; 
    active: boolean; 
    onClick: () => void;
    collapsed: boolean;
  }) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
        active 
          ? 'bg-gray-900 text-white' 
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      {icon}
      {!collapsed && <span className="text-sm font-medium">{label}</span>}
    </button>
  );

  // Login Screen
  const LoginScreen = () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="mb-8 text-center">
          <div className="w-20 h-20 bg-gray-300 rounded-2xl mb-6 mx-auto"></div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Campus Lost & Found</h1>
          <p className="text-gray-500 text-sm">Find your lost items or help others</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Email / Student ID</label>
            <Input 
              placeholder="student@school.edu" 
              className="bg-white border-gray-300 h-12"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Password</label>
            <Input 
              type="password" 
              placeholder="••••••••" 
              className="bg-white border-gray-300 h-12"
            />
          </div>
          <Button 
            className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white mt-4"
            onClick={() => {
              setIsGuest(false);
              setCurrentScreen('home');
            }}
          >
            Login
          </Button>
        </div>

        <div className="mt-6 space-y-3">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>
          
          <Button 
            variant="outline"
            className="w-full h-12 border-gray-300 text-gray-700"
            onClick={() => {
              setIsGuest(true);
              setCurrentScreen('home');
            }}
          >
            <Eye size={18} className="mr-2" />
            Continue as Guest
          </Button>
        </div>

        <div className="mt-6 text-center">
          <button className="text-gray-600 text-sm hover:underline">
            Create Account
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">© 2024 Campus Lost & Found</p>
        </div>
      </div>
    </div>
  );

  // Home Dashboard
  const HomeScreen = () => (
    <div className="space-y-6">
      {/* Guest Banner */}
      {isGuest && (
        <div className="bg-gray-100 border border-gray-200 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
              <Eye size={18} className="text-gray-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Browsing as Guest</p>
              <p className="text-sm text-gray-500">Login to report items or contact owners</p>
            </div>
          </div>
          <Button 
            className="bg-gray-900 hover:bg-gray-800 text-white"
            onClick={() => {
              setIsGuest(false);
              setCurrentScreen('login');
            }}
          >
            Login
          </Button>
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input 
              placeholder="Search lost or found items" 
              className="pl-10 bg-white border-gray-300 h-11"
            />
          </div>
          <div className="flex gap-2">
            <button className="h-11 px-6 bg-gray-900 text-white rounded-lg text-sm font-medium">
              All
            </button>
            <button className="h-11 px-6 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
              Lost
            </button>
            <button className="h-11 px-6 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
              Found
            </button>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button 
          onClick={() => {
            if (handleGuestAction('report a lost item')) return;
            setCurrentScreen('report-lost');
          }}
          className="flex-1 h-20 bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center gap-3 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
        >
          <PlusCircle size={24} />
          Report Lost Item
        </button>
        <button 
          onClick={() => {
            if (handleGuestAction('report a found item')) return;
            setCurrentScreen('report-found');
          }}
          className="flex-1 h-20 bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center gap-3 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
        >
          <CheckCircle size={24} />
          Report Found Item
        </button>
      </div>

      {/* Recent Items Grid */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Items</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div 
              key={item}
              onClick={() => setCurrentScreen('item-details')}
              className="bg-white p-4 rounded-xl border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4">
                <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900 truncate">Student ID Card</h3>
                    <span className={`text-xs px-2.5 py-1 rounded-full flex-shrink-0 ${item % 2 === 0 ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-700'}`}>
                      {item % 2 === 0 ? 'Found' : 'Lost'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">BSIT Building, 2nd Floor</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>Mar 15, 2024</span>
                    <span>•</span>
                    <span>Electronics</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Report Lost Item Screen
  const ReportLostScreen = () => (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-8 rounded-xl border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image Upload */}
          <div className="md:col-span-2">
            <div className="bg-gray-50 p-8 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center gap-3 cursor-pointer hover:bg-gray-100 transition-colors">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <Upload size={24} className="text-gray-400" />
              </div>
              <span className="text-sm text-gray-500">Upload item photo</span>
            </div>
          </div>

          {/* Item Name */}
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Item Name</label>
            <Input 
              placeholder="e.g., Student ID Card" 
              className="bg-white border-gray-300 h-11"
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Category</label>
            <div className="relative">
              <select className="w-full bg-white border border-gray-300 rounded-lg h-11 px-3 text-sm appearance-none">
                <option>Select category</option>
                <option>Electronics</option>
                <option>Books</option>
                <option>ID Cards</option>
                <option>Clothing</option>
                <option>Accessories</option>
                <option>Others</option>
              </select>
              <ChevronLeft className="absolute right-3 top-1/2 transform -translate-y-1/2 rotate-[-90deg] text-gray-400" size={16} />
            </div>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600 mb-1.5 block">Description</label>
            <textarea 
              placeholder="Describe the item..."
              className="w-full bg-white border border-gray-300 rounded-lg p-3 text-sm h-28 resize-none"
            />
          </div>

          {/* Date Lost */}
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Date Lost</label>
            <Input 
              type="date" 
              className="bg-white border-gray-300 h-11"
            />
          </div>

          {/* Course/Strand */}
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Course/Strand</label>
            <Input 
              placeholder="e.g., BSIT, BSCS" 
              className="bg-white border-gray-300 h-11"
            />
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Facebook className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input 
                placeholder="Facebook profile" 
                className="pl-10 bg-white border-gray-300 h-11"
              />
            </div>
            <div className="relative">
              <Instagram className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input 
                placeholder="Instagram handle" 
                className="pl-10 bg-white border-gray-300 h-11"
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input 
                placeholder="Contact number" 
                className="pl-10 bg-white border-gray-300 h-11"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <Button 
            variant="outline"
            className="flex-1 h-12 border-gray-300"
            onClick={() => setCurrentScreen('home')}
          >
            Cancel
          </Button>
          <Button className="flex-1 h-12 bg-gray-900 hover:bg-gray-800 text-white">
            Submit Report
          </Button>
        </div>
      </div>
    </div>
  );

  // Report Found Item Screen
  const ReportFoundScreen = () => (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-8 rounded-xl border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image Upload */}
          <div className="md:col-span-2">
            <div className="bg-gray-50 p-8 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center gap-3 cursor-pointer hover:bg-gray-100 transition-colors">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <Upload size={24} className="text-gray-400" />
              </div>
              <span className="text-sm text-gray-500">Upload item photo</span>
            </div>
          </div>

          {/* Item Name */}
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Item Name</label>
            <Input 
              placeholder="e.g., Student ID Card" 
              className="bg-white border-gray-300 h-11"
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Category</label>
            <div className="relative">
              <select className="w-full bg-white border border-gray-300 rounded-lg h-11 px-3 text-sm appearance-none">
                <option>Select category</option>
                <option>Electronics</option>
                <option>Books</option>
                <option>ID Cards</option>
                <option>Clothing</option>
                <option>Accessories</option>
                <option>Others</option>
              </select>
              <ChevronLeft className="absolute right-3 top-1/2 transform -translate-y-1/2 rotate-[-90deg] text-gray-400" size={16} />
            </div>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600 mb-1.5 block">Description</label>
            <textarea 
              placeholder="Describe the item..."
              className="w-full bg-white border border-gray-300 rounded-lg p-3 text-sm h-28 resize-none"
            />
          </div>

          {/* Date Found */}
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Date Found</label>
            <Input 
              type="date" 
              className="bg-white border-gray-300 h-11"
            />
          </div>

          {/* Location Found */}
          <div>
            <label className="text-sm text-gray-600 mb-1.5 block">Where Found</label>
            <Input 
              placeholder="e.g., Library, 2nd Floor" 
              className="bg-white border-gray-300 h-11"
            />
          </div>

          {/* Storage Location */}
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600 mb-1.5 block">Where Item is Currently Stored</label>
            <Input 
              placeholder="e.g., Student Council Office" 
              className="bg-white border-gray-300 h-11"
            />
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Facebook className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input 
                placeholder="Facebook profile" 
                className="pl-10 bg-white border-gray-300 h-11"
              />
            </div>
            <div className="relative">
              <Instagram className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input 
                placeholder="Instagram handle" 
                className="pl-10 bg-white border-gray-300 h-11"
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input 
                placeholder="Contact number" 
                className="pl-10 bg-white border-gray-300 h-11"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <Button 
            variant="outline"
            className="flex-1 h-12 border-gray-300"
            onClick={() => setCurrentScreen('home')}
          >
            Cancel
          </Button>
          <Button className="flex-1 h-12 bg-gray-900 hover:bg-gray-800 text-white">
            Submit Report
          </Button>
        </div>
      </div>
    </div>
  );

  // Item Details Screen
  const ItemDetailsScreen = () => (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Image */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="w-full h-80 bg-gray-200 rounded-xl"></div>
        </div>

        {/* Details */}
        <div className="space-y-6">
          {/* Item Info */}
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Student ID Card</h2>
              <span className="text-sm px-4 py-1.5 bg-gray-900 text-white rounded-full font-medium">
                Lost
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Lost my student ID card somewhere around the BSIT building. It has my photo and name on it. Please contact me if found.
            </p>
          </div>

          {/* Details Grid */}
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Date</p>
                <p className="font-medium text-gray-900">Mar 15, 2024</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Location</p>
                <p className="font-medium text-gray-900">BSIT Building</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Category</p>
                <p className="font-medium text-gray-900">ID Cards</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Course</p>
                <p className="font-medium text-gray-900">BSIT</p>
              </div>
            </div>
          </div>

          {/* Owner Info */}
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <p className="text-sm text-gray-500 mb-4">Posted by</p>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gray-200 rounded-full"></div>
              <div>
                <p className="font-semibold text-gray-900">Juan Dela Cruz</p>
                <p className="text-sm text-gray-500">2nd Year - BSIT</p>
              </div>
            </div>
          </div>

          {/* Action Button - Different for guests */}
          {isGuest ? (
            <div className="bg-gray-100 border border-gray-200 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <Lock size={18} className="text-gray-500" />
                <span className="font-medium text-gray-900">Login Required</span>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                You need to login to message the owner of this item.
              </p>
              <Button 
                className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white"
                onClick={() => {
                  setIsGuest(false);
                  setCurrentScreen('login');
                }}
              >
                Login to Continue
              </Button>
            </div>
          ) : (
            <Button className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white">
              <MessageCircle size={18} className="mr-2" />
              Message Owner
            </Button>
          )}
        </div>
      </div>
    </div>
  );

  // My Reports Screen
  const MyReportsScreen = () => (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Reports" value="5" />
        <StatCard title="Lost Items" value="3" />
        <StatCard title="Found Items" value="2" />
        <StatCard title="Claimed" value="1" />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="lost" className="w-full">
        <TabsList className="bg-white border border-gray-200 p-1 w-auto">
          <TabsTrigger 
            value="lost" 
            className="px-6 data-[state=active]:bg-gray-900 data-[state=active]:text-white text-gray-600"
          >
            Lost Items
          </TabsTrigger>
          <TabsTrigger 
            value="found"
            className="px-6 data-[state=active]:bg-gray-900 data-[state=active]:text-white text-gray-600"
          >
            Found Items
          </TabsTrigger>
        </TabsList>

        <TabsContent value="lost" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[1, 2].map((item) => (
              <div 
                key={item}
                className="bg-white p-4 rounded-xl border border-gray-200"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-gray-900">Student ID Card</h3>
                      <span className={`text-xs px-2.5 py-1 rounded-full flex items-center gap-1 ${item === 1 ? 'bg-gray-200 text-gray-700' : 'bg-gray-900 text-white'}`}>
                        {item === 1 ? <Clock size={10} /> : <CheckCircle size={10} />}
                        {item === 1 ? 'Pending' : 'Claimed'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-2">BSIT Building, 2nd Floor</p>
                    <p className="text-xs text-gray-400">Mar 15, 2024</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="found" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[1].map((item) => (
              <div 
                key={item}
                className="bg-white p-4 rounded-xl border border-gray-200"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-gray-900">Water Bottle</h3>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-gray-200 text-gray-700 flex items-center gap-1">
                        <Clock size={10} />
                        Pending
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-2">Library, 3rd Floor</p>
                    <p className="text-xs text-gray-400">Mar 14, 2024</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );

  // Stat Card Component
  const StatCard = ({ title, value }: { title: string; value: string }) => (
    <div className="bg-white p-6 rounded-xl border border-gray-200">
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );

  // Notifications Screen
  const NotificationsScreen = () => (
    <div className="max-w-3xl mx-auto space-y-4">
      {[1, 2, 3].map((item) => (
        <div 
          key={item}
          className="bg-white p-5 rounded-xl border border-gray-200 flex gap-4"
        >
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
            {item === 1 ? <MessageCircle size={20} className="text-gray-600" /> :
             item === 2 ? <CheckCircle size={20} className="text-gray-600" /> :
             <Clock size={20} className="text-gray-600" />}
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <p className="font-medium text-gray-900 mb-1">
                {item === 1 ? 'New message about your item' :
                 item === 2 ? 'Item marked as claimed' :
                 'Reminder: Update your report'}
              </p>
              <span className="text-xs text-gray-400">2h ago</span>
            </div>
            <p className="text-sm text-gray-500">
              {item === 1 ? 'Someone sent a message about your lost ID card' :
               item === 2 ? 'Your water bottle report has been claimed' :
               'Your report is still pending for 5 days'}
            </p>
          </div>
        </div>
      ))}
    </div>
  );

  // Profile Screen
  const ProfileScreen = () => (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-8 rounded-xl border border-gray-200">
        {/* Profile Header */}
        <div className="flex items-center gap-6 mb-8">
          <div className="w-24 h-24 bg-gray-200 rounded-full"></div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Juan Dela Cruz</h2>
            <p className="text-gray-500">BSIT - 2nd Year</p>
            <p className="text-sm text-gray-400 mt-1">student@school.edu</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b border-gray-200">
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">3</p>
            <p className="text-sm text-gray-500">Lost Items</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">2</p>
            <p className="text-sm text-gray-500">Found Items</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">5</p>
            <p className="text-sm text-gray-500">Claims</p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-2">
          {['Edit Profile', 'Change Password', 'My Reports', 'Help & Support'].map((item) => (
            <button 
              key={item}
              onClick={() => {
                if (item === 'My Reports') setCurrentScreen('my-reports');
              }}
              className="w-full bg-gray-50 p-4 rounded-lg flex justify-between items-center text-left hover:bg-gray-100 transition-colors"
            >
              <span className="font-medium text-gray-900">{item}</span>
              <ChevronLeft size={18} className="text-gray-400 rotate-180" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <DesktopLayout>
      {currentScreen === 'login' && <LoginScreen />}
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'report-lost' && <ReportLostScreen />}
      {currentScreen === 'report-found' && <ReportFoundScreen />}
      {currentScreen === 'item-details' && <ItemDetailsScreen />}
      {currentScreen === 'my-reports' && <MyReportsScreen />}
      {currentScreen === 'notifications' && <NotificationsScreen />}
      {currentScreen === 'profile' && <ProfileScreen />}
    </DesktopLayout>
  );
}

export default App;
