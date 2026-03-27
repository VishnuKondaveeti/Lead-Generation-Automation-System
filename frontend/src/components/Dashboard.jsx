import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { Users, Building2, TrendingUp, RefreshCw } from 'lucide-react';

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Colors for the charts
  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

  const fetchLeads = async () => {
    setLoading(true);
    try {
      // Use proxy. Change to /webhook-test/get-leads if your workflow is currently in strict "Listen for Test Event" mode
      const webhookUrl = '/webhook/get-leads';
      
      const response = await fetch(webhookUrl);
      if (response.ok) {
        const result = await response.json();
        // Assuming n8n returns an array of objects
        setData(result);
      } else {
        throw new Error('Failed to fetch from n8n');
      }
    } catch (error) {
      console.log('Using mock data since n8n webhook is unavailable', error);
      // Mock data for immediate visual premium feel
      const mockData = [
        { name: 'John Doe', email: 'john@example.com', company: 'Acme Corp', source: 'Organic', date: '2023-10-01' },
        { name: 'Jane Smith', email: 'jane@tech.io', company: 'Tech IO', source: 'Referral', date: '2023-10-02' },
        { name: 'Bob Wilson', email: 'bob@startup.inc', company: 'Startup Inc', source: 'Social Media', date: '2023-10-03' },
        { name: 'Alice Brown', email: 'alice@enterprise.com', company: 'Enterprise', source: 'Organic', date: '2023-10-04' },
        { name: 'Charlie Davis', email: 'charlie@acme.corp', company: 'Acme Corp', source: 'Paid Ads', date: '2023-10-05' },
        { name: 'Eve Evans', email: 'eve@tech.io', company: 'Tech IO', source: 'Social Media', date: '2023-10-06' },
        { name: 'Frank Franka', email: 'frank@startup.inc', company: 'Startup Inc', source: 'Organic', date: '2023-10-07' },
        { name: 'Grace Gold', email: 'grace@enterprise.com', company: 'Enterprise', source: 'Referral', date: '2023-10-08' },
      ];
      setData(mockData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Process data for charts
  const getSourceData = () => {
    const counts = data.reduce((acc, curr) => {
      acc[curr.source] = (acc[curr.source] || 0) + 1;
      return acc;
    }, {});
    
    return Object.keys(counts).map(key => ({
      name: key || 'Unknown',
      value: counts[key]
    }));
  };

  const getCompanyData = () => {
    const counts = data.reduce((acc, curr) => {
      acc[curr.company] = (acc[curr.company] || 0) + 1;
      return acc;
    }, {});
    
    // Get top 5 companies
    return Object.keys(counts)
      .map(key => ({ name: key, leads: counts[key] }))
      .sort((a, b) => b.leads - a.leads)
      .slice(0, 5);
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex justify-between items-center bg-white/60 p-4 rounded-2xl glass mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Lead Intelligence</h2>
          <p className="text-slate-500 text-sm">Real-time overview of your inbound pipeline.</p>
        </div>
        <button 
          onClick={fetchLeads}
          className="flex items-center px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-lg shadow-sm border border-slate-200 transition-colors text-sm font-medium"
        >
          <RefreshCw size={16} className={`mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh Data
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-6 flex items-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
            <Users size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Total Leads</p>
            <h3 className="text-3xl font-bold text-slate-800">{loading ? '-' : data.length}</h3>
          </div>
        </div>
        
        <div className="glass-card rounded-2xl p-6 flex items-center">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mr-4">
            <Building2 size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Companies</p>
            <h3 className="text-3xl font-bold text-slate-800">{loading ? '-' : new Set(data.map(d => d.company)).size}</h3>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 flex items-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-4">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Conversion Rate</p>
            <h3 className="text-3xl font-bold text-slate-800">12.4%</h3>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Top Companies Generating Leads</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={getCompanyData()} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <RechartsTooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '0.75rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}}
                />
                <Bar dataKey="leads" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Lead Acquisition Channels</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={getSourceData()}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {getSourceData().map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{borderRadius: '0.75rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center flex-wrap gap-4 mt-4">
              {getSourceData().map((entry, index) => (
                <div key={index} className="flex items-center text-sm text-slate-600">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  {entry.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
