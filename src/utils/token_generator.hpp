#pragma once

#include <string>
#include <random>

inline std::string GenerateToken() {

    static const char charset[] =
        "abcdefghijklmnopqrstuvwxyz"
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        "0123456789";

    std::string token;

    std::random_device rd;

    std::mt19937 gen(rd());

    std::uniform_int_distribution<> dist(
        0,
        sizeof(charset) - 2
    );

    for (int i = 0; i < 32; i++) {

        token += charset[
            dist(gen)
        ];
    }

    return token;
}