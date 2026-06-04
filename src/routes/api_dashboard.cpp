#include <http/routes.hpp>
#include <wfx/types.hpp>

WFX_GET("/api/dashboard", [](auto req, auto res) {

    auto json = WFX::RmJson();

    json["users"] = 12U;
    json["online"] = 5U;
    json["offline"] = 4U;
    json["busy"] = 3U;

    json.Write(res);

});
