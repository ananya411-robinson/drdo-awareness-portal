#include <http/middleware.hpp>

#include "../utils/token.hpp"

WFX_MIDDLEWARE(

    "AuthMiddleware",

    [](auto req, auto res) {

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

            return
                WFX::Shared
                ::MiddlewareAction
                ::BREAK;
        }

        std::string header =
            std::string(authHeader);

        if (header.find("Bearer ") != 0) {

            res.Status(401);

            res.SendText(
                "Invalid Token Format"
            );

            return
                WFX::Shared
                ::MiddlewareAction
                ::BREAK;
        }

        std::string token =
            header.substr(7);

        if (
            sessions.find(token)
            ==
            sessions.end()
        ) {

            res.Status(401);

            res.SendText(
                "Invalid Token"
            );

            return
                WFX::Shared
                ::MiddlewareAction
                ::BREAK;
        }

        req.SetContext(
            "user",
            sessions[token]
        );

        return
            WFX::Shared
            ::MiddlewareAction
            ::CONTINUE;
    }
);