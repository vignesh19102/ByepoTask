import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { checkFeature } from "../../../client/api/FeatureApi.";
import { toast } from "react-toastify";

export default function EndUser() {
//   const [status, setStatus] = useState(null);
  const [featureData, setFeatureData] = useState([]);

  const userAccess = JSON.parse(localStorage.getItem("userAccess"));

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: { type: "" },
  });

  const selectedType = watch("type");

  const onSubmit = async (data) => {
    // setStatus(null);
    try {
      const payload = { type: data.type };
      const response = await checkFeature(payload);
      console.log("featureData body", response);

      if (response?.statusCode === 200) {
        // const has = response?.data?.data.length > 0;

        setFeatureData(response?.data?.data || []);
        // setStatus(has ? "enabled" : "disabled");
        toast.success(response.message || "Feature checked", {
          position: "top-right",
          autoClose: 2000,
        });
      } else {
        setFeatureData([]);
        // setStatus("disabled");
        toast.error(response.message || "Feature not available", {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Error checking feature", { position: "top-right" });
    }
  };

  return (
    <div className="container mt-4">
      <h3>Feature Availability Checker</h3>
      <p className="text-muted">
        Enter the feature key below and click&nbsp;<strong>Check</strong>. The
        system will tell you whether that feature is enabled for your End users
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mb-3">
        <div className="row g-2 align-items-end">
          <div className="col-md-8">
            <label htmlFor="featureType" className="form-label">
              Feature key
            </label>
            <select
              id="featureType"
              className={`form-select ${errors.type ? "is-invalid" : ""}`}
              {...register("type", { required: "Select a feature" })}
            >
              <option value="">-- choose --</option>
              <option value="movies">Movies</option>
              <option value="song">Song</option>
            </select>
            {errors.type && (
              <div className="invalid-feedback">{errors.type.message}</div>
            )}
          </div>
          <div className="col-md-4">
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={!selectedType}
            >
              Check
            </button>
          </div>
        </div>
      </form>

      {selectedType && (
        <div className="mt-3">
          {userAccess && userAccess[selectedType] ? (
            <>
              <h5>
                Permissions for <strong>{selectedType}</strong>
              </h5>
              <table className="table table-sm">
                <thead>
                  <tr>
                    <th>Read</th>
                    <th>Write</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{userAccess[selectedType].read ? "✅" : "❌"}</td>
                    <td>{userAccess[selectedType].write ? "✅" : "❌"}</td>
                    <td>{userAccess[selectedType].delete ? "✅" : "❌"}</td>
                  </tr>
                </tbody>
              </table>
            </>
          ) : (
            <p className="text-danger">
              No access information for <strong>{selectedType}</strong>.
            </p>
          )}
        </div>
      )}

      {featureData && (
        <>
          {featureData?.length === 0 ? (
            !userAccess?.[selectedType]?.read ? (
              <p className="text-danger">
                No access to view{" "}
                {selectedType === "movies" ? "movies" : "songs"}.
              </p>
            ) : (
              <p className="text-muted">
                No {selectedType === "movies" ? "movies" : "songs"} to display.
              </p>
            )
          ) : (
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Title</th>
                    {selectedType === "movies" ? (
                      <th>Year</th>
                    ) : (
                      <th>Artist</th>
                    )}
                    {selectedType === "movies" ? (
                      <th>Genre</th>
                    ) : (
                      <th>Album</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {featureData?.map((item) => (
                    <tr key={item.id}>
                      <td>{item.title}</td>
                      {selectedType === "movies" ? (
                        <td>{item.year}</td>
                      ) : (
                        <td>{item.artist}</td>
                      )}
                      {selectedType === "movies" ? (
                        <td>{item.genre}</td>
                      ) : (
                        <td>{item.album}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
