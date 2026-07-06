import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleRegister = async () => {

        const response = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name,
                email,
                password,
            }),
        });

        const data = await response.json();

        setMessage(data.message);

        if (data.message === "Registration Successful") {

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        }

    };

    return (

        <div className="max-w-md mx-auto mt-10">

            <input
                placeholder="Name"
                className="border p-2 w-full mb-4"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                placeholder="Email"
                className="border p-2 w-full mb-4"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                className="border p-2 w-full mb-4"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                onClick={handleRegister}
                className="bg-green-600 text-white px-4 py-2 rounded"
            >
                Register
            </button>

            {message && (
                <p className="mt-4 text-center text-green-600 font-semibold">
                    {message}
                </p>
            )}

        </div>

    );
}

export default Register;