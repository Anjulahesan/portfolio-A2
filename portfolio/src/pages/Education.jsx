import { GraduationCap, Calendar, Plus, Pencil, Trash2 } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  getQualifications,
  createQualification,
  updateQualification,
  deleteQualification,
} from "../lib/api";

// Create Education data array
const educationData = [
    {
        id: 1,
        degree: "Advanced Diploma in AI - Software Engineering Technology",
        institution: "Centennial College",
        year: "2025 - Present",
        details: "Python Programming |  Unix/Linux OS | C# Programming | Database (SQL) | Client-Side Web Development | Java Programming | AI Systems Design | Software Requirements Engineering",
        tags: ["AI", "C#", "Java", "Python", "Linux", "SQL", "JavaScript", "Node.js", "React"]
    },
    {
        id: 2,
        degree: "Diploma in Information Technology",
        institution: "SIBA Campus (UGC Approved)",
        year: "Graduated 2024",
        details: "Computer Application Development - C# | Website_Designing & Development | Java Programming | Introduction to Python Programming | Computer 2D Animation",
        tags: ["C#", "Java", "2D Animation"]
    },
    {
        id: 3,
        degree: "DevOps - TechOps Certification",
        institution: "Institute of Digital Engineering Technology (Remote)",
        year: "Completed 2026",
        details: "Focused studies Linux/RedHat OS | Shell Scripting | DevOps | TechOps | Docker | Ansible",
        tags: ["Linux", "CLI", "AWS"]
    }
];

