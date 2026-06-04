#include <wfx/http.hpp>
#include <fstream>
#include <sstream>



// 1. Backend APIs
WFX_GET("/api/hello", [](WFX::Request req, WFX::Response res) {
    std::string json = "{\"message\": \"Hello from C++ Backend!\"}";
    res.Header("Content-Type", "application/json").Write(json).Commit();
});

// 2. Static Serving (React Assets)

// 3. React SPA Shell
auto ServeReactApp = [](auto req, auto res) {

    res.SendFile(

        "/home/ananya/mydir/dr-web/public/index.html"
    );

};

WFX_GET("/favicon.svg", [](auto req, auto res) {
    res.SendFile("public/favicon.svg");
});

WFX_GET("/", ServeReactApp);

WFX_GET("/about", ServeReactApp);

WFX_GET("/divisions", ServeReactApp);

WFX_GET("/innovations", ServeReactApp);

WFX_GET("/contact", ServeReactApp);