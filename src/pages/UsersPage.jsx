import { motion } from 'framer-motion';
import { UserCheck, UserPlus, UsersIcon, UserX } from 'lucide-react';
import {
  Header,
  StatCard,
  UserActivityHeatmap,
  UserDemographicsChart,
  UserGrowthChart,
  UsersTable
} from '../components';

const userStats = {
  totalUsers: 152845,
  newUsersToday: 243,
  activeUsers: 98520,
  churnRate: '2.4%'
};

const UsersPage = () => {
  return (
    <div className={parentDivStyles}>
      <Header title='Users' />
      <main className={mainStyles}>
        {/* STATS */}
        <motion.div
          className={firstMotionDivStyles}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <StatCard
            name='Total Users'
            icon={UsersIcon}
            value={userStats.totalUsers.toLocaleString()}
            color='#6366F1'
          />
          <StatCard
            name='New Users Today'
            icon={UserPlus}
            value={userStats.newUsersToday}
            color='#10B981'
          />
          <StatCard
            name='Active Users'
            icon={UserCheck}
            value={userStats.activeUsers.toLocaleString()}
            color='#F59E0B'
          />
          <StatCard
            name='Churn Rate'
            icon={UserX}
            value={userStats.churnRate}
            color='#EF4444'
          />
        </motion.div>
        <UsersTable />

        {/* USER CHARTS */}
        <div className={chartsDivStyles}>
          <UserGrowthChart />
          <UserActivityHeatmap />
          <UserDemographicsChart />
        </div>
      </main>
    </div>
  );
};

export default UsersPage;

const parentDivStyles = 'flex-1 overflow-auto relative z-10';
const firstMotionDivStyles =
  'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8';
const mainStyles = 'max-w-7xl mx-auto py-6 px-4 lg:px-8';
const chartsDivStyles = 'grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8';
