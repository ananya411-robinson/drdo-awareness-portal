#include <wfx/http.hpp>

#include "../../utils/token.hpp"

WFX_POST("/api/auth/logout", [](auto req, auto res) {

    std::string_view authHeader;

    bool found =
        req.GetHeader(
            "Authorization",
            authHeader
        );

    if (!found) {

        res.Status(401);

        res.SendText(
            "Authorization Missing"
        );

        return;
    }

    std::string header =
        std::string(authHeader);

    if (header.find("Bearer ") != 0) {

        res.Status(401);

        res.SendText(
            "Invalid Token Format"
        );

        return;
    }

    std::string token =
        header.substr(7);

    sessions.erase(token);

    res.SendText(
        "Logged Out Successfully"
    );
});