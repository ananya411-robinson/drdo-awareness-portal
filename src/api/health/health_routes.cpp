// 1. Fix the paths to point to exactly where these files live in your project.
// If they are in a different folder, use relative paths like "../../router.hpp" 
// or "<wfx/router.hpp>" if you have your include paths configured in your build system.
#include <wfx/http.hpp>

#include "../../services/health_services.hpp"

WFX_GET("/health", [](WFX::Request req, WFX::Response res) {

    res.SendText(
        Services::GetHealthMessage()
    );

});