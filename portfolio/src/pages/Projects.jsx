import { useState, useEffect, useContext } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { getProjects, createProject, updateProject, deleteProject } from "../lib/api";

// Create Projects and store in array

const projects = [
    {
        id: 1,
        title: "Safe Earth Landing Page",
        description: "Designed Natural Disasters website using, covering different types of natural disasters and providing information and how to prepare for it, using HTML and CSS", 
        image: "/projects/project1.png",
        tags: ["HTML", "CSS"]
    },
    {
        id: 2,
        title: "Fitness Database - ER Diagram",
        description: "Designed a fitness database using SQL to covering Customers, Memberships, Equipment, Locations, Employees, and Payment options details", 
        image: "/projects/project2.png",
        tags: ["SQL","ERDiagram", "CRUD"]
    },
    {
        id: 3,
        title: "CatchaPath - College finder",
        description: "Analyze and design a college/university recommendation system career path suggestions, search scholarships and multilingual decision support with an AI chatbot", 
        image: "/projects/project3.png",
        tags: ["Requirement Engineering", "SDLC"]
    }
]

//  Create the Page
export const Projects = () => {

    const { user, token } = useContext(AuthContext);
    const isAdmin = user && user.role === "Admin";

    const [dbProjects, setDbProjects] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        firstName: "Anjula",
        lastName: "Sewath",
        email: user?.email || "admin@example.com",
        image: "",
        tags: "",
        completion: "",
        description: "",
    });

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
    const data = await getProjects();
    if (Array.isArray(data)) setDbProjects(data);
    };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({ title: "", firstName: "Anjula", lastName: "Sewath Gedara", email: user?.email || "admin@example.com", completion: "", description: "" });
    setShowForm(true);
    };

    const handleOpenEdit = (project) => {
    setEditingId(project._id);
    setFormData({
        title: project.title || "",
        firstName: project.firstName || "Anjula",
        lastName: project.lastName || "Sewath Gedara",
        email: project.email || "admin@example.com",
        image: project.image || "",
        tags: Array.isArray(project.tags) ? project.tags.join(", ") : "",
        completion: project.completion ? project.completion.split("T")[0] : "",
        description: project.description || "",
    });
    setShowForm(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            tags:
            typeof formData.tags === "string"
                ? formData.tags.split(",").map((t) => t.trim()).filter(Boolean)
                : formData.tags,
        };

        if (editingId) {
            await updateProject(editingId, payload, token);
        } else {
            await createProject(payload, token);
        }

        setShowForm(false);
        setEditingId(null);
        loadProjects();
    };

    const handleDelete = async (id) => {
    await deleteProject(id, token);
    loadProjects();
    };


    return (
    <section id="projects" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            {" "}
            Featured <span className="text-primary"> Projects </span>
            </h2>

            {/* Description about projects */}
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                Here are some of my recent projects. Each project was carefully 
                crafted with attention to detail, performance, and user experience.
            </p>

        {isAdmin && (
          <div className="flex justify-center mb-8">
            <button
              onClick={handleOpenAdd}
              className="cosmic-button flex items-center gap-2"
            >
              <Plus size={18} />
              Add New Project
            </button>
          </div>
        )}

        {isAdmin && showForm && (
            <form
                onSubmit={handleSubmit}
                className="max-w-lg mx-auto mb-12 p-6 bg-card border border-border rounded-lg space-y-4 text-left"
            >
                <h3 className="text-xl font-bold">
                {editingId ? "Edit Project" : "Add New Project"}
                </h3>

                <input
                type="text"
                name="title"
                value={formData.title || ""}
                onChange={handleChange}
                placeholder="Project Title"
                className="w-full px-4 py-2 rounded-md border border-border bg-background"
                required
                />

                <div className="grid grid-cols-2 gap-3">
                <input
                    type="text"
                    name="firstName"
                    value={formData.firstName || ""}
                    onChange={handleChange}
                    placeholder="First Name"
                    className="w-full px-4 py-2 rounded-md border border-border bg-background"
                    required
                />
                <input
                    type="text"
                    name="lastName"
                    value={formData.lastName || ""}
                    onChange={handleChange}
                    placeholder="Last Name"
                    className="w-full px-4 py-2 rounded-md border border-border bg-background"
                    required
                />
                </div>

                <input
                type="email"
                name="email"
                value={formData.email || ""}
                onChange={handleChange}
                placeholder="Email"
                className="w-full px-4 py-2 rounded-md border border-border bg-background"
                required
                />

                <input
                type="text"
                name="image"
                value={formData.image || ""}
                onChange={handleChange}
                placeholder="Image path (e.g., /projects/project1.png)"
                className="w-full px-4 py-2 rounded-md border border-border bg-background"
                />

                <input
                type="text"
                name="tags"
                value={formData.tags || ""}
                onChange={handleChange}
                placeholder="Tags separated by commas (e.g., HTML, CSS, React)"
                className="w-full px-4 py-2 rounded-md border border-border bg-background"
                />


                <input
                type="date"
                name="completion"
                value={formData.completion || ""}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md border border-border bg-background"
                />

                <textarea
                name="description"
                value={formData.description || ""}
                onChange={handleChange}
                placeholder="Project Description"
                rows={3}
                className="w-full px-4 py-2 rounded-md border border-border bg-background"
                required
                />

                <div className="flex gap-3">
                <button type="submit" className="cosmic-button flex-1">
                    {editingId ? "Update" : "Save"}
                </button>
                <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 rounded-full border border-border flex-1"
                >
                    Cancel
                </button>
                </div>
            </form>
            )}

            {/* Display the projects using Project Array details */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {dbProjects.map((project) => (
                    <div key={project._id} className="bg-card p-6 rounded-lg border border-border flex flex-col justify-between card-hover text-left">
                        
                        <div>
                        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                        </div>

                        {isAdmin && (
                        <div className="flex gap-3 pt-3 border-t border-border/20">
                            <button onClick={() => handleOpenEdit(project)} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-md bg-primary/10 text-primary">
                            <Pencil size={14} /> Edit
                            </button>

                            <button onClick={() => handleDelete(project._id)} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-md bg-red-500/10 text-red-500">
                            <Trash2 size={14} /> Delete
                            </button>
                        </div>
                        )}
                    </div>
                    ))}


                {projects.map((project, key) => (
                    <div 
                        key={key} 
                        className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
                    >
                        <div className="h-48 overflow-hidden">
                            <img src={project.image} 
                                alt={project.title} 
                                className="w-full h-full object-cover transtion-transform duration-500 group-hover:scale-110"
                            />
                        </div>

                        <div className="p-6">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags.map((tag, index) => (
                                    <span 
                                        key={`${project.id || index}-${tag}`} 
                                        className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary-foreground"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                        
                        
                        <h3 className="text-l font-semibold mb-1"> {project.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                    </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
    )
};