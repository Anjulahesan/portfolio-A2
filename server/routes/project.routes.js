import express from "express";
import projectCtrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// router.route("/api/projects").get(projectCtrl.list);  // Get all projects
// router.route("/api/projects").post(projectCtrl.create); // Create a new project
// router.route("/api/projects").delete(projectCtrl.removeAll); // Delete all projects

// router.route("/api/projects/:projectId").get(projectCtrl.read); // get project by id
// router.route("/api/projects/:projectId").put(projectCtrl.update); // update project by id
// router.route("/api/projects/:projectId").delete(projectCtrl.remove); // delete project by id

// ADDED the protected routes

router.route("/api/projects")
  .get(projectCtrl.list)                                              // public read
  .post(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.create); // admin only

router.route("/api/projects/:projectId")
  .get(projectCtrl.read)                                              // public read
  .put(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.update)  // admin only
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.remove); // admin only

router.param("projectId", projectCtrl.projectByID);

export default router;
