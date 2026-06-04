#include <http/routes.hpp>

#include "../../utils/token.hpp"

WFX_GET("/api/auth/me", [](auto req, auto res) {

    std::string_view authHeader;

    if (!req.GetHeader("Authorization", authHeader)) {
        res.Status(401);
        res.SendText("Unauthorized");
        return;
    }

    std::string auth(authHeader);

    if (auth.find("Bearer ") != 0) {
        res.Status(401);
        res.SendText("Unauthorized");
        return;
    }

    std::string token =
        auth.substr(7);

    auto it =
        sessions.find(token);

    if (it == sessions.end()) {
        res.Status(401);
        res.SendText("Unauthorized");
        return;
    }

    res.SendText(it->second);
});