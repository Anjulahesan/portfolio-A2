import express from "express";
import educationCtrl from "../controllers/education.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// router.route("/api/qualifications").get(educationCtrl.list);  // Get all education records
// router.route("/api/qualifications").post(educationCtrl.create); // Create a new education record
// router.route("/api/qualifications").delete(educationCtrl.removeAll); // Delete all education records

// router.route("/api/qualifications/:qualificationId").get(educationCtrl.read); // get education record by id
// router.route("/api/qualifications/:qualificationId").put(educationCtrl.update); // update education record by id
// router.route("/api/qualifications/:qualificationId").delete(educationCtrl.remove); // delete education record by id

// ---- ADDED the protected routes

router.route("/api/qualifications")
  .get(educationCtrl.list)                                              // public read
  .post(authCtrl.requireSignin, authCtrl.isAdmin, educationCtrl.create); // admin only

router.route("/api/qualifications/:qualificationId")
  .get(educationCtrl.read)                                              // public read
  .put(authCtrl.requireSignin, authCtrl.isAdmin, educationCtrl.update)  // admin only
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, educationCtrl.remove); // admin only

router.param("qualificationId", educationCtrl.educationByID);

export default router;
