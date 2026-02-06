import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart2,
  DollarSign,
  Menu,
  Settings,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Users
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const SIDEBAR_ITEMS = [
  {
    name: 'Overview',
    icon: BarChart2,
    color: '#6366f1',
    href: '/'
  },
  { name: 'Products', icon: ShoppingBag, color: '#8B5CF6', href: '/products' },
  { name: 'Users', icon: Users, color: '#EC4899', href: '/users' },
  { name: 'Sales', icon: DollarSign, color: '#10B981', href: '/sales' },
  { name: 'Orders', icon: ShoppingCart, color: '#F59E0B', href: '/orders' },
  { name: 'Analytics', icon: TrendingUp, color: '#3B82F6', href: '/analytics' },
  { name: 'Settings', icon: Settings, color: '#6EE7B7', href: '/settings' }
];

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <motion.div
      className={`relative z-10 transition-all duration-300 ease-in-out flex-shrink ${isSidebarOpen ? 'w-64' : 'w-20'}`}
      animate={{ width: isSidebarOpen ? 256 : 80 }}
    >
      <div className={firstNestedDivStyles}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className={nestedMotionDivStyles}
        >
          <Menu size={24} />
        </motion.button>
        <nav className={navStyles}>
          {SIDEBAR_ITEMS.map(item => {
            return (
              <Link key={item.href} to={item.href}>
                <motion.div className={linkMotionDivStyles}>
                  <item.icon
                    size={20}
                    style={{ color: item.color, minWidth: '20px' }}
                  />
                  <AnimatePresence>
                    {isSidebarOpen && (
                      <motion.span
                        className='ml-4 whitespace-nowrap'
                        style={{ overflow: 'hidden' }}
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2, delay: 0.3 }}
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </nav>
      </div>
    </motion.div>
  );
};

export default Sidebar;

const firstNestedDivStyles =
  'h-full bg-gray-800 bg-opacity-50 backdrop-blur-sm p-4 flex flex-col border-r border-gray-700';
const nestedMotionDivStyles =
  'p-2 rounded-full hover:bg-gray-700 transition-colors max-w-fit';
const navStyles = 'mt-8 flex-grow';
const linkMotionDivStyles =
  'flex items-center p-4 text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors mb-2';
