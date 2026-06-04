#pragma once

#include <string>

namespace Utils {

    inline std::string JsonMessage(

        const std::string& msg

    ) {

        return

            "{ \"message\": \"" +

            msg +

            "\" }";

    }

    inline std::string JsonError(

        const std::string& err

    ) {

        return

            "{ \"error\": \"" +

            err +

            "\" }";

    }

}