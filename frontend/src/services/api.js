export async function login() {

    const response = await fetch(
        "/api/auth/login",
        {
            method: "POST",
        }
    );

    return response.text();
}

export async function getMe(token) {

    const response = await fetch(
        "/api/auth/me",
        {
            headers: {
                Authorization:
                    `Bearer ${token}`,
            },
        }
    );

    return response.text();
}

export async function logout(token) {

    const response = await fetch(
        "/api/auth/logout",
        {
            method: "POST",

            headers: {
                Authorization:
                    `Bearer ${token}`,
            },
        }
    );

    return response.text();
}

export async function getHelloMessage() {

    const response =
        await fetch("/api/hello");

    return response.text();
}