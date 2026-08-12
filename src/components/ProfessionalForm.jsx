import { useState, useEffect } from "react";

const EMPTY_FORM = {
  name: "",
  title: "",
  email: "",
  description: "",
};

function validate(form) {
  const errors = { name: "", title: "", email: "", description: "" };

  if (!form.name.trim()) {
    errors.name = "Name is required.";
  }

  if (form.title.trim().length < 3) {
    errors.title = "Title must be at least 3 characters.";
  }

  const emailPattern = /^\S+@\S+\.\S+$/;
  if (!emailPattern.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (form.description.trim().length < 20) {
    errors.description = "Description must be at least 20 characters.";
  }

  return errors;
}

function ProfessionalForm({ onAdd, onSave, editingProfessional, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProfessional) {
      setForm({
        name: editingProfessional.name,
        title: editingProfessional.title,
        email: editingProfessional.email,
        description: editingProfessional.description,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editingProfessional]);

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate(form);
    const hasErrors = Object.values(newErrors).some((msg) => msg !== "");

    if (hasErrors) {
      setErrors(newErrors);
      return;
    }

    if (editingProfessional) {
      onSave({ id: editingProfessional.id, ...form });
    } else {
      onAdd({ id: crypto.randomUUID(), ...form });
    }

    setForm(EMPTY_FORM);
    setErrors({});
  }

  return (
    <form className="professional-form" noValidate onSubmit={handleSubmit}>
      <h2 className="form-title">
        {editingProfessional ? "Edit professional" : "Add a professional"}
      </h2>

      <div className="form-row">
        <label className="form-label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          className="form-input"
          value={form.name}
          onChange={(event) => {
            const text = event.target.value;
            const newForm = {
              ...form,
              name: text,
            };
            setForm(newForm);
          }}
        />
        {errors.name ? <span className="form-error">{errors.name}</span> : null}
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          className="form-input"
          value={form.title}
          onChange={(event) => {
            const text = event.target.value;
            const newForm = {
              ...form,
              title: text,
            };
            setForm(newForm);
          }}
        />
        {errors.title ? <span className="form-error">{errors.title}</span> : null}
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="form-input"
          value={form.email}
          onChange={(event) => {
            const text = event.target.value;
            const newForm = {
              ...form,
              email: text,
            };
            setForm(newForm);
          }}
        />
        {errors.email ? <span className="form-error">{errors.email}</span> : null}
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          className="form-input form-textarea"
          rows={4}
          value={form.description}
          onChange={(event) => {
            const text = event.target.value;
            const newForm = {
              ...form,
              description: text,
            };
            setForm(newForm);
          }}
        />
        {errors.description ? (
          <span className="form-error">{errors.description}</span>
        ) : null}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingProfessional ? "Save Changes" : "Add Professional"}
        </button>
        {editingProfessional ? (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default ProfessionalForm;