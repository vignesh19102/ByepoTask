import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteFeature, fetchFeature } from "../../../client/api/FeatureApi.";
import { toast } from "react-toastify";

export default function Feature() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("movies");
  const [searchMovie, setSearchMovie] = useState("");
  const [searchSong, setSearchSong] = useState("");
  const [feature, setFeature] = useState([]);
  const [loading, setLoading] = useState(false);

  const userAccess = JSON.parse(localStorage.getItem("userAccess"));

  const [confirmId, setConfirmId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const loadFeature = async () => {
    setLoading(true);
    try {
      const data = await fetchFeature();
      const items = data?.data ? Object.values(data.data) : [];
      setFeature(items);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleDelete = (id) => {
    setConfirmId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    setShowConfirm(false);
    if (!confirmId) return;
    try {
      const res = await deleteFeature(confirmId);
      loadFeature();
      // show server message if available, otherwise use a generic success text
      toast.success(res?.message || "Deleted successfully", {
        position: "top-right",
        autoClose: 2000,
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete item", {
        position: "top-right",
        autoClose: 3000,
      });
    }
    setConfirmId(null);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setConfirmId(null);
  };

  useEffect(() => {
    loadFeature();
  }, []);

  const filteredMovies = feature
    ?.filter((f) => f.type === "movies")
    ?.filter((m) => m.title.toLowerCase().includes(searchMovie.toLowerCase()));

  const filteredSongs = feature
    ?.filter((f) => f.type === "song")
    ?.filter((s) => s.title.toLowerCase().includes(searchSong.toLowerCase()));

  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <ul className="nav nav-tabs">
            <li className="nav-item">
              <button
                className={
                  "nav-link " + (activeTab === "movies" ? "active" : "")
                }
                onClick={() => setActiveTab("movies")}
              >
                Movies
              </button>
            </li>

            <li className="nav-item">
              <button
                className={"nav-link " + (activeTab === "song" ? "active" : "")}
                onClick={() => setActiveTab("song")}
              >
                Song
              </button>
            </li>
          </ul>

          <div className="tab-content mt-3">
            {/* MOVIES TAB */}
            {activeTab === "movies" &&
              (userAccess?.movies?.read ? (
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3>Movies</h3>

                    {userAccess?.movies?.write && (
                      <button
                        className="btn btn-primary"
                        onClick={() =>
                          navigate("/featureForm", {
                            state: { type: "movies" },
                          })
                        }
                      >
                        Create
                      </button>
                    )}
                  </div>

                  <div className="mb-3 col-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search by title"
                      value={searchMovie}
                      onChange={(e) => setSearchMovie(e.target.value)}
                    />
                  </div>

                  <div className="table-responsive">
                    <table className="table table-striped">
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Year</th>
                          <th>Genre</th>
                          {(userAccess?.movies?.write ||
                            userAccess?.movies?.delete) && <th>Action</th>}
                        </tr>
                      </thead>

                      <tbody>
                        {filteredMovies.map((m) => (
                          <tr key={m.id}>
                            <td>{m.title}</td>
                            <td>{m.year}</td>
                            <td>{m.genre}</td>

                            {(userAccess?.movies?.write ||
                              userAccess?.movies?.delete) && (
                              <td>
                                {userAccess.movies.write && (
                                  <button
                                    className="btn btn-sm btn-secondary me-2"
                                    onClick={() =>
                                      navigate("/featureForm", {
                                        state: { type: "movies", item: m },
                                      })
                                    }
                                  >
                                    <i className="bi bi-pencil"></i>
                                  </button>
                                )}

                                {userAccess.movies.delete && (
                                  <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => handleDelete(m.id)}
                                  >
                                    <i className="bi bi-trash"></i>
                                  </button>
                                )}
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {filteredMovies.length === 0 && <p>No movies found.</p>}
                  </div>
                </div>
              ) : (
                <p className="text-danger">No access to view movies.</p>
              ))}

            {/* SONG TAB */}
            {activeTab === "song" &&
              (userAccess?.song?.read ? (
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3>Songs</h3>

                    {userAccess?.song?.write && (
                      <button
                        className="btn btn-primary"
                        onClick={() =>
                          navigate("/featureForm", { state: { type: "song" } })
                        }
                      >
                        Create
                      </button>
                    )}
                  </div>

                  <div className="mb-3 col-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search by title"
                      value={searchSong}
                      onChange={(e) => setSearchSong(e.target.value)}
                    />
                  </div>

                  <div className="table-responsive">
                    <table className="table table-striped">
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Artist</th>
                          <th>Album</th>
                          {(userAccess?.song?.write ||
                            userAccess?.song?.delete) && <th>Action</th>}
                        </tr>
                      </thead>

                      <tbody>
                        {filteredSongs.map((s) => (
                          <tr key={s.id}>
                            <td>{s.title}</td>
                            <td>{s.artist}</td>
                            <td>{s.album}</td>

                            {(userAccess?.song?.write ||
                              userAccess?.song?.delete) && (
                              <td>
                                {userAccess.song.write && (
                                  <button
                                    className="btn btn-sm btn-secondary me-2"
                                    onClick={() =>
                                      navigate("/featureForm", {
                                        state: { type: "song", item: s },
                                      })
                                    }
                                  >
                                    <i className="bi bi-pencil"></i>
                                  </button>
                                )}

                                {userAccess.song.delete && (
                                  <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => handleDelete(s.id)}
                                  >
                                    <i className="bi bi-trash"></i>
                                  </button>
                                )}
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {filteredSongs.length === 0 && <p>No songs found.</p>}
                  </div>
                </div>
              ) : (
                <p className="text-danger">No access to view songs.</p>
              ))}
          </div>
        </>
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
                <p>Are you sure you want to delete this item?</p>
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
