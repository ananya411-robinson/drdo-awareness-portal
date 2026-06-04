#pragma once

#include <string>
#include <vector>

struct UserRecord {

    int id;

    std::string name;

    std::string status;

    int score;

};

inline std::vector<UserRecord> USERS = {

    {1, "Ananya", "online", 95},
    {2, "Rohit", "offline", 81},
    {3, "Priya", "busy", 74},
    {4, "Amit", "online", 88},
    {5, "Neha", "offline", 67},
    {6, "Karan", "online", 91},
    {7, "Simran", "busy", 72},
    {8, "Arjun", "online", 84},
    {9, "Meera", "offline", 77},
    {10, "Vikram", "online", 93},
    {11, "Pooja", "busy", 69},
    {12, "Rahul", "online", 86}

};