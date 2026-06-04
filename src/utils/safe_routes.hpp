#pragma once

#include <http/routes.hpp>
#include "../utils/api_response.hpp"
#include <exception>
#include <iostream>

#define SAFE_GET(path, body) \
WFX_GET(path, [](auto req, auto res) { \
    try { \
        body \
    } \
    catch (...) { \
        /* \
            DO NOT call Status() first \
            SendText internally commits response \
        */ \
        res.Header("Content-Type", "application/json"); \
        res.SendText(Utils::JsonError("Internal Server Error")); \
        return; \
    } \
})

#define SAFE_POST(path, body) \
WFX_POST(path, [](auto req, auto res) { \
    try { \
        body \
    } \
    catch (const std::exception& ex) { \
        res.Header("Content-Type", "application/json"); \
        res.SendText(Utils::JsonError("Internal Server Error")); \
        std::cerr << "[ROUTE ERROR] " << ex.what() << std::endl; \
        return; \
    } \
})
