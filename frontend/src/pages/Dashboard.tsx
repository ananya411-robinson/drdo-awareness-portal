import React, { useState, useEffect } from 'react';

// Interfaces for our WFX JSON responses
interface DashboardStats {
  active_connections: number;
  cpu_usage_percent: number;
  system_status: string;
}

interface SearchResponse {
  data: Array<{ id: number; name: string; status: string }>;
  meta: { current_page: number; total_pages: number; total_results: number };
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [searchQuery, setSearchQuery] = useState('Server');
  const [page, setPage] = useState(1);
  const [searchResults, setSearchResults] = useState<SearchResponse | null>(null);

  // --- Real-Time Polling Effect ---
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/dashboard/stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      }
    };

    // Initial fetch
    fetchStats();

    // Poll every 3 seconds to create a real-time feel
    const intervalId = setInterval(fetchStats, 3000);
    
    // Cleanup interval on unmount
    return () => clearInterval(intervalId);
  }, []);

  // --- Search & Pagination Effect ---
  useEffect(() => {
    const fetchSearchData = async () => {
      if (!searchQuery.trim()) return;
      try {
        // Matches our WFX route: /api/search/<query:string>/<page:int>
        const res = await fetch(`/api/search/${encodeURIComponent(searchQuery)}/${page}`);
        if (res.ok) {
          const data = await res.json();
          setSearchResults(data);
        }
      } catch (error) {
        console.error("Search failed", error);
      }
    };

    fetchSearchData();
  }, [searchQuery, page]);

  return (
    <div className="p-6 max-w-4xl mx-auto font-sans">
      <h1 className="text-3xl font-bold mb-6">System Dashboard</h1>

      {/* Real-Time Stats Section */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="p-4 bg-blue-100 rounded shadow">
          <h2 className="text-sm text-blue-800">Active Connections</h2>
          <p className="text-2xl font-bold">{stats?.active_connections || '...'}</p>
        </div>
        <div className="p-4 bg-green-100 rounded shadow">
          <h2 className="text-sm text-green-800">CPU Usage</h2>
          <p className="text-2xl font-bold">{stats?.cpu_usage_percent ? `${stats.cpu_usage_percent}%` : '...'}</p>
        </div>
        <div className="p-4 bg-purple-100 rounded shadow">
          <h2 className="text-sm text-purple-800">System Status</h2>
          <p className="text-2xl font-bold">{stats?.system_status || '...'}</p>
        </div>
      </div>

      {/* Search and Pagination Section */}
      <div className="bg-white p-6 rounded shadow border">
        <h2 className="text-xl font-semibold mb-4">Node Directory</h2>
        
        <div className="mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1); // Reset to page 1 on new search
            }}
            placeholder="Search nodes..."
            className="border p-2 rounded w-full"
          />
        </div>

        <ul className="divide-y mb-4">
          {searchResults?.data.map((item) => (
            <li key={item.id} className="py-2 flex justify-between">
              <span>{item.name}</span>
              <span className={`text-sm ${item.status === 'Online' ? 'text-green-600' : 'text-red-600'}`}>
                {item.status}
              </span>
            </li>
          ))}
          {searchResults?.data.length === 0 && <li className="py-2 text-gray-500">No results found.</li>}
        </ul>

        {/* Pagination Controls */}
        {searchResults && searchResults.meta.total_pages > 1 && (
          <div className="flex gap-4 items-center">
            <button 
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm">
              Page {searchResults.meta.current_page} of {searchResults.meta.total_pages}
            </span>
            <button 
              disabled={page === searchResults.meta.total_pages}
              onClick={() => setPage(p => p + 1)}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}