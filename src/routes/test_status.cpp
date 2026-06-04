#include "../utils/safe_routes.hpp"
#include "../utils/api_response.hpp"

SAFE_GET("/test/200", {

    res.Status(200);

    res.Header(
        "Content-Type",
        "application/json"
    );

    res.Write(
        Utils::JsonSuccess(
            "OK"
        )
    );

    res.Commit();

})

SAFE_GET("/test/401", {

    res.Status(401);

    res.Header(
        "Content-Type",
        "application/json"
    );

    res.Write(
        Utils::JsonError(
            "Unauthorized"
        )
    );

    res.Commit();

})

SAFE_GET("/test/500", {

    throw std::runtime_error("Forced crash");

})