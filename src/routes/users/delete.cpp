#include <http/routes.hpp>

#include "../../models/user.hpp"

WFX_POST("/api/users/delete", [](auto req, auto res) {

    std::string body(req.Body());

    int id =
        std::stoi(body);

    auto it =
        users.find(id);

    if (it == users.end()) {

        res.Status(404);

        res.SendText(
            "User Not Found"
        );

        return;
    }

    users.erase(it);

    res.SendText(
        "User Deleted"
    );

});