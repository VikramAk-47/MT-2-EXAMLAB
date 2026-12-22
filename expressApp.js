
import express from "express";

const app = express();
const PORT = 5000;

app.use(express.json());

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

let dishes = [
    {
        id: 1,
        name: "Veg Burger",
        cuisine: "Western",
        category: "Snacks",
        price: 90,
        quantityAvailable: 20
    },
    {
        id: 2,
        name: "Paneer Wrap",
        cuisine: "Indian",
        category: "Snacks",
        price: 120,
        quantityAvailable: 0
    },
    {
        id: 3,
        name: "Masala Dosa",
        cuisine: "South Indian",
        category: "Breakfast",
        price: 80,
        quantityAvailable: 15
    }
];

app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to College Canteen</h1>");
});

app.get("/timings", (req, res) => {
    res.send(`
        <h1>College Canteen</h1>
        <h2>Serving Hours: 8 AM to 6 PM</h2>
    `);
});


app.get("/dishes", (req, res) => {
    const category = req.query.category;

    if (category) {
        return res.json(
            dishes.filter(d => d.category === category)
        );
    }

    res.status(200).json(dishes);
});

app.get("/dishes/:id", (req, res) => {
    const dish = dishes.find(
        d => d.id === Number(req.params.id)
    );

    if (!dish) {
        return res.status(404).json({
            message: "Dish not found"
        });
    }

    res.json(dish);
});


app.post("/dishes", (req, res) => {
    const { id, name, cuisine, category, price, quantityAvailable } = req.body;

    if (
        id === undefined || !name || !cuisine ||
        !category || price === undefined ||
        quantityAvailable === undefined
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (typeof price !== "number" || price <= 0) {
        return res.status(400).json({
            message: "Price must be a positive number"
        });
    }

    if (dishes.some(d => d.id === Number(id))) {
        return res.status(409).json({
            message: "Dish ID already exists"
        });
    }

    const newDish = {
        id: Number(id),
        name,
        cuisine,
        category,
        price,
        quantityAvailable
    };

    dishes.push(newDish);

    res.status(201).json({
        message: "Dish added successfully",
        dish: newDish
    });
});


app.put("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = dishes.findIndex(d => d.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Dish not found"
        });
    }

    const { id: ignoredId, ...updates } = req.body;

    dishes[index] = {
        ...dishes[index],
        ...updates,
        id
    };

    res.status(200).json({
        message: "Dish updated successfully",
        dish: dishes[index]
    });
});


app.delete("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = dishes.findIndex(d => d.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Dish not found"
        });
    }

    const deletedDish = dishes.splice(index, 1);

    res.status(200).json({
        message: "Dish deleted successfully",
        dish: deletedDish[0]
    });
});


app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});


app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            message: "Invalid JSON"
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
});


app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