export const Education = () => {

    const { user, token } = useContext(AuthContext);
    const isAdmin = user && user.role === "Admin";

    const [dbQualifications, setDbQualifications] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        firstName: user?.name?.split(" ") || "Anjula",
        lastName: user?.name?.split(" ") || "Sewath Gedara",
        email: user?.email || "admin@example.com",
        completion: "",
        description: "",
    });

    useEffect(() => {
        loadQualifications();
    }, []);

    const loadQualifications = async () => {
        const data = await getQualifications();
        if (Array.isArray(data)) setDbQualifications(data);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleOpenAdd = () => {
    const nameParts = user?.name?.split(" ") || [];
    
    setEditingId(null);
    setFormData({
        title: "",
        firstName: nameParts[0] || "Anjula",
        lastName: nameParts.slice(1).join(" ") || "Sewath Gedara",
        email: user?.email || "admin@example.com",
        completion: "",
        description: "",
    });
    setShowForm(true);
};


    const handleOpenEdit = (item) => {
        setEditingId(item._id);
        setFormData({
        title: item.title || "",
        firstName: item.firstName || "Anjula",
        lastName: item.lastName || "Sewath Gedara",
        email: item.email || "admin@example.com",
        completion: item.completion ? item.completion.split("T")[0] : "",
        description: item.description || "",
        });
        setShowForm(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
        await updateQualification(editingId, formData, token);
        } else {
        await createQualification(formData, token);
        }
        setShowForm(false);
        setEditingId(null);
        loadQualifications();
    };

    const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this qualification?")) {
        return;
    }

    try {
        const res = await deleteQualification(id, token);

        console.log("Delete qualification response:", res);

        if (res?.error) {
            alert("Failed to delete qualification: " + res.error);
            return;
        }

        await loadQualifications();

    } catch (err) {
        console.error("Delete qualification error:", err);
        alert("Failed to delete qualification. Check the backend console.");
    }
};


    return (
        <section id="education" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                {/* Section Header Layout */}
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    My <span className="text-primary">Education</span>
                </h2>

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    My academic background, technical qualifications, 
                    and core domain knowledge.
                </p>

                        {isAdmin && (
          <div className="flex justify-center mb-8">
            <button onClick={handleOpenAdd} className="cosmic-button flex items-center gap-2">
              <Plus size={18} /> Add New Qualification
            </button>
          </div>
        )}

        {isAdmin && showForm && (
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto mb-12 p-6 bg-card border border-border rounded-lg space-y-4 text-left">
            <h3 className="text-xl font-bold">{editingId ? "Edit Qualification" : "Add New Qualification"}</h3>
            <input type="text" name="title" value={formData.title || ""} onChange={handleChange} placeholder="Degree / Qualification Title" className="w-full px-4 py-2 rounded-md border border-border bg-background" required />
            
            <div className="grid grid-cols-2 gap-3">
              <input type="text" name="firstName" value={formData.firstName || ""} onChange={handleChange} placeholder="First Name" className="w-full px-4 py-2 rounded-md border border-border bg-background" required />
              <input type="text" name="lastName" value={formData.lastName || ""} onChange={handleChange} placeholder="Last Name" className="w-full px-4 py-2 rounded-md border border-border bg-background" required />
            </div>
            
            <input type="email" name="email" value={formData.email || ""} onChange={handleChange} placeholder="Email" className="w-full px-4 py-2 rounded-md border border-border bg-background" required />
            <input type="date" name="completion" value={formData.completion || ""} onChange={handleChange} className="w-full px-4 py-2 rounded-md border border-border bg-background" />
            
            <textarea name="description" value={formData.description || ""} onChange={handleChange} placeholder="Institution & Course Details" rows={3} className="w-full px-4 py-2 rounded-md border border-border bg-background" required />
            
            <div className="flex gap-3">
              <button type="submit" className="cosmic-button flex-1">{editingId ? "Update" : "Save"}</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-full border border-border flex-1">Cancel</button>
            </div>

          </form>
        )}

        {/* Hardcoded & Database Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/*Database Qualifications */}
                {dbQualifications.map((item) => (
                    <div 
                        key={item._id} 
                        className="group bg-card p-6 rounded-lg overflow-hidden border border-border/10 shadow-xs flex flex-col justify-between card-hover text-center"
                    >
                        <div>
                            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-5 text-primary group-hover:scale-110 transition-transform duration-300">
                                <GraduationCap size={24} />
                            </div>

                            {item.completion && (
                                <div className="flex justify-center items-center gap-2 mb-4 text-xs font-medium text-muted-foreground bg-secondary/50 py-1 px-3 rounded-full w-fit mx-auto border border-border/20">
                                    <Calendar size={12} className="text-primary" />
                                    <span>{new Date(item.completion).toLocaleDateString()}</span>
                                </div>
                            )}

                            <h3 className="text-lg font-bold mb-1 text-foreground tracking-wide group-hover:text-primary transition-colors duration-300"> 
                                {item.title}
                            </h3>
                            <p className="text-sm font-medium text-primary/80 mb-3">
                                {item.firstName} {item.lastName}
                            </p>

                            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                                {item.description}
                            </p>
                        </div>

                        {/* Admin Edit & Delete Buttons (Only for DB items) */}
                        {isAdmin && (
                            <div className="flex justify-center gap-3 pt-4 border-t border-border/10">
                                <button
                                    onClick={() => handleOpenEdit(item)}
                                    className="flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-md border border-border hover:bg-accent transition-colors"
                                >
                                    <Pencil size={12} /> Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(item._id)}
                                    className="flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-md bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
                                >
                                    <Trash2 size={12} /> Delete
                                </button>
                            </div>
                        )}
                    </div>
                ))}

            {/*Render Hardcoded Education Data */}
            {educationData.map((item) => (
                <div 
                    key={`static-${item.id}`} 
                    className="group bg-card p-6 rounded-lg overflow-hidden border border-border/10 shadow-xs flex flex-col justify-between card-hover text-center"
                >
                    <div>
                        <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-5 text-primary group-hover:scale-110 transition-transform duration-300">
                            <GraduationCap size={24} />
                        </div>

                        <div className="flex justify-center items-center gap-2 mb-4 text-xs font-medium text-muted-foreground bg-secondary/50 py-1 px-3 rounded-full w-fit mx-auto border border-border/20">
                            <Calendar size={12} className="text-primary" />
                            <span>{item.year}</span>
                        </div>

                        <h3 className="text-lg font-bold mb-1 text-foreground tracking-wide group-hover:text-primary transition-colors duration-300"> 
                            {item.degree}
                        </h3>
                        <p className="text-sm font-medium text-primary/80 mb-3">{item.institution}</p>

                        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                            {item.details}
                        </p>
                    </div>

                    {item.tags && (
                        <div className="flex flex-wrap gap-2 justify-center pt-2 border-t border-border/10">
                            {item.tags.map((tag, tagKey) => (
                                <span 
                                    key={tagKey} 
                                    className="px-2 py-0.5 text-[11px] font-medium border border-border/40 rounded-full bg-background text-muted-foreground shadow-2xs"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            ))}         
            </div>
            </div>
        </section>
    );
};
