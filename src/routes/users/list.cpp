#include <wfx/http.hpp>

#include "../../models/user.hpp"

WFX_GET("/api/users", [](auto req, auto res) {

    std::string output;

    for (const auto& [id, user] : users) {

        output +=
            std::to_string(user.id)
            + " | "
            + user.name
            + " | "
            + user.email
            + "\n";
    }

    res.SendText(output);

});