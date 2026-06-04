#include <http/routes.hpp>
#include <wfx/types.hpp>

#include "../data/mock_data.hpp"

WFX_GET("/api/users/search/<query:string>", [](auto req, auto res) {

    auto seg = req.GetSegment(0);

    auto sv = seg.AsString();

    std::string query(sv.data, sv.length);

    auto json = WFX::RmJson();

    auto results = json["results"];

    for (const auto& user : USERS) {

        if (user.name.find(query) != std::string::npos) {

            auto userJson = results.PushBack();

            userJson["id"] =

                static_cast<std::uint64_t>(user.id);

            userJson["name"] =

                user.name;

            userJson["status"] =

                user.status;

            userJson["score"] =

                static_cast<std::uint64_t>(user.score);

        }

    }

    json.Write(res);

});