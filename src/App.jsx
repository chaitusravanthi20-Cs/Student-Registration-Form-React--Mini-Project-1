import { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    Course: '',
    address: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Enter a valid email';
    if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = 'Phone must be 10 digits';
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    if (!formData.gender) newErrors.gender = 'Please select gender';
    if (!formData.course) newErrors.course = 'Please select a course';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log('Form submitted:', formData);
    alert(`Registration successful for ${formData.firstName} ${formData.lastName}`);

    setFormData({
      firstName: '', lastName: '', email: '', phone: '',
      dob: '', gender: '', course: '', address: ''
    });
    setErrors({});
  };

  const styles = {
    wrapper: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    container: {
      width: '100%',
      maxWidth: '650px',
      background: '#ffffff',
      borderRadius: '16px',
      padding: '40px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
    },
    header: {
      marginBottom: '32px',
      textAlign: 'center'
    },
    title: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#1a202c',
      margin: '0 0 8px 0'
    },
    subtitle: {
      fontSize: '14px',
      color: '#718096',
      margin: 0
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '16px',
      marginBottom: '16px'
    },
    formGroup: {
      marginBottom: '16px'
    },
    formGroupFull: {
      gridColumn: '1 / -1'
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '600',
      color: '#2d3748',
      marginBottom: '6px'
    },
    input: {
      width: '100%',
      padding: '10px 14px',
      fontSize: '15px',
      border: '1px solid #cbd5e0',
      borderRadius: '8px',
      outline: 'none',
      transition: 'border-color 0.2s',
      boxSizing: 'border-box'
    },
    inputFocus: {
      borderColor: '#667eea'
    },
    inputError: {
      borderColor: '#e53e3e'
    },
    errorText: {
      display: 'block',
      fontSize: '13px',
      color: '#e53e3e',
      marginTop: '4px'
    },
    radioGroup: {
      display: 'flex',
      gap: '24px',
      paddingTop: '6px'
    },
    radioLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '15px',
      color: '#2d3748',
      cursor: 'pointer'
    },
    textarea: {
      width: '100%',
      padding: '10px 14px',
      fontSize: '15px',
      border: '1px solid #cbd5e0',
      borderRadius: '8px',
      outline: 'none',
      resize: 'vertical',
      fontFamily: 'inherit',
      boxSizing: 'border-box'
    },
    button: {
      width: '100%',
      padding: '12px',
      fontSize: '16px',
      fontWeight: '600',
      color: '#ffffff',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      marginTop: '8px',
      transition: 'transform 0.1s'
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Student Registration</h1>
          <p style={styles.subtitle}>Please provide your information below</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div style={styles.grid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                style={{...styles.input,...(errors.firstName && styles.inputError)}}
                placeholder="Full Name"
              />
              {errors.firstName && <span style={styles.errorText}>{errors.firstName}</span>}
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                style={{...styles.input,...(errors.lastName && styles.inputError)}}
                placeholder="Sur Name"
              />
              {errors.lastName && <span style={styles.errorText}>{errors.lastName}</span>}
            </div>
          </div>

          <div style={styles.grid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={{...styles.input,...(errors.email && styles.inputError)}}
                placeholder="name@gmail.com"
              />
              {errors.email && <span style={styles.errorText}>{errors.email}</span>}
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                style={{...styles.input,...(errors.phone && styles.inputError)}}
                placeholder="10-Digits Number"
                maxLength="10"
              />
              {errors.phone && <span style={styles.errorText}>{errors.phone}</span>}
            </div>
          </div>

          <div style={styles.grid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Date of Birth *</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                style={{...styles.input,...(errors.dob && styles.inputError)}}
              />
              {errors.dob && <span style={styles.errorText}>{errors.dob}</span>}
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Gender *</label>
              <div style={styles.radioGroup}>
                <label style={styles.radioLabel}>
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={formData.gender === 'Male'}
                    onChange={handleChange}
                  />
                  Male
                </label>
                <label style={styles.radioLabel}>
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={formData.gender === 'Female'}
                    onChange={handleChange}
                  />
                  Female
                </label>
                <label style={styles.radioLabel}>
                  <input
                    type="radio"
                    name="gender"
                    value="Other"
                    checked={formData.gender === 'Other'}
                    onChange={handleChange}
                  />
                  Other
                </label>
              </div>
              {errors.gender && <span style={styles.errorText}>{errors.gender}</span>}
            </div>
          </div>

          <div style={{...styles.formGroup,...styles.formGroupFull}}>
            <label style={styles.label}>Course *</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              style={{...styles.input,...(errors.course && styles.inputError)}}
            >
              <option value="">Select Course</option>
              <option value="Bsc Computer Science">Bsc Computer Science</option>
              <option value="Bsc Data Science">Bsc Data Science</option>
              <option value="Bsc Maths">Bsc Maths</option>
              <option value="Bsc AIR">Bsc AIR</option>
              <option value="Bsc Chemistry">Bsc Chemistry</option>
              <option value="BCA">BCA</option>
              <option value="BCom">BCom</option>
            </select>
            {errors.course && <span style={styles.errorText}>{errors.course}</span>}
          </div>

          <div style={{...styles.formGroup,...styles.formGroupFull}}>
            <label style={styles.label}>Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              style={styles.textarea}
              placeholder="Enter your complete address"
              rows="3"
            />
          </div>

          <button
            type="submit"
            style={styles.button}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Register Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;