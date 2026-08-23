import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import * as XLSX from "xlsx";
import Background from "../../components/layout/Background/Background";
import Navbar from "../../components/layout/Navbar/Navbar";
import Avatar from "../../components/cards/UserCard/Avatar";
import Modal from "../../components/layout/Modal/Modal";
import ConfirmDialog from "../../components/feedback/ConfirmDialog/ConfirmDialog";
import RequestState from "../../components/feedback/RequestState/RequestState";
import { SkeletonRows } from "../../components/feedback/Skeleton/Skeleton";
import FilterBar from "../../components/controls/FilterBar/FilterBar";
import { useToast } from "../../components/feedback/Toast/Toast";
import { useAdminUsers } from "../../hooks/useAdminUsers";
import { useUserCount } from "../../hooks/useUsers";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import { adminImportCsv } from "../../services/api";
import "./Admin.css";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "name", label: "Name" },
  { value: "age", label: "Age" },
  { value: "city", label: "City" },
];

export default function Admin() {
  const toast = useToast();
  const [view, setView] = useState("table");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 300);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState("newest");
  const [editingUser, setEditingUser] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [importOpen, setImportOpen] = useState(false);

  const queryFilters = useMemo(
    () => ({
      ...filters,
      city: debouncedSearch || filters.city,
      sort_by: sortBy === "newest" ? "newest" : sortBy,
      sort_dir: sortBy === "newest" ? "desc" : "asc",
      limit: 50,
    }),
    [filters, debouncedSearch, sortBy]
  );

  const { items, total, loading, error, reload, updateUser, deleteUser } = useAdminUsers(queryFilters);
  const { total: dbTotal } = useUserCount();

  const handleDelete = async () => {
    if (!pendingDelete) return;
    try {
      await deleteUser(pendingDelete.id);
      toast.success(`${pendingDelete.name} was removed.`);
    } catch (err) {
      toast.error(err.message || "Couldn't delete this profile.");
    } finally {
      setPendingDelete(null);
    }
  };

  const handleSaveEdit = async (payload) => {
    try {
      await updateUser(editingUser.id, payload);
      toast.success("Profile updated.");
      setEditingUser(null);
    } catch (err) {
      toast.error(err.message || "Couldn't save changes.");
    }
  };

  return (
    <div className="page admin-page">
      <Background />
      <Navbar />

      <div className="container admin-inner">
        <header className="admin-header">
          <div>
            <span className="eyebrow">✦ Data Management ✦</span>
            <h1>Admin</h1>
            <p className="text-secondary">
              {typeof dbTotal === "number" ? `${dbTotal.toLocaleString()} profiles in the database` : "Loading database size…"}
              {typeof dbTotal === "number" && total !== dbTotal ? ` · ${total.toLocaleString()} match your filters` : ""}
            </p>
          </div>
          <div className="admin-header-actions">
            <div className="admin-view-toggle" role="tablist" aria-label="View mode">
              <button type="button" aria-selected={view === "table"} className={view === "table" ? "is-active" : ""} onClick={() => setView("table")}>
                Table
              </button>
              <button type="button" aria-selected={view === "card"} className={view === "card" ? "is-active" : ""} onClick={() => setView("card")}>
                Cards
              </button>
            </div>
            <button type="button" className="btn-primary" onClick={() => setImportOpen(true)}>
              Import dataset
            </button>
          </div>
        </header>

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          filters={filters}
          onFilterChange={setFilters}
          sortOptions={SORT_OPTIONS}
          sortValue={sortBy}
          onSortChange={setSortBy}
          showGenderFilter
        />

        <RequestState
          loading={loading}
          error={error}
          isEmpty={!loading && !error && items.length === 0}
          loadingView={<SkeletonRows count={8} />}
          emptyMessage="No profiles match your filters."
          onRetry={reload}
        >
          {view === "table" ? (
            <AdminTable items={items} onEdit={setEditingUser} onDelete={setPendingDelete} />
          ) : (
            <AdminCardGrid items={items} onEdit={setEditingUser} onDelete={setPendingDelete} />
          )}
        </RequestState>
      </div>

      <EditUserModal user={editingUser} onClose={() => setEditingUser(null)} onSave={handleSaveEdit} />

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete this profile?"
        message={pendingDelete ? `${pendingDelete.name} will be permanently removed, along with any computed matches. This can't be undone.` : ""}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
      />

      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} onImported={reload} />
    </div>
  );
}

