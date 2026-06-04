#include "../utils/safe_routes.hpp"

#include <stdexcept>

SAFE_GET("/test/send-crash", {

    /*
        THROW BEFORE ANY RESPONSE WORK
    */

    throw std::runtime_error("Intentional crash");

});