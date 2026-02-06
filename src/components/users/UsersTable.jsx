import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

const USER_DATA = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Customer',
    status: 'Active'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'Admin',
    status: 'Active'
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'Customer',
    status: 'Inactive'
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice@example.com',
    role: 'Customer',
    status: 'Active'
  },
  {
    id: 5,
    name: 'Charlie Wilson',
    email: 'charlie@example.com',
    role: 'Moderator',
    status: 'Active'
  }
];

const UsersTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState(USER_DATA);

  const handleSearch = event => {
    const term = event.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = USER_DATA.filter(
      user =>
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term)
    );
    setFilteredProducts(filtered);
  };

  return (
    <motion.div
      className={parentDivStyles}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className={firstNestedDivStyles}>
        <h2 className={h2Styles}>Users</h2>
        <div className='relative'>
          <input
            type='text'
            placeholder='Search users...'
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
              <th className={thStyles}>Name</th>
              <th className={thStyles}>Email</th>
              <th className={thStyles}>Role</th>
              <th className={thStyles}>Status</th>
              <th className={thStyles}>Actions</th>
            </tr>
          </thead>
          <tbody className={tbodyStyles}>
            {filteredUsers.map(user => {
              return (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <td className={tdStyles}>
                    <div className='flex items-center'>
                      <div className='flex-shrink-0 h-10 w-10'>
                        <div className={userIconDivStyles}>
                          {user.name.charAt(0)}
                        </div>
                      </div>
                      <div className='ml-4'>
                        <div className={userNameStyles}>{user.name}</div>
                      </div>
                    </div>
                  </td>

                  <td className={tdStyles}>
                    <div className='text-sm text-gray-300'>{user.email}</div>
                  </td>
                  <td className={tdStyles}>
                    <span className={userRoleSpanStyles}>{user.role}</span>
                  </td>

                  <td className={tdStyles}>
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.status === 'Active'
                          ? 'bg-green-800 text-green-100'
                          : 'bg-red-800 text-red-100'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className={lastTdStyles}>
                    <button className={editStyles}>Edit</button>
                    <button className={deleteStyles}>Delete</button>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default UsersTable;

const parentDivStyles =
  'bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700';
const firstNestedDivStyles = 'flex justify-between items-center mb-6';
const h2Styles = 'text-lg font-semibold text-gray-100';
const inputStyles =
  'bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500';
const searchStyles = 'absolute left-3 top-2.5 text-gray-400';
const thStyles =
  'px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider';
const tableStyles = 'min-w-full divide-y divide-gray-700';
const tbodyStyles = 'divide-y divide-gray-700';
const tdStyles = 'px-6 py-4 whitespace-nowrap';
const userRoleSpanStyles =
  'px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-800 text-blue-100';
const userIconDivStyles =
  'h-10 w-10 rounded-full bg-gradient-to-r from-purple-400 to-blue-500 flex items-center justify-center text-white font-semibold';
const lastTdStyles = 'px-6 py-4 whitespace-nowrap text-sm text-gray-300';
const editStyles = 'text-indigo-400 hover:text-indigo-300 mr-2';
const deleteStyles = 'text-red-400 hover:text-red-300';
const userNameStyles = 'text-sm font-medium text-gray-100';
