"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sayGoodbye = void 0;
const sayGoodbye = (req, res) => {
    const name = req.query.name;
    if (typeof name !== "string" || name.trim() === "") {
        res.status(400).json({
            message: "Name is required and must be a string",
        });
        return;
    }
    res.status(200).json({
        farewell: `Goodbye, ${name}`,
    });
};
exports.sayGoodbye = sayGoodbye;
