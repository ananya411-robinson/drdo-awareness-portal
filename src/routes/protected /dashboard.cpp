#include <http/routes.hpp>

#include <string>

#include "../../utils/token.hpp"

WFX_GET("/api/me/dashboard", [](auto req, auto res) {

    std::string_view authHeader;

    bool hasHeader =
        req.GetHeader(
            "Authorization",
            authHeader
        );

    if (!hasHeader) {

        res.SendText(
            "Unauthorized"
        );

        return;
    }

    std::string auth(authHeader);

    std::string prefix =
        "Bearer ";

    if (auth.find(prefix) != 0) {

        res.SendText(
            "Invalid token format"
        );

        return;
    }

    std::string token =
        auth.substr(prefix.length());

    if (
        sessions.find(token)
        == sessions.end()
    ) {

        res.SendText(
            "Invalid token"
        );

        return;
    }

    std::string username =
        sessions[token];

    res.SendText(
        std::string("Welcome ")
        + username
    );

});