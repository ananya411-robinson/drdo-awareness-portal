#pragma once

#include <string>

namespace Utils {

    inline std::string JsonSuccess(
        const std::string& message
    ) {

        return
            "{"
            "\"success\": true,"
            "\"message\": \"" + message + "\""
            "}";

    }

    inline std::string JsonError(
        const std::string& error
    ) {

        return
            "{"
            "\"success\": false,"
            "\"error\": \"" + error + "\""
            "}";

    }

}