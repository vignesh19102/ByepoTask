import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Form, Button } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { createFeature, updateFeature } from "../../../client/api/FeatureApi.";

export default function FeatureForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialType = location.state?.type || "movies";
  const editItem = location.state?.item || null;
  const [saving, setSaving] = useState(false);

  const userAccess = JSON.parse(localStorage.getItem("userAccess"));

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      type: editItem?.type || initialType,
      title: editItem?.title || "",
      year: editItem?.year || "",
      genre: editItem?.genre || "",
      artist: editItem?.artist || "",
      album: editItem?.album || "",
    },
  });

  const { type } = watch();

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const payload =
        type === "movies"
          ? {
              type: data.type,
              title: data.title,
              year: data.year,
              genre: data.genre,
            }
          : {
              type: data.type,
              title: data.title,
              artist: data.artist,
              album: data.album,
            };

      let res;
      if (editItem && editItem.id) {
        res = await updateFeature(editItem.id, payload);
      } else {
        res = await createFeature(payload);
      }

      if (res?.statusCode === 201 || res?.statusCode === 200) {
        toast.success(
          res.message ||
            (editItem
              ? "Feature updated successfully"
              : "Feature created successfully"),
          {
            position: "top-right",
            autoClose: 2000,
          },
        );
        navigate("/feature");
      } else {
        toast.error(res.message || "Failed to save feature", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Something went wrong", {
        position: "top-right",
        autoClose: 3000,
      });
    }
    setSaving(false);
  };

  return (
    <div>
      <h3>
        {editItem ? "Edit" : "Create"} {type === "movies" ? "Movies" : "Song"}
      </h3>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <div className="row">
          <div className="mb-3 col-4">
            <Form.Label>Type</Form.Label>
            <Form.Select {...register("type")}>
              {userAccess?.movies?.write && (
                <option value="movies">Movies</option>
              )}
              {userAccess?.song?.write && <option value="song">Song</option>}
            </Form.Select>
          </div>
        </div>

        {type === "movies" && (
          <div className="row">
            <div className="mb-3 col-4">
              <Form.Label>Title</Form.Label>
              <Form.Control
                {...register("title", { required: "Title is required" })}
                isInvalid={!!errors.title}
              />
              <Form.Control.Feedback type="invalid">
                {errors.title?.message}
              </Form.Control.Feedback>
            </div>
            <div className="mb-3 col-4">
              <Form.Label>Year</Form.Label>
              <Form.Control
                type="number"
                {...register("year", { required: "Year is required" })}
                isInvalid={!!errors.year}
              />
              <Form.Control.Feedback type="invalid">
                {errors.year?.message}
              </Form.Control.Feedback>
            </div>
            <div className="mb-3 col-4">
              <Form.Label>Genre</Form.Label>
              <Form.Control
                {...register("genre", { required: "Genre is required" })}
                isInvalid={!!errors.genre}
              />
              <Form.Control.Feedback type="invalid">
                {errors.genre?.message}
              </Form.Control.Feedback>
            </div>
          </div>
        )}

        {type === "song" && (
          <div className="row">
            <div className="mb-3 col-4">
              <Form.Label>Title</Form.Label>
              <Form.Control
                {...register("title", { required: "Title is required" })}
                isInvalid={!!errors.title}
              />
              <Form.Control.Feedback type="invalid">
                {errors.title?.message}
              </Form.Control.Feedback>
            </div>
            <div className="mb-3 col-4">
              <Form.Label>Artist</Form.Label>
              <Form.Control
                {...register("artist", { required: "Artist is required" })}
                isInvalid={!!errors.artist}
              />
              <Form.Control.Feedback type="invalid">
                {errors.artist?.message}
              </Form.Control.Feedback>
            </div>
            <div className="mb-3 col-4">
              <Form.Label>Album</Form.Label>
              <Form.Control
                {...register("album", { required: "Album is required" })}
                isInvalid={!!errors.album}
              />
              <Form.Control.Feedback type="invalid">
                {errors.album?.message}
              </Form.Control.Feedback>
            </div>
          </div>
        )}

        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </Button>
        <Button
          variant="secondary"
          className="ms-2"
          onClick={() => navigate("/feature")}
        >
          Cancel
        </Button>
      </Form>
    </div>
  );
}
