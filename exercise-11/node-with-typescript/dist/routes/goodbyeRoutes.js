"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const goodbyeController_1 = require("../controllers/goodbyeController");
const router = (0, express_1.Router)();
router.get("/goodbye", goodbyeController_1.sayGoodbye);
exports.default = router;
