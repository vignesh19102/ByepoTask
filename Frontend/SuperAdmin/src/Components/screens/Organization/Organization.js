import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  deleteOrganization,
  fetchOrganization,
} from "../../../client/api/OrganizationApi";
import { toast } from "react-toastify";

export default function Organization() {
  const [organization, setOrganization] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const loadOrganization = async () => {
    setLoading(true);
    try {
      const data = await fetchOrganization();
      setOrganization(data?.data || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadOrganization();
  }, []);

  const filtered = organization?.filter((u) => {
    const term = search?.toLowerCase();
    return (
      u.name?.toLowerCase().includes(term) ||
      u.email?.toLowerCase().includes(term)
    );
  });

  const [confirmId, setConfirmId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = (id) => {
    // open confirmation modal
    setConfirmId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    setShowConfirm(false);
    if (!confirmId) return;
    try {
      const res = await deleteOrganization(confirmId);
      if (res?.statusCode === 200 || res?.statusCode === 201) {
        toast.success(res.message || "Organization deleted", {
          position: "top-right",
          autoClose: 2000,
        });
        loadOrganization();
      } else {
        toast.error(res.message || "Failed to delete organization", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Error deleting organization",
        { position: "top-right", autoClose: 3000 },
      );
    }
    setConfirmId(null);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setConfirmId(null);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Organizations</h3>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/organizationForm")}
        >
          Create Organization
        </button>
      </div>

      <div className="mb-3 col-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>S.No</th>
                {/* <th>Create Date</th> */}
                <th>Organization Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, index) => (
                <tr key={u.id}>
                  <td>
                    <td>{index + 1}</td>
                    {/* <td>{u.createDate?.toDate().toLocaleString()}</td> */}
                  </td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(u.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p>No users found.</p>}
        </div>
      )}

      {/* confirmation modal */}
      {showConfirm && (
        <div
          className="modal show"
          tabIndex="-1"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Deletion</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={cancelDelete}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete this organization?</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={cancelDelete}
                >
                  No
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={confirmDelete}
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
