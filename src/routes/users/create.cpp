#include <wfx/http.hpp>

#include "../../models/user.hpp"

WFX_POST("/api/users", [](auto req, auto res) {

    std::string body =
        std::string(req.Body());

    std::string name = "Unknown";
    std::string email = "Unknown";

    auto namePos =
        body.find("name=");

    auto emailPos =
        body.find("email=");

    if (namePos != std::string::npos) {

        auto end =
            body.find('&', namePos);

        name =
            body.substr(
                namePos + 5,
                end - (namePos + 5)
            );
    }

    if (emailPos != std::string::npos) {

        email =
            body.substr(
                emailPos + 6
            );
    }

    User user;

    user.id =
        nextUserId++;

    user.name =
        name;

    user.email =
        email;

    users[user.id] =
        user;

    res.SendText(
        "User Created"
    );

});