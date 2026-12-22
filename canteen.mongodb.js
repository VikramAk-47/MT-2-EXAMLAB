
db.dishes.insertOne({
    id: 7,
    name: "Veg Sandwich",
    cuisine: "Western",
    category: "Snacks",
    price: 65,
    quantityAvailable: 30
});

db.dishes.find({ category: "Snacks" });

db.dishes.find(
    { price: { $gte: 70, $lte: 110 } },
    { _id: 0, name: 1, price: 1 }
);


db.dishes.find({
    category: { $in: ["Breakfast", "Beverages"] },
    quantityAvailable: { $gt: 0 }
}).sort({ price: 1 });

db.dishes.updateMany(
    { category: "Snacks" },
    { $inc: { price: 10 } }
);

db.dishes.updateOne(
    { id: 3 },
    { $addToSet: { tags: "chef-special" } }
);

db.dishes.bulkWrite([
    {
        insertOne: {
            document: {
                id: 8,
                name: "Fruit Juice",
                cuisine: "Cafe",
                category: "Beverages",
                price: 50,
                quantityAvailable: 20
            }
        }
    },
    {
        updateOne: {
            filter: { id: 5 },
            update: { $inc: { quantityAvailable: -5 } }
        }
    },
    {
        updateOne: {
            filter: { id: 15 },
            update: { $set: { price: 99 } },
            upsert: true
        }
    },
    {
        deleteMany: {
            filter: { quantityAvailable: 0 }
        }
    }
]);
