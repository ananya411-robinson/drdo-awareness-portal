#pragma once

#include <string>
#include <unordered_map>

struct User {

    int id;

    std::string name;

    std::string email;

};

inline std::unordered_map<
    int,
    User
> users;

inline int nextUserId = 1;