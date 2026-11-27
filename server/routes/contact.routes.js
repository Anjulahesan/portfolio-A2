import express from "express";
import contactCtrl from "../controllers/contact.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// router.route("/api/contacts").get(contactCtrl.list);  // Get all contacts
// router.route("/api/contacts").post(contactCtrl.create); // Create a new contact
// router.route("/api/contacts").delete(contactCtrl.removeAll); // Delete all contacts

// router.route("/api/contacts/:contactId").get(contactCtrl.read); // get contact by id
// router.route("/api/contacts/:contactId").put(contactCtrl.update); // update contact by id
// router.route("/api/contacts/:contactId").delete(contactCtrl.remove); // delete contact by id

// ---- ADDED the protected routes

// Public: Anyone can send a contact message
router.route("/api/contacts")
  .post(contactCtrl.create);

// Admin only: View submitted messages
router.route("/api/contacts")
  .get(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.list);

// Admin only: View, update and delete individual messages
router.route("/api/contacts/:contactId")
  .get(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.remove);

export default router;

