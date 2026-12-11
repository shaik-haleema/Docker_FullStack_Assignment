
const express = require("express");

const app = express();
const PORT = 3000;

const BACKEND_URL =
    process.env.BACKEND_URL || "http://localhost:5000";

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send(`
        <h1>To-Do Application</h1>

        <form action="/submit" method="POST">

            <label>Item Name:</label>
            <input type="text" name="itemName" required>
            <br><br>

            <label>Item Description:</label>
            <textarea name="itemDescription" required></textarea>
            <br><br>

            <button type="submit">Submit</button>

        </form>
    `);
});

app.post("/submit", async (req, res) => {
    try {
        const response = await fetch(
            `${BACKEND_URL}/submit`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(req.body)
            }
        );

        const result = await response.json();

        res.send(`
            <h2>${result.message}</h2>
            <p>Item Name: ${result.itemName}</p>
            <p>Item Description: ${result.itemDescription}</p>
            <a href="/">Go Back</a>
        `);

    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to connect to Flask backend.");
    }
});

app.listen(PORT, () => {
    console.log(`Frontend running on port ${PORT}`);
});
