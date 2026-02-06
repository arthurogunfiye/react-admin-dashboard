import { motion } from 'framer-motion';
import { Eye, Search } from 'lucide-react';
import { useState } from 'react';

const orderData = [
  {
    id: 'ORD001',
    customer: 'John Doe',
    total: 235.4,
    status: 'Delivered',
    date: '2023-07-01'
  },
  {
    id: 'ORD002',
    customer: 'Jane Smith',
    total: 412.0,
    status: 'Processing',
    date: '2023-07-02'
  },
  {
    id: 'ORD003',
    customer: 'Bob Johnson',
    total: 162.5,
    status: 'Shipped',
    date: '2023-07-03'
  },
  {
    id: 'ORD004',
    customer: 'Alice Brown',
    total: 750.2,
    status: 'Pending',
    date: '2023-07-04'
  },
  {
    id: 'ORD005',
    customer: 'Charlie Wilson',
    total: 95.8,
    status: 'Delivered',
    date: '2023-07-05'
  },
  {
    id: 'ORD006',
    customer: 'Eva Martinez',
    total: 310.75,
    status: 'Processing',
    date: '2023-07-06'
  },
  {
    id: 'ORD007',
    customer: 'David Lee',
    total: 528.9,
    status: 'Shipped',
    date: '2023-07-07'
  },
  {
    id: 'ORD008',
    customer: 'Grace Taylor',
    total: 189.6,
    status: 'Delivered',
    date: '2023-07-08'
  }
];

const OrdersTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOrders, setFilteredOrders] = useState(orderData);

  const handleSearch = e => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = orderData.filter(
      order =>
        order.id.toLowerCase().includes(term) ||
        order.customer.toLowerCase().includes(term)
    );
    setFilteredOrders(filtered);
  };

  return (
    <motion.div
      className={parentDivStyles}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className={firstDivStyles}>
        <h2 className={h2Styles}>Order List</h2>
        <div className='relative'>
          <input
            type='text'
            placeholder='Search orders...'
            className={inputStyles}
            value={searchTerm}
            onChange={handleSearch}
          />
          <Search className={searchStyles} size={18} />
        </div>
      </div>

      <div className='overflow-x-auto'>
        <table className={tableStyles}>
          <thead>
            <tr>
              <th className={thStyles}>Order ID</th>
              <th className={thStyles}>Customer</th>
              <th className={thStyles}>Total</th>
              <th className={thStyles}>Status</th>
              <th className={thStyles}>Date</th>
              <th className={thStyles}>Actions</th>
            </tr>
          </thead>

          <tbody className={tbodyStyles}>
            {filteredOrders.map(order => (
              <motion.tr
                key={order.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <td className={td1Styles}>{order.id}</td>
                <td className={td1Styles}>{order.customer}</td>
                <td className={td1Styles}>${order.total.toFixed(2)}</td>
                <td className={td2Styles}>
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      order.status === 'Delivered'
                        ? 'bg-green-100 text-green-800'
                        : order.status === 'Processing'
                          ? 'bg-yellow-100 text-yellow-800'
                          : order.status === 'Shipped'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className={td2Styles}>{order.date}</td>
                <td className={td2Styles}>
                  <button className={btnStyles}>
                    <Eye size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default OrdersTable;

const parentDivStyles =
  'bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700';
const firstDivStyles = 'flex justify-between items-center mb-6';
const h2Styles = 'text-xl font-semibold text-gray-100';
const inputStyles =
  'bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500';
const searchStyles = 'absolute left-3 top-2.5 text-gray-400';
const tableStyles = 'min-w-full divide-y divide-gray-700';
const tbodyStyles = 'divide divide-gray-700';
const thStyles =
  'px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider';
const td1Styles =
  'px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100';
const td2Styles = 'px-6 py-4 whitespace-nowrap text-sm text-gray-300';
const btnStyles = 'text-indigo-400 hover:text-indigo-300 mr-2';
