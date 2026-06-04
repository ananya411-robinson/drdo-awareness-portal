#include <http/routes.hpp>

#include "../middleware/auth_mw.hpp"
#include "../utils/token.hpp"

WFX_GET_EX(

    "/api/auth/me",

    WFX::Http::MakeMiddleware(
        AuthMiddleware
    ),

    [](auto req, auto res) {

        std::string_view authHeader;

        if(
            !req.GetHeader(
                "Authorization",
                authHeader
            )
        ) {

            res.Status(401);
            res.SendText("Missing Authorization Header");
            return;
        }

        std::string token =
            std::string(authHeader)
            .substr(7);

        auto user = sessions.find(token);

        if(user == sessions.end()) {

            res.Status(401);
            res.SendText("Invalid Token");
            return;

        }

        res.SendText(
            std::string("Logged In As: ")
            + user->second
        );

    }
);