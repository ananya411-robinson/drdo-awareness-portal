#include <http/middleware.hpp>

WFX_MIDDLEWARE("CorsMiddleware", [](auto req, auto res) {

    res.Header("Access-Control-Allow-Origin", "http://localhost:5173");

    res.Header(
        "Access-Control-Allow-Methods",
        "GET, POST, OPTIONS"
    );

    res.Header(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization"
    );

    return WFX::Shared::MiddlewareAction::CONTINUE;

});