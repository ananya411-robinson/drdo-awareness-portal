#include <http/middleware.hpp>

WFX_MIDDLEWARE("SecurityHeadersMiddleware", [](auto req, auto res) {

    res.Header(
        "X-Frame-Options",
        "DENY"
    );

    res.Header(
        "X-Content-Type-Options",
        "nosniff"
    );

    res.Header(
        "Referrer-Policy",
        "no-referrer"
    );

    res.Header(
        "X-Frame-Options",
        "DENY"
    );

        res.Header(
        "X-Content-Type-Options",
        "nosniff"
    );

    res.Header(
        "Referrer-Policy",
        "strict-origin-when-cross-origin"
    );

    res.Header(
        "Permissions-Policy",
        "geolocation=(), microphone=(), camera=()"
    );

    return WFX::Shared::MiddlewareAction::CONTINUE;

});