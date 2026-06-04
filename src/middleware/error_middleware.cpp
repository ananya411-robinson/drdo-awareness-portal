#include <http/middleware.hpp>

#include "../utils/json.hpp"

#include <iostream>
#include <exception>

WFX_MIDDLEWARE(

    "ErrorMiddleware",

    [](auto req, auto res) -> WFX::Shared::MiddlewareAction {

        try {

            std::cout << "[ERROR MIDDLEWARE EXECUTED]" << std::endl;
            return WFX::Shared::MiddlewareAction::CONTINUE;

        } catch (const std::exception& ex) {

            std::cerr
                << "[ERROR] Middleware Exception: "
                << ex.what()
                << std::endl;

            res.Status(500);

            res.Header(
                "Content-Type",
                "application/json"
            );

            res.Write(
                Utils::JsonMessage(
                    "Internal Server Error"
                )
            );

            res.Commit();

            return WFX::Shared::MiddlewareAction::BREAK;

        } catch (...) {

            std::cerr
                << "[ERROR] Unknown Middleware Exception"
                << std::endl;

            res.Status(500);

            res.Header(
                "Content-Type",
                "application/json"
            );

            res.Write(
                Utils::JsonMessage(
                    "Internal Server Error"
                )
            );

            res.Commit();

            return WFX::Shared::MiddlewareAction::BREAK;

        }

    }

);