#include <http/routes.hpp>

WFX_GET("/api/hello", [](auto req, auto res) {

    res.Header(
        "Access-Control-Allow-Origin",
        "*"
    );

    res.SendText(
        "Hello from WFX Backend"
    );
});