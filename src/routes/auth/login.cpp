#include <wfx/http.hpp>

#include "../../utils/token.hpp"
#include "../../utils/token_generator.hpp"

WFX_POST("/api/auth/login", [](auto req, auto res) {

    std::string body(req.Body());

    bool validUser =
        body.find("ananya") != std::string::npos;

    bool validPass =
        body.find("1234") != std::string::npos;

    if (!validUser || !validPass) {

        res.Status(401);
        res.SendText("Invalid Credentials");
        return;
    }

    std::string token =
        GenerateToken();

    sessions[token] =
        "ananya";

    res.SendText(token);

});