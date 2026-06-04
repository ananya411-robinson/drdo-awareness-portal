#include <http/routes.hpp>

#include "../services/http_client.hpp"

WFX_GET("/api/quote", [](auto req, auto res) {

    auto data =

        Services::HttpGet(

            "https://jsonplaceholder.typicode.com/todos/1"

        );

    res.SendText(data);

});