#include <http/routes.hpp>

#include <async/builtins.hpp>

#include <wfx/types.hpp>

#include <cstdlib>

WFX_GET("/api/stats", [](auto req, auto res)
    -> WFX::Async::Task<void>
{

    co_await WFX::Async::SleepFor(2000);

    std::uint64_t totalUsers =
        static_cast<std::uint64_t>(100 + (std::rand() % 50));

    std::uint64_t onlineUsers =
        static_cast<std::uint64_t>(20 + (std::rand() % 30));

    std::uint64_t sales =
        static_cast<std::uint64_t>(500 + (std::rand() % 500));

    auto json = WFX::RmJson();

    json["users"] = totalUsers;
    json["online"] = onlineUsers;
    json["sales"] = sales;
    json["status"] = "healthy";

    json.Write(res);

});