import { Route, Routes } from 'react-router-dom';
import { Sidebar } from './components';
import {
  AnalyticsPage,
  OrdersPage,
  OverviewPage,
  ProductsPage,
  SalesPage,
  SettingsPage,
  UsersPage
} from './pages';

function App() {
  return (
    <div className={parentDivStyles}>
      <div className='fixed inset-0 z-0'>
        <div className={firstNestedDivStyles} />
        <div className='absolute inset-0 backdrop-blur-sm' />
      </div>
      <Sidebar />
      <Routes>
        <Route path='/' element={<OverviewPage />} />
        <Route path='/products' element={<ProductsPage />} />
        <Route path='/users' element={<UsersPage />} />
        <Route path='/sales' element={<SalesPage />} />
        <Route path='/orders' element={<OrdersPage />} />
        <Route path='/analytics' element={<AnalyticsPage />} />
        <Route path='/settings' element={<SettingsPage />} />
      </Routes>
    </div>
  );
}

export default App;

const parentDivStyles =
  'flex h-screen bg-gray-900 text-gray-100 overflow-hidden';
const firstNestedDivStyles =
  'absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 opacity-80';
