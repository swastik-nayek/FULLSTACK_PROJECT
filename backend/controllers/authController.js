import db from "../db.js";

export const register = (req, res) => {
    const { name, email, password } = req.body

    db.query("SELECT * FROM users WHERE email = ?",
        [email],
        (err, result) => {
            if (err) {
                return res.status(500).json(err)
            }
            if (result.length > 0) {
                return res.json({
                    message: "Email already exists"
                })
            }
            db.query("INSERT INTO users(name, email, password) VALUES(?,?,?)",
                [name, email, password],
                (err) => {
                    if (err) {
                        return res.status(500).json(err)
                    }
                    res.json({
                        message: "Registration successful"
                    })
                }
            )
        }
    )
}

export const login = (req, res) => {
    const {email, password} = req.body;

    db.query("SELECT * FROM users WHERE email = ? AND password = ?",
        [email, password],
        (err, result) => {
            if(err) {
                return res.status(500).json(err)
            }
            if(result.length === 0){
                return res.json({
                    message: "Invalid Credentials"
                })
            }
            res.json({
                message: "Login Successful",
                user: result[0]
            })
        }
    )
}