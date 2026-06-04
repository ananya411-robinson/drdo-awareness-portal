#include "http_client.hpp"

#include <curl/curl.h>

namespace {

size_t WriteCallback(
    void* contents,
    size_t size,
    size_t nmemb,
    void* userp
) {
    ((std::string*)userp)->append(
        (char*)contents,
        size * nmemb
    );

    return size * nmemb;
}

}

namespace Services {

std::string HttpGet(const std::string& url)
{
    CURL* curl = curl_easy_init();

    if (!curl) {

        return R"({"error":"curl init failed"})";

    }

    std::string response;

    curl_easy_setopt(
        curl,
        CURLOPT_URL,
        url.c_str()
    );

    curl_easy_setopt(
        curl,
        CURLOPT_WRITEFUNCTION,
        WriteCallback
    );

    curl_easy_setopt(
        curl,
        CURLOPT_WRITEDATA,
        &response
    );

    CURLcode result =
        curl_easy_perform(curl);

    curl_easy_cleanup(curl);

    if (result != CURLE_OK) {

        return std::string(
            R"({"error":")"
        ) + curl_easy_strerror(result) + "\"}";
    }

    return response;
}

}