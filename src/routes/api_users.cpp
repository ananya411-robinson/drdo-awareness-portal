#include <http/routes.hpp>
#include <wfx/types.hpp>

#include "../data/mock_data.hpp"

#include <string>

WFX_GET("/api/users", [](auto req, auto res) {

    int page = 1;

    int limit = 5;

    /*
        Convert path into std::string
    */

    std::string fullPath(req.Path());

    /*
        Example:
        /api/users?page=2&limit=5
    */

    auto queryPos = fullPath.find('?');

    if (queryPos != std::string::npos) {

        std::string queryString =
            fullPath.substr(queryPos + 1);

        /*
            Split query params manually
        */

        auto pagePos = queryString.find("page=");

        if (pagePos != std::string::npos) {

            std::string value =
                queryString.substr(pagePos + 5);

            auto amp = value.find('&');

            if (amp != std::string::npos) {

                value = value.substr(0, amp);

            }

            page = std::stoi(value);
        }

        auto limitPos = queryString.find("limit=");

        if (limitPos != std::string::npos) {

            std::string value =
                queryString.substr(limitPos + 6);

            auto amp = value.find('&');

            if (amp != std::string::npos) {

                value = value.substr(0, amp);

            }

            limit = std::stoi(value);
        }
    }

    /*
        Safety guards
    */

    if (page < 1) {

        page = 1;

    }

    if (limit < 1) {

        limit = 5;

    }

    int start = (page - 1) * limit;

    if (start >= static_cast<int>(USERS.size())) {

        res.SendText("[]");

        return;
    }

    int end = start + limit;

    if (end > static_cast<int>(USERS.size())) {

        end = USERS.size();

    }

    auto json = WFX::RmJson();

    auto users = json["users"];

    for (int i = start; i < end; i++) {

        auto userJson = users.PushBack();

        userJson["id"] =

            static_cast<std::uint64_t>(USERS[i].id);

        userJson["name"] =

            USERS[i].name;

        userJson["status"] =

            USERS[i].status;

        userJson["score"] =

            static_cast<std::uint64_t>(USERS[i].score);

    }

    json.Write(res);

});