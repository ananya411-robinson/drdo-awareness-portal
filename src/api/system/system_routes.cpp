#include <wfx/http.hpp>

#include "../../utils/json.hpp"

WFX_GET("/api/system/ping", [](WFX::Request req, WFX::Response res) {

    res.SendText(
        Utils::JsonMessage("pong")
    );

});