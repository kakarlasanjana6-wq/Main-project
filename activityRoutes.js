const router = require("express").Router();

const {
  addActivity,
  getActivities,
  updateActivity,
  deleteActivity,
} = require("../controllers/activityController");

router.post("/", addActivity);

router.get("/", getActivities);

router.put("/:id", updateActivity);

router.delete("/:id", deleteActivity);

module.exports = router;