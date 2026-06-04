#include "auth_services.hpp"

bool ValidateUser(
    const std::string& username,
    const std::string& password
) {

    return (
        username == "admin"
        &&
        password == "123456"
    );

}