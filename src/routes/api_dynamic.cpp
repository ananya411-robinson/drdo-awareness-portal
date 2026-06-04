#include <http/routes.hpp>
#include <async/builtins.hpp>
#include <nlohmann/json.hpp>
#include <string>
#include <vector>
#include <algorithm>

using Json = nlohmann::json;

// --- Async Dashboard Polling ---
// Using the WFX::Async namespace for the return type
void GetDashboardStats(WFX::Http::Request req, WFX::Http::Response res) {

    Json response_data = {
        {"active_connections", 120},
        {"system_status", "Healthy"}
    };

    res.SendText(response_data.dump());
}

WFX_GET("/api/dashboard/stats", GetDashboardStats)

// --- Search Endpoint ---
void SearchItems(WFX::Http::Request req, WFX::Http::Response res) {
    std::string search_query = "test";
    
    // ... filtering logic ...

    Json final_response = {
        {"status", "success"},
        {"query", search_query}
    };

    // FIX: Use SendText for JSON data
    res.SendText(final_response.dump());
}
WFX_GET("/api/search/<query:string>/<page:int>", SearchItems)