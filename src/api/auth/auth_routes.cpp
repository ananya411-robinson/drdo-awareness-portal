/*#include <wfx/http.hpp>
#include <string>

//WFX_POST("/api/auth/login", [](WFX::Request req, WFX::Response res) {

    std::string body = std::string(req.Body());

    if (
        body.find("admin@example.com") != std::string::npos &&
        body.find("123456") != std::string::npos
    ) {

        res.SendText(R"({
            "success": true,
            "message": "Login successful"
        })");

        return;
    }

    res.SendText(R"({
        "success": false,
        "message": "Invalid credentials"
    })");

});*/