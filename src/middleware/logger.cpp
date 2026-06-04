#include <http/middleware.hpp>

#include <iostream>

WFX_MIDDLEWARE(

    "LoggerMiddleware",

    [](auto req, auto res) {

        std::cout
            << "[REQUEST RECEIVED]"
            << std::endl;

        return
            WFX::Shared
            ::MiddlewareAction
            ::CONTINUE;
    }
);