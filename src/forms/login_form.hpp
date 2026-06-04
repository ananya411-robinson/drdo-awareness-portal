#pragma once

#include <wfx/form.hpp>

namespace Forms {

inline const auto LoginForm =
    WFX::Form::FormSchema{

        "login",

        WFX::Form::Field(
            "username",
            WFX::Form::Text{
                .ascii = true,
                .min = 3,
                .max = 64
            }
        ),

        WFX::Form::Field(
            "password",
            WFX::Form::Text{
                .ascii = true,
                .min = 4,
                .max = 64
            }
        )
    };

}