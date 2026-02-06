import {
  AIPoweredInsights,
  ChannelPerformance,
  CustomerSegmentation,
  Header,
  OverviewCards,
  ProductPerformance,
  RevenueChart,
  UserRetention
} from '../components';

const AnalyticsPage = () => {
  return (
    <div className={parentDivStyles}>
      <Header title='Analytics Dashboard' />

      <main className={mainStyles}>
        <OverviewCards />
        <RevenueChart />

        <div className={divStyles}>
          <ChannelPerformance />
          <ProductPerformance />
          <UserRetention />
          <CustomerSegmentation />
        </div>

        <AIPoweredInsights />
      </main>
    </div>
  );
};

export default AnalyticsPage;

const parentDivStyles = 'flex-1 overflow-auto relative z-10 bg-gray-900';
const mainStyles = 'max-w-7xl mx-auto py-6 px-4 lg:px-8';
const divStyles = 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8';
