#pragma once

#include <http/request.hpp>
#include <http/response.hpp>

#include <string_view>
#include <stdexcept>


inline auto AuthMiddleware = [](auto req, auto res) {

    std::string_view authHeader;

    if(
        !req.GetHeader(
            "Authorization",
            authHeader
        )
    ) {

        res.Status(401);
        res.SendText("Missing Authorization Header");

        return
            WFX::Shared
            ::MiddlewareAction
            ::BREAK;
    }

    req.SetContext(
        "user",
        std::string("ananya")
    );
    return
        WFX::Shared
        ::MiddlewareAction
        ::CONTINUE;
};
