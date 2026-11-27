import { useEffect, useMemo, useState } from "react";
import Login from "./Login";
import {
  authAPI,
  certificatesAPI,
  projectsAPI,
  settingsAPI,
  skillsAPI,
  uploadAPI,
} from "../services/api";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: "◫" },
  { id: "projects", label: "Projects", icon: "▤" },
  { id: "skills", label: "Skills", icon: "⌘" },
  { id: "certificates", label: "Certificates", icon: "▧" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

const EMPTY_FORMS = {
  projects: { title: "", tech: "", link: "", image: "", desc: "" },
  skills: {
    name: "",
    level: "Intermediate",
    category: "Frontend",
  },
  certificates: {
    title: "",
    provider: "",
    img: "",
    link: "#",
  },
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#111813] px-4 py-3 text-sm text-[#f2f2e9] outline-none transition placeholder:text-[#69736a] focus:border-[#c7f36b]/70 focus:ring-2 focus:ring-[#c7f36b]/10";

const buttonPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#c7f36b] px-5 py-3 text-sm font-bold text-[#10150e] transition hover:bg-[#d7ff7d] disabled:cursor-not-allowed disabled:opacity-50";

const buttonSecondary =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#d8ded3] transition hover:border-white/20 hover:bg-white/[0.08]";

const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#929c90]";

const formatCount = (value) => String(value ?? 0).padStart(2, "0");

const AdminPanel = () => {
  const [authReady, setAuthReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [certificates, setCertificates] = useState([]);

  const [workStatus, setWorkStatus] = useState(true);
  const [profileImage, setProfileImage] = useState("");
  const [adminPath, setAdminPath] = useState("");

  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [formOpen, setFormOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [updatingPath, setUpdatingPath] = useState(false);
  const [search, setSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const currentTab = NAV_ITEMS.find((item) => item.id === activeTab);

  const fetchAllData = async () => {
    setLoading(true);

    try {
      const [projectsRes, skillsRes, certsRes, statusRes, profileRes] =
        await Promise.all([
          projectsAPI.getAll(),
          skillsAPI.getAll(),
          certificatesAPI.getAll(),
          settingsAPI.getWorkStatus(),
          settingsAPI.getProfileImage(),
        ]);

      setProjects(Array.isArray(projectsRes.data) ? projectsRes.data : []);
      setSkills(Array.isArray(skillsRes.data) ? skillsRes.data : []);
      setCertificates(
        Array.isArray(certsRes.data) ? certsRes.data : [],
      );
      setWorkStatus(Boolean(statusRes.data.workStatus));
      setProfileImage(profileRes.data.profileImage || "");
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setNotice("Some dashboard data could not be loaded. Check your API connection.");
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminPath = async () => {
    try {
      const response = await settingsAPI.getAdminPath();
      setAdminPath(response.data.adminPath || "");
    } catch (error) {
      console.error("Error fetching admin path:", error);
    }
  };

  useEffect(() => {
    let mounted = true;

    const validateSession = async () => {
      const token = sessionStorage.getItem("token");

      if (!token) {
        if (mounted) {
          setLoading(false);
          setAuthReady(true);
        }
        return;
      }

      try {
        await authAPI.me();

        if (!mounted) return;

        setAuthenticated(true);
        await Promise.all([fetchAllData(), fetchAdminPath()]);
      } catch (error) {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("username");

        if (mounted) {
          setAuthenticated(false);
          setLoading(false);
        }
      } finally {
        if (mounted) setAuthReady(true);
      }
    };

    validateSession();

    return () => {
      mounted = false;
    };
  }, []);

  const handleLogin = async () => {
    setAuthenticated(true);
    await Promise.all([fetchAllData(), fetchAdminPath()]);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("username");
    setAuthenticated(false);
    setEditingItem(null);
    setFormData({});
    setFormOpen(false);
  };

  const openNewForm = (tab = activeTab) => {
    setActiveTab(tab);
    setEditingItem(null);
    setFormData({ ...EMPTY_FORMS[tab] });
    setFormOpen(true);
    setNotice("");
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({ ...item });
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeForm = () => {
    setEditingItem(null);
    setFormData({});
    setFormOpen(false);
  };

  const handleImageUpload = async (file, type) => {
    if (!file) return;

    setUploading(true);
    setNotice("");

    try {
      const response = await uploadAPI.uploadImage(file);
      const imageUrl = response.data.imageUrl;

      if (type === "cv") {
        await settingsAPI.updateCV(imageUrl);
        setNotice("Your CV has been uploaded successfully.");
      } else if (type === "profile") {
        await settingsAPI.updateProfileImage(imageUrl);
        setProfileImage(imageUrl);
        setNotice("Your profile image has been updated.");
      } else if (type === "project") {
        setFormData((previous) => ({ ...previous, image: imageUrl }));
        setNotice("Project image uploaded. Save the form to apply it.");
      } else if (type === "certificate") {
        setFormData((previous) => ({ ...previous, img: imageUrl }));
        setNotice("Certificate image uploaded. Save the form to apply it.");
      }
    } catch (error) {
      console.error("Image upload failed:", error);
      setNotice(
        "Upload failed: " +
          (error.response?.data?.error || error.message),
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      if (activeTab === "projects") {
        if (editingItem) {
          await projectsAPI.update(editingItem._id, formData);
        } else {
          await projectsAPI.create(formData);
        }
      } else if (activeTab === "skills") {
        if (editingItem) {
          await skillsAPI.update(editingItem._id, formData);
        } else {
          await skillsAPI.create(formData);
        }
      } else if (activeTab === "certificates") {
        if (editingItem) {
          await certificatesAPI.update(editingItem._id, formData);
        } else {
          await certificatesAPI.create(formData);
        }
      }

      await fetchAllData();
      closeForm();
      setNotice("Changes saved successfully.");
    } catch (error) {
      console.error("Error saving item:", error);
      setNotice(
        "Could not save: " +
          (error.response?.data?.error || error.message),
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    try {
      if (activeTab === "projects") await projectsAPI.delete(id);
      else if (activeTab === "skills") await skillsAPI.delete(id);
      else if (activeTab === "certificates") {
        await certificatesAPI.delete(id);
      }

      await fetchAllData();
      setNotice("Item deleted successfully.");
    } catch (error) {
      console.error("Error deleting item:", error);
      setNotice(
        "Could not delete item: " +
          (error.response?.data?.error || error.message),
      );
    }
  };

  const toggleWorkStatus = async () => {
    try {
      const nextStatus = !workStatus;
      await settingsAPI.updateWorkStatus(nextStatus);
      setWorkStatus(nextStatus);
      setNotice(
        nextStatus
          ? "Your availability is now set to available."
          : "Your availability is now set to unavailable.",
      );
    } catch (error) {
      console.error("Error updating availability:", error);
      setNotice("Could not update availability.");
    }
  };

  const updateAdminPath = async (event) => {
    event.preventDefault();

    if (!/^[a-zA-Z0-9-]+$/.test(adminPath)) {
      setNotice("Admin path can only contain letters, numbers, and hyphens.");
      return;
    }

    setUpdatingPath(true);

    try {
      await settingsAPI.updateAdminPath(adminPath);
      setNotice(
        "Admin path setting saved. Your React routes in App.jsx may also need updating to use this path.",
      );
    } catch (error) {
      console.error("Error updating admin path:", error);
      setNotice(
        "Could not update admin path: " +
          (error.response?.data?.error || error.message),
      );
    } finally {
      setUpdatingPath(false);
    }
  };

  const filteredItems = useMemo(() => {
    const source =
      activeTab === "projects"
        ? projects
        : activeTab === "skills"
          ? skills
          : certificates;

    const term = search.trim().toLowerCase();

    if (!term) return source;

    return source.filter((item) =>
      [
        item.title,
        item.name,
        item.provider,
        item.category,
        item.level,
        item.tech,
        item.desc,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [activeTab, projects, skills, certificates, search]);

  const navigate = (tab) => {
    setActiveTab(tab);
    setSearch("");
    setFormOpen(false);
    setEditingItem(null);
    setFormData({});
    setMobileMenuOpen(false);
    setNotice("");
  };

  if (!authReady || (authenticated && loading)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0e0b] text-[#f2f2e9]">
        <div className="text-center">
          <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-2 border-[#c7f36b]/20 border-t-[#c7f36b]" />
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#899386]">
            Preparing workspace
          </p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const username = sessionStorage.getItem("username") || "Administrator";
  const firstName = username.split("@")[0].split(/[._-]/)[0];

  const Field = ({ label, children }) => (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );

  const SectionHeading = ({ eyebrow, title, description, action }) => (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#c7f36b]">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-[#f2f2e9] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#929c90]">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );

  const StatCard = ({ label, value, icon, detail }) => (
    <div className="group rounded-2xl border border-white/[0.07] bg-[#111813] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c7f36b]/25">
      <div className="mb-7 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#929c90]">
          {label}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c7f36b]/10 text-lg text-[#c7f36b]">
          {icon}
        </span>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-4xl font-semibold tracking-tight text-[#f2f2e9]">
          {formatCount(value)}
        </span>
        <span className="pb-1 text-[11px] text-[#758071]">{detail}</span>
      </div>
    </div>
  );

  const renderProjectForm = () => (
    <>
      <Field label="Project title">
        <input
          className={inputClass}
          value={formData.title || ""}
          onChange={(e) =>
            setFormData((p) => ({ ...p, title: e.target.value }))
          }
          placeholder="e.g. Portfolio Platform"
          required
        />
      </Field>

      <Field label="Technologies (comma separated)">
        <input
          className={inputClass}
          value={formData.tech || ""}
          onChange={(e) =>
            setFormData((p) => ({ ...p, tech: e.target.value }))
          }
          placeholder="React, Node.js, MongoDB"
          required
        />
      </Field>

      <Field label="Project or GitHub URL">
        <input
          type="url"
          className={inputClass}
          value={formData.link || ""}
          onChange={(e) =>
            setFormData((p) => ({ ...p, link: e.target.value }))
          }
          placeholder="https://github.com/..."
          required
        />
      </Field>

      <Field label="Description">
        <textarea
          className={`${inputClass} min-h-32 resize-y`}
          value={formData.desc || ""}
          onChange={(e) =>
            setFormData((p) => ({ ...p, desc: e.target.value }))
          }
          placeholder="Describe what this project does..."
          required
        />
      </Field>

      <Field label="Project image">
        <input
          type="file"
          accept="image/*"
          disabled={uploading}
          onChange={(e) => handleImageUpload(e.target.files?.[0], "project")}
          className="w-full rounded-xl border border-dashed border-white/15 bg-[#111813] p-3 text-xs text-[#aab3a6] file:mr-3 file:rounded-lg file:border-0 file:bg-[#c7f36b] file:px-3 file:py-2 file:text-xs file:font-bold file:text-[#10150e]"
        />
        {formData.image && (
          <img
            src={formData.image}
            alt="Project preview"
            className="mt-3 h-32 w-full rounded-xl border border-white/10 object-cover sm:w-48"
          />
        )}
      </Field>
    </>
  );

  const renderSkillForm = () => (
    <>
      <Field label="Skill name">
        <input
          className={inputClass}
          value={formData.name || ""}
          onChange={(e) =>
            setFormData((p) => ({ ...p, name: e.target.value }))
          }
          placeholder="e.g. PostgreSQL"
          required
        />
      </Field>

      <Field label="Proficiency level">
        <select
          className={inputClass}
          value={formData.level || "Intermediate"}
          onChange={(e) =>
            setFormData((p) => ({ ...p, level: e.target.value }))
          }
          required
        >
          {["Beginner", "Intermediate", "Advanced", "Expert"].map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Category">
        <select
          className={inputClass}
          value={formData.category || "Frontend"}
          onChange={(e) =>
            setFormData((p) => ({ ...p, category: e.target.value }))
          }
          required
        >
          {["Frontend", "Backend", "Database", "DevOps", "Other"].map(
            (category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ),
          )}
        </select>
      </Field>
    </>
  );

  const renderCertificateForm = () => (
    <>
      <Field label="Certificate title">
        <input
          className={inputClass}
          value={formData.title || ""}
          onChange={(e) =>
            setFormData((p) => ({ ...p, title: e.target.value }))
          }
          placeholder="Certificate name"
          required
        />
      </Field>

      <Field label="Issuing organization">
        <input
          className={inputClass}
          value={formData.provider || ""}
          onChange={(e) =>
            setFormData((p) => ({ ...p, provider: e.target.value }))
          }
          placeholder="e.g. Cisco, Coursera"
          required
        />
      </Field>

      <Field label="Certificate verification URL (optional)">
        <input
          type="url"
          className={inputClass}
          value={formData.link || ""}
          onChange={(e) =>
            setFormData((p) => ({ ...p, link: e.target.value }))
          }
          placeholder="https://..."
        />
      </Field>

      <Field label="Certificate image">
        <input
          type="file"
          accept="image/*"
          disabled={uploading}
          onChange={(e) =>
            handleImageUpload(e.target.files?.[0], "certificate")
          }
          className="w-full rounded-xl border border-dashed border-white/15 bg-[#111813] p-3 text-xs text-[#aab3a6] file:mr-3 file:rounded-lg file:border-0 file:bg-[#c7f36b] file:px-3 file:py-2 file:text-xs file:font-bold file:text-[#10150e]"
        />
        {formData.img && (
          <img
            src={formData.img}
            alt="Certificate preview"
            className="mt-3 h-32 w-full rounded-xl border border-white/10 object-cover sm:w-48"
          />
        )}
      </Field>
    </>
  );

  const renderEditor = () => {
    if (!formOpen) return null;

    return (
      <div className="mb-7 rounded-2xl border border-[#c7f36b]/20 bg-[#111813] p-5 sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c7f36b]">
              {editingItem ? "Edit entry" : "New entry"}
            </p>
            <h3 className="text-xl font-semibold text-[#f2f2e9]">
              {editingItem ? "Update" : "Create"}{" "}
              {activeTab === "projects"
                ? "project"
                : activeTab === "skills"
                  ? "skill"
                  : "certificate"}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeForm}
            className="rounded-lg border border-white/10 px-3 py-2 text-sm text-[#aab3a6] hover:bg-white/5"
          >
            Close ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            {activeTab === "projects" && renderProjectForm()}
            {activeTab === "skills" && renderSkillForm()}
            {activeTab === "certificates" && renderCertificateForm()}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
            <button type="submit" disabled={uploading} className={buttonPrimary}>
              {uploading ? "Uploading..." : editingItem ? "Save changes" : "Create entry"}
              <span aria-hidden="true">↗</span>
            </button>
            <button type="button" onClick={closeForm} className={buttonSecondary}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  };

  const renderCollection = () => {
    const title =
      activeTab === "projects"
        ? "Projects"
        : activeTab === "skills"
          ? "Skills"
          : "Certificates";

    const description =
      activeTab === "projects"
        ? "Manage the work and applications displayed in your portfolio."
        : activeTab === "skills"
          ? "Organize your technical skills and proficiency levels."
          : "Manage your qualifications, training, and certifications.";

    return (
      <>
        <SectionHeading
          eyebrow="Content management"
          title={title}
          description={description}
          action={
            <button onClick={() => openNewForm()} className={buttonPrimary}>
              <span className="text-lg leading-none">+</span> Add {activeTab === "certificates" ? "certificate" : activeTab.slice(0, -1)}
            </button>
          }
        />

        {renderEditor()}

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#778273]">
              ⌕
            </span>
            <input
              className={`${inputClass} pl-10`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${title.toLowerCase()}...`}
            />
          </div>
          <p className="text-xs text-[#778273]">
            {filteredItems.length} of{" "}
            {activeTab === "projects"
              ? projects.length
              : activeTab === "skills"
                ? skills.length
                : certificates.length}{" "}
            entries
          </p>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#111813]/70 px-6 py-16 text-center">
            <div className="mb-4 text-3xl text-[#71806a]">◇</div>
            <h3 className="text-lg font-semibold text-[#e8ebdf]">
              {search ? "No matching entries" : `No ${title.toLowerCase()} yet`}
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#849080]">
              {search
                ? "Try another search term."
                : "Add your first entry to start building this section of your portfolio."}
            </p>
            {!search && (
              <button
                onClick={() => openNewForm()}
                className={`${buttonPrimary} mt-6`}
              >
                Add your first entry
              </button>
            )}
          </div>
        ) : (
          <div
            className={
              activeTab === "skills"
                ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
                : "grid gap-4 md:grid-cols-2 xl:grid-cols-3"
            }
          >
            {filteredItems.map((item) => (
              <article
                key={item._id}
                className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111813] transition hover:border-[#c7f36b]/25"
              >
                {activeTab !== "skills" && (
                  <div className="relative h-40 overflow-hidden bg-[#0c120e]">
                    {item.image || item.img ? (
                      <img
                        src={item.image || item.img}
                        alt={item.title || "Portfolio item"}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-4xl text-[#596452]">
                        {activeTab === "projects" ? "▤" : "▧"}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111813] to-transparent opacity-70" />
                  </div>
                )}

                <div className="p-5">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#c7f36b]">
                        {activeTab === "projects"
                          ? "Project"
                          : activeTab === "skills"
                            ? item.category || "Skill"
                            : item.provider || "Certificate"}
                      </p>
                      <h3 className="break-words text-base font-semibold text-[#edf0e5]">
                        {item.title || item.name || "Untitled"}
                      </h3>
                    </div>
                    {activeTab === "skills" && (
                      <span className="shrink-0 rounded-full border border-[#c7f36b]/20 bg-[#c7f36b]/10 px-2.5 py-1 text-[10px] font-semibold text-[#c7f36b]">
                        {item.level || "Unspecified"}
                      </span>
                    )}
                  </div>

                  {activeTab === "projects" && (
                    <>
                      <p className="mb-3 line-clamp-2 min-h-10 text-xs leading-5 text-[#929c90]">
                        {item.desc || "No description provided."}
                      </p>
                      <p className="line-clamp-1 text-[10px] text-[#768173]">
                        {Array.isArray(item.tech)
                          ? item.tech.join(", ")
                          : item.tech || "No technologies listed"}
                      </p>
                    </>
                  )}

                  {activeTab === "certificates" && (
                    <p className="text-xs text-[#929c90]">
                      {item.provider || "Issuing organization"}
                    </p>
                  )}

                  {activeTab === "skills" && (
                    <p className="mt-1 text-xs text-[#849080]">
                      {item.category || "Other"}
                    </p>
                  )}

                  <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-4">
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex-1 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-[#dce2d5] transition hover:border-[#c7f36b]/40 hover:text-[#c7f36b]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-[#a99a91] transition hover:border-red-400/30 hover:text-red-300"
                    >
                      Delete
                    </button>
                    {item.link && item.link !== "#" && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-white/10 px-3 py-2 text-xs text-[#aab3a6] transition hover:text-[#c7f36b]"
                        aria-label="Open external link"
                      >
                        ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </>
    );
  };

  const renderOverview = () => (
    <>
      <div className="mb-8 overflow-hidden rounded-3xl border border-[#c7f36b]/15 bg-[radial-gradient(ellipse_at_top_right,_rgba(199,243,107,0.12),_transparent_50%),linear-gradient(120deg,#172018,#101711_65%,#111813)] p-6 sm:p-9">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#c7f36b]">
              Your creative workspace
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#f2f2e9] sm:text-4xl">
              Welcome back, {firstName}.
              <br />
              <span className="text-[#c7f36b]">Make your next move.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-[#a0aa9a]">
              Keep your portfolio current. Manage your work, highlight your skills,
              and showcase what you have achieved.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                workStatus ? "bg-[#c7f36b] shadow-[0_0_12px_#c7f36b]" : "bg-[#7b8278]"
              }`}
            />
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#82907e]">
                Availability
              </p>
              <p className="mt-1 text-sm font-semibold text-[#edf0e5]">
                {workStatus ? "Open to opportunities" : "Not available"}
              </p>
            </div>
            <button
              onClick={toggleWorkStatus}
              className="ml-2 rounded-lg border border-white/10 px-3 py-2 text-[10px] font-semibold text-[#c7f36b] hover:bg-white/5"
            >
              Change
            </button>
          </div>
        </div>
      </div>

      <SectionHeading
        eyebrow="At a glance"
        title="Portfolio overview"
        description="A quick look at the content currently published in your portfolio."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Projects"
          value={projects.length}
          icon="▤"
          detail="Portfolio work"
        />
        <StatCard
          label="Technical skills"
          value={skills.length}
          icon="⌘"
          detail="Capabilities"
        />
        <StatCard
          label="Certificates"
          value={certificates.length}
          icon="▧"
          detail="Achievements"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-2xl border border-white/[0.07] bg-[#111813] p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c7f36b]">
                Recently added
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[#edf0e5]">
                Latest projects
              </h3>
            </div>
            <button
              onClick={() => navigate("projects")}
              className="text-xs font-semibold text-[#c7f36b] hover:underline"
            >
              View all ↗
            </button>
          </div>

          {projects.length === 0 ? (
            <p className="py-8 text-sm text-[#849080]">
              Your projects will appear here when you add them.
            </p>
          ) : (
            <div className="divide-y divide-white/[0.07]">
              {projects.slice(-4).reverse().map((project) => (
                <div
                  key={project._id}
                  className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div className="h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-[#0b100d]">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#71806a]">
                        ▤
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#e8ebdf]">
                      {project.title}
                    </p>
                    <p className="mt-1 truncate text-[10px] text-[#849080]">
                      {Array.isArray(project.tech)
                        ? project.tech.join(", ")
                        : project.tech || "Project"}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      navigate("projects");
                      handleEdit(project);
                    }}
                    className="text-xs text-[#c7f36b] hover:underline"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-[#111813] p-5 sm:p-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c7f36b]">
            Quick actions
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[#edf0e5]">
            Keep building
          </h3>
          <p className="mt-2 text-xs leading-5 text-[#849080]">
            Jump straight into the most common portfolio tasks.
          </p>

          <div className="mt-5 space-y-2">
            {[
              ["projects", "Add a project", "Showcase something you built", "+"],
              ["skills", "Add a skill", "Update your technical profile", "⌘"],
              ["certificates", "Add a certificate", "Highlight a new achievement", "↗"],
            ].map(([tab, title, description, icon]) => (
              <button
                key={tab}
                onClick={() => openNewForm(tab)}
                className="flex w-full items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-left transition hover:border-[#c7f36b]/30 hover:bg-[#c7f36b]/[0.04]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c7f36b]/10 text-base text-[#c7f36b]">
                  {icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-[#e8ebdf]">
                    {title}
                  </span>
                  <span className="mt-1 block text-[10px] text-[#849080]">
                    {description}
                  </span>
                </span>
                <span className="text-sm text-[#778273]">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderSettings = () => (
    <>
      <SectionHeading
        eyebrow="Workspace configuration"
        title="Settings"
        description="Manage your public availability, profile image, and admin access settings."
      />

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-white/[0.07] bg-[#111813] p-5 sm:p-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c7f36b]">
            Profile
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[#edf0e5]">
            Profile image
          </h3>
          <p className="mt-2 text-xs leading-5 text-[#849080]">
            Upload the image used to represent you across your portfolio.
          </p>

          <div className="my-6 flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0b100d]">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-2xl text-[#788572]">◉</span>
              )}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#e8ebdf]">
                Current profile image
              </p>
              <p className="mt-1 text-[10px] text-[#849080]">
                Image files only
              </p>
            </div>
          </div>

          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={(e) => handleImageUpload(e.target.files?.[0], "profile")}
            className="w-full rounded-xl border border-dashed border-white/15 bg-[#0c120e] p-3 text-xs text-[#aab3a6] file:mr-3 file:rounded-lg file:border-0 file:bg-[#c7f36b] file:px-3 file:py-2 file:text-xs file:font-bold file:text-[#10150e]"
          />
        </section>

        <section className="rounded-2xl border border-white/[0.07] bg-[#111813] p-5 sm:p-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c7f36b]">
            Availability
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[#edf0e5]">
            Work status
          </h3>
          <p className="mt-2 text-xs leading-5 text-[#849080]">
            Control whether your portfolio tells visitors that you are open to
            new opportunities.
          </p>

          <div className="mt-6 flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0c120e] p-4">
            <div>
              <p className="text-sm font-semibold text-[#e8ebdf]">
                {workStatus ? "Available for opportunities" : "Currently unavailable"}
              </p>
              <p className="mt-1 text-[10px] text-[#849080]">
                {workStatus ? "Your status is active." : "Your status is inactive."}
              </p>
            </div>
            <button
              onClick={toggleWorkStatus}
              className={`relative h-7 w-12 rounded-full transition ${
                workStatus ? "bg-[#c7f36b]" : "bg-[#485246]"
              }`}
              aria-label="Toggle work status"
              aria-pressed={workStatus}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-[#10150e] transition-all ${
                  workStatus ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-white/[0.07] bg-[#111813] p-5 sm:p-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c7f36b]">
            Documents
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[#edf0e5]">
            Curriculum vitae
          </h3>
          <p className="mt-2 text-xs leading-5 text-[#849080]">
            Upload a replacement CV. It will be stored using your existing upload
            service and saved to your portfolio settings.
          </p>
          <div className="mt-6">
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              disabled={uploading}
              onChange={(e) => handleImageUpload(e.target.files?.[0], "cv")}
              className="w-full rounded-xl border border-dashed border-white/15 bg-[#0c120e] p-3 text-xs text-[#aab3a6] file:mr-3 file:rounded-lg file:border-0 file:bg-[#c7f36b] file:px-3 file:py-2 file:text-xs file:font-bold file:text-[#10150e]"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-white/[0.07] bg-[#111813] p-5 sm:p-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c7f36b]">
            Security
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[#edf0e5]">
            Admin path
          </h3>
          <p className="mt-2 text-xs leading-5 text-[#849080]">
            Update the admin path setting stored by your backend.
          </p>

          <form onSubmit={updateAdminPath} className="mt-6">
            <label className={labelClass}>Custom path</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex min-w-0 flex-1 items-center rounded-xl border border-white/10 bg-[#0c120e] px-3">
                <span className="text-xs text-[#778273]">/</span>
                <input
                  className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-[#f2f2e9] outline-none"
                  value={adminPath}
                  onChange={(e) => setAdminPath(e.target.value)}
                  placeholder="your-admin-path"
                />
              </div>
              <button
                type="submit"
                disabled={updatingPath}
                className={buttonPrimary}
              >
                {updatingPath ? "Saving..." : "Save path"}
              </button>
            </div>
            <p className="mt-3 text-[10px] leading-5 text-[#778273]">
              Note: changing this backend setting does not automatically change
              the frontend routes in App.jsx.
            </p>
          </form>
        </section>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#0a0e0b] text-[#f2f2e9] selection:bg-[#c7f36b] selection:text-[#10150e]">
      <div className="flex min-h-screen">
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-[250px] flex-col border-r border-white/[0.07] bg-[#0d130f] px-5 py-6 lg:flex">
          <a href="#/" className="mb-12 flex items-center gap-3 px-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c7f36b] text-xl font-black text-[#10150e]">
              D
            </span>
            <span>
              <span className="block text-sm font-bold tracking-[0.12em] text-[#f2f2e9]">
                STUDIO
              </span>
              <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#788572]">
                Admin workspace
              </span>
            </span>
          </a>

          <p className="mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#697568]">
            Workspace
          </p>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                  activeTab === item.id
                    ? "bg-[#c7f36b]/10 font-semibold text-[#c7f36b]"
                    : "text-[#929c90] hover:bg-white/[0.04] hover:text-[#edf0e5]"
                }`}
              >
                <span className="w-5 text-center text-base">{item.icon}</span>
                {item.label}
                {activeTab === item.id && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#c7f36b]" />
                )}
              </button>
            ))}
          </nav>

          <div className="mt-auto">
            <div className="mb-5 rounded-2xl border border-white/[0.07] bg-[#111813] p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#c7f36b]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#9ba795]">
                  Workspace status
                </span>
              </div>
              <p className="text-xs font-semibold text-[#e8ebdf]">
                {workStatus ? "Open to opportunities" : "Not available"}
              </p>
              <p className="mt-1 text-[10px] text-[#778273]">
                Portfolio visibility
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#a99a91] transition hover:bg-red-400/5 hover:text-red-300"
            >
              <span>↪</span> Sign out
            </button>
            <a
              href="#/"
              className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#929c90] transition hover:bg-white/[0.04] hover:text-[#edf0e5]"
            >
              <span>↗</span> View portfolio
            </a>
            <p className="mt-7 px-3 text-[9px] tracking-[0.12em] text-[#566052]">
              OBSIDIAN STUDIO · ADMIN
            </p>
          </div>
        </aside>

        <div className="min-w-0 flex-1 lg:ml-[250px]">
          <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#0a0e0b]/90 px-4 py-4 backdrop-blur-xl sm:px-7 lg:px-10">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  onClick={() => setMobileMenuOpen((open) => !open)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-lg text-[#c7f36b] lg:hidden"
                  aria-label="Toggle navigation"
                >
                  {mobileMenuOpen ? "×" : "☰"}
                </button>
                <div className="min-w-0">
                  <p className="truncate text-[9px] font-bold uppercase tracking-[0.2em] text-[#778273]">
                    Admin / {currentTab?.label || "Workspace"}
                  </p>
                  <h1 className="mt-1 truncate text-lg font-semibold text-[#f2f2e9]">
                    {currentTab?.label || "Workspace"}
                  </h1>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <div className="hidden text-right sm:block">
                  <p className="text-xs font-semibold text-[#e8ebdf]">
                    {username}
                  </p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-[#778273]">
                    Administrator
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#c7f36b]/20 bg-[#c7f36b]/10 text-sm font-bold text-[#c7f36b]">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    firstName.charAt(0).toUpperCase()
                  )}
                </div>
              </div>
            </div>

            {mobileMenuOpen && (
              <nav className="mt-4 grid grid-cols-2 gap-2 border-t border-white/[0.07] pt-4 sm:grid-cols-3 lg:hidden">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`rounded-xl px-3 py-3 text-left text-xs font-semibold ${
                      activeTab === item.id
                        ? "bg-[#c7f36b]/10 text-[#c7f36b]"
                        : "bg-white/[0.03] text-[#aab3a6]"
                    }`}
                  >
                    <span className="mr-2">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={handleLogout}
                  className="rounded-xl bg-white/[0.03] px-3 py-3 text-left text-xs text-[#c2a99f]"
                >
                  ↪ Sign out
                </button>
              </nav>
            )}
          </header>

          <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-10">
            {notice && (
              <div className="mb-6 flex items-start justify-between gap-4 rounded-xl border border-[#c7f36b]/20 bg-[#c7f36b]/[0.06] px-4 py-3 text-xs leading-5 text-[#d5e7bd]">
                <p>{notice}</p>
                <button
                  onClick={() => setNotice("")}
                  className="shrink-0 text-[#a7b59a] hover:text-white"
                  aria-label="Dismiss message"
                >
                  ×
                </button>
              </div>
            )}

            {activeTab === "overview" && renderOverview()}
            {["projects", "skills", "certificates"].includes(activeTab) &&
              renderCollection()}
            {activeTab === "settings" && renderSettings()}

            <footer className="mt-14 flex flex-col gap-2 border-t border-white/[0.07] pt-5 text-[9px] uppercase tracking-[0.15em] text-[#566052] sm:flex-row sm:items-center sm:justify-between">
              <span>Obsidian Studio · Portfolio management</span>
              <span>Built for focus. Designed for clarity.</span>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
