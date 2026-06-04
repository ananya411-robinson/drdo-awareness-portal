#include <http/routes.hpp>

#include "../data/mock_data.hpp"

WFX_GET("/test-users", [](auto req, auto res) {

    std::string output;

    for (const auto& user : USERS) {

        output += user.name + "\n";

    }

    res.SendText(output);

});