function AdminTable({ items, onEdit, onDelete }) {
  return (
    <div className="admin-table-wrap glass-panel">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Gender</th>
            <th>Age</th>
            <th>City</th>
            <th>Skills</th>
            <th>Interests</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {(items || []).map((u) => (
            <tr key={u.id}>
              <td className="admin-table-name">
                <Avatar size={30} gender={u.gender} />
                {u.name}
              </td>
              <td>{u.gender}</td>
              <td>{u.age}</td>
              <td>{u.city}</td>
              <td className="admin-table-truncate">{(u.skills || []).join(", ") || "—"}</td>
              <td className="admin-table-truncate">{(u.interests || []).join(", ") || "—"}</td>
              <td className="admin-table-actions">
                <button type="button" className="btn-ghost" onClick={() => onEdit(u)}>
                  Edit
                </button>
                <button type="button" className="admin-delete-btn" onClick={() => onDelete(u)} aria-label={`Delete ${u.name}`}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AdminCardGrid({ items, onEdit, onDelete }) {
  return (
    <div className="admin-card-grid">
      {(items || []).map((u) => (
        <motion.div key={u.id} className="admin-card glass-panel" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Avatar size={56} gender={u.gender} />
          <div className="admin-card-body">
            <h3>{u.name}</h3>
            <p className="text-secondary">
              {u.age} · {u.city}
            </p>
          </div>
          <div className="admin-card-actions">
            <button type="button" className="btn-ghost" onClick={() => onEdit(u)}>
              Edit
            </button>
            <button type="button" className="admin-delete-btn" onClick={() => onDelete(u)} aria-label={`Delete ${u.name}`}>
              Delete
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function EditUserModal({ user, onClose, onSave }) {
  const [form, setForm] = useState(null);
  const [showContact, setShowContact] = useState(false);

  if (user && form?.__id !== user.id) {
    setForm({
      __id: user.id,
      name: user.name,
      city: user.city,
      gender: user.gender,
      skills: (user.skills || []).join(", "),
      interests: (user.interests || []).join(", "),
      phone: user.phone || "",
    });
  }

  const submit = (e) => {
    e.preventDefault();
    onSave({
      name: form.name,
      city: form.city,
      gender: form.gender,
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      interests: form.interests.split(",").map((s) => s.trim()).filter(Boolean),
      phone: form.phone || null,
    });
  };

  return (
    <Modal open={!!user} onClose={onClose} title={user ? `Edit ${user.name}` : ""} width={440}>
      {form && (
        <form className="admin-edit-form" onSubmit={submit}>
          <label>
            Name
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </label>
          <label>
            City
            <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
          </label>
          <label>
            Gender
            <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </label>
          <label>
            Skills (comma-separated)
            <input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
          </label>
          <label>
            Interests (comma-separated)
            <input value={form.interests} onChange={(e) => setForm({ ...form, interests: e.target.value })} />
          </label>

          <button type="button" className="admin-contact-toggle" onClick={() => setShowContact((v) => !v)}>
            {showContact ? "Hide" : "Show"} contact info
          </button>
          {showContact && (
            <label>
              Phone
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
          )}

          <div className="admin-edit-actions">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save changes
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}

function ImportModal({ open, onClose, onImported }) {
  const toast = useToast();
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const reset = () => {
    setResult(null);
    setErrorMsg(null);
    setBusy(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleFile = async (file) => {
    setBusy(true);
    setErrorMsg(null);
    setResult(null);
    try {
      const csvFile = await ensureCsv(file);
      const data = await adminImportCsv(csvFile);
      setResult(data);
      toast.success("Import complete.");
      onImported();
    } catch (err) {
      if (err.status === 409) {
        setErrorMsg("This exact file was already imported — nothing changed.");
      } else {
        setErrorMsg(err.message || "Import failed.");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={handleClose} title="Import dataset" width={440}>
      <div className="admin-import">
        <p className="text-secondary">Accepts CSV or XLSX. The exact same file can't be imported twice — matching rows are updated instead of duplicated.</p>

        <label className="admin-import-drop">
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])}
            disabled={busy}
          />
          {busy ? "Importing…" : "Choose a CSV or XLSX file"}
        </label>

        {errorMsg && <p className="admin-import-error">{errorMsg}</p>}

        {result && (
          <dl className="admin-import-result">
            <div>
              <dt>Received</dt>
              <dd>{result.rows_received}</dd>
            </div>
            <div>
              <dt>Inserted</dt>
              <dd>{result.rows_inserted}</dd>
            </div>
            <div>
              <dt>Updated</dt>
              <dd>{result.rows_updated}</dd>
            </div>
            <div>
              <dt>Duplicates skipped</dt>
              <dd>{result.duplicates_removed}</dd>
            </div>
          </dl>
        )}
      </div>
    </Modal>
  );
}

/** Converts XLSX/XLS to a CSV File client-side — the backend only parses CSV. */
async function ensureCsv(file) {
  const isCsv = file.name.toLowerCase().endsWith(".csv");
  if (isCsv) return file;

  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const csv = XLSX.utils.sheet_to_csv(sheet);
  return new File([csv], file.name.replace(/\.(xlsx|xls)$/i, ".csv"), { type: "text/csv" });
}
