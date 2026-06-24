import { useState, useRef } from 'react'
import surgicalImg from '../assets/Surgical setting with an automated CPR machine 1.png'

export default function ClinicSetupPage() {
  const [step, setStep] = useState(1)

  const [profileSrc, setProfileSrc] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState('')
  const [locations, setLocations] = useState(1)

  const [idProofFile, setIdProofFile] = useState(null)
  const [licenseFile, setLicenseFile] = useState(null)

  const profileInputRef = useRef()
  const idProofRef = useRef()
  const licenseRef = useRef()

  function formatPhone(val) {
    let numbers = val.replace(/\D/g, '').substring(0, 11)
    let formatted = ''
    if (numbers.length > 0) formatted = '+' + numbers.substring(0, 1)
    if (numbers.length > 1) formatted += '-' + numbers.substring(1, 4)
    if (numbers.length > 4) formatted += '-' + numbers.substring(4, 7)
    if (numbers.length > 7) formatted += '-' + numbers.substring(7, 11)
    return formatted
  }

  const phonePattern = /^\+\d-\d{3}-\d{3}-\d{4}$/
  const step1Valid = firstName.trim() && lastName.trim() && phonePattern.test(phone) && role

  function handleProfileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => setProfileSrc(ev.target.result)
    reader.readAsDataURL(file)
  }

  function removeProfile() {
    setProfileSrc('')
    if (profileInputRef.current) profileInputRef.current.value = ''
  }

  function removeIdProof() {
    setIdProofFile(null)
    if (idProofRef.current) idProofRef.current.value = ''
  }

  function removeLicense() {
    setLicenseFile(null)
    if (licenseRef.current) licenseRef.current.value = ''
  }

  return (
    <div style={{ display: 'flex', height: '100vh' }}>

      {/* Left Panel */}
      <div style={{
        width: '40%',
        background: '#F1F5F6',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        position: 'sticky',
        top: 0,
      }}>
        <img src={surgicalImg} alt="Illustration" style={{ maxWidth: '80%', marginBottom: '32px' }} />
        <h2 style={{ color: '#121212', fontSize: '20px', fontWeight: '600', marginBottom: '8px', textAlign: 'center' }}>
          Manage Your Healthcare Seamlessly
        </h2>
        <p style={{ color: '#757575', textAlign: 'center', fontSize: '14px' }}>
          Track patients, manage clinics, and improve care.
        </p>
      </div>

      {/* Right Panel */}
      <div style={{
        width: '60%',
        overflowY: 'auto',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        padding: '48px 40px',
      }}>
        <div style={{ width: '100%', maxWidth: '460px' }}>

          {/* STEP 1 */}
          {step === 1 && (
            <>
              <h2 style={{ color: '#121212', fontSize: '20px', fontWeight: '700', marginBottom: '4px' }}>
                Step 1: Setup Clinic Admin Profile
              </h2>
              <p style={{ color: '#757575', fontSize: '14px', marginBottom: '24px' }}>
                Provide your details to get started
              </p>

              {/* Profile Upload */}
              <div style={{ marginBottom: '20px' }}>
                <div
                  onClick={() => profileInputRef.current?.click()}
                  style={{
                    width: '72px', height: '72px',
                    borderRadius: '12px',
                    border: '2px dashed #d0d5dd',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden', background: '#f8fafc', cursor: 'pointer',
                    marginBottom: '8px',
                  }}
                >
                  {profileSrc
                    ? <img src={profileSrc} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <span style={{ fontSize: '26px', color: '#94a3b8' }}>+</span>
                  }
                </div>
                <input type="file" accept="image/*" ref={profileInputRef} style={{ display: 'none' }} onChange={handleProfileChange} />
                <button type="button" onClick={removeProfile} style={removeBtnStyle}>Remove</button>
              </div>

              {/* First Name */}
              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>First Name <span style={{ color: 'red' }}>*</span></label>
                <input
                  type="text" value={firstName} onChange={e => setFirstName(e.target.value)}
                  placeholder="Enter first name" style={inputStyle}
                />
              </div>

              {/* Last Name */}
              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Last Name <span style={{ color: 'red' }}>*</span></label>
                <input
                  type="text" value={lastName} onChange={e => setLastName(e.target.value)}
                  placeholder="Enter last name" style={inputStyle}
                />
              </div>

              {/* Phone */}
              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Mobile Phone <span style={{ color: 'red' }}>*</span></label>
                <input
                  type="text" value={phone} onChange={e => setPhone(formatPhone(e.target.value))}
                  placeholder="+1-212-456-7890" maxLength={15} style={inputStyle}
                />
              </div>

              {/* Role */}
              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Role <span style={{ color: 'red' }}>*</span></label>
                <select value={role} onChange={e => setRole(e.target.value)} style={inputStyle}>
                  <option value="">Select role</option>
                  <option>Admin</option>
                  <option>Doctor</option>
                  <option>Manager</option>
                </select>
              </div>

              {/* Locations Stepper */}
              <div style={{ marginBottom: '24px' }}>
                <label style={labelStyle}>No. of Locations</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button type="button" onClick={() => setLocations(l => Math.max(1, l - 1))} style={stepperBtnStyle}>−</button>
                  <input type="text" readOnly value={locations} style={{ ...inputStyle, width: '60px', textAlign: 'center', padding: '10px 8px' }} />
                  <button type="button" onClick={() => setLocations(l => l + 1)} style={stepperBtnStyle}>+</button>
                </div>
              </div>

              <button
                type="button"
                disabled={!step1Valid}
                onClick={() => { setStep(2); window.scrollTo({ top: 0 }) }}
                style={{ ...primaryBtnStyle, opacity: step1Valid ? 1 : 0.5, cursor: step1Valid ? 'pointer' : 'not-allowed' }}
              >
                Next
              </button>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <h2 style={{ color: '#121212', fontSize: '20px', fontWeight: '700', marginBottom: '4px' }}>
                Step 2: Upload Documents
              </h2>
              <p style={{ color: '#757575', fontSize: '14px', marginBottom: '24px' }}>
                Please upload required documents
              </p>

              {/* ID Proof */}
              <div style={{ marginBottom: '16px' }}>
                <label style={labelStyle}>Upload ID Proof <span style={{ color: 'red' }}>*</span></label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="file" ref={idProofRef}
                    onChange={e => setIdProofFile(e.target.files[0] || null)}
                    style={fileInputStyle}
                  />
                  <button type="button" onClick={removeIdProof} style={removeBtnStyle}>Remove</button>
                </div>
                {idProofFile && <span style={{ fontSize: '12px', color: '#16a34a', marginTop: '4px', display: 'block' }}>{idProofFile.name}</span>}
              </div>

              {/* License */}
              <div style={{ marginBottom: '16px' }}>
                <label style={labelStyle}>Upload License <span style={{ color: 'red' }}>*</span></label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="file" ref={licenseRef}
                    onChange={e => setLicenseFile(e.target.files[0] || null)}
                    style={fileInputStyle}
                  />
                  <button type="button" onClick={removeLicense} style={removeBtnStyle}>Remove</button>
                </div>
                {licenseFile && <span style={{ fontSize: '12px', color: '#16a34a', marginTop: '4px', display: 'block' }}>{licenseFile.name}</span>}
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                <button
                  type="button"
                  onClick={() => { setStep(1); window.scrollTo({ top: 0 }) }}
                  style={secondaryBtnStyle}
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!idProofFile || !licenseFile}
                  onClick={() => alert('Setup complete!')}
                  style={{
                    ...primaryBtnStyle,
                    opacity: (idProofFile && licenseFile) ? 1 : 0.5,
                    cursor: (idProofFile && licenseFile) ? 'pointer' : 'not-allowed',
                  }}
                >
                  Submit
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  fontSize: '14px',
  fontWeight: '500',
  color: '#121212',
  marginBottom: '6px',
}

const inputStyle = {
  width: '100%',
  padding: '10px 14px',
  border: '1px solid #d0d5dd',
  borderRadius: '8px',
  fontSize: '14px',
  color: '#121212',
  outline: 'none',
  background: '#fff',
  boxSizing: 'border-box',
}

const fileInputStyle = {
  flex: 1,
  padding: '8px 12px',
  border: '1px dashed #d0d5dd',
  borderRadius: '8px',
  fontSize: '13px',
  background: '#fafafa',
  cursor: 'pointer',
  boxSizing: 'border-box',
}

const primaryBtnStyle = {
  flex: 1,
  width: '100%',
  padding: '11px',
  background: '#145498',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  fontSize: '15px',
  fontWeight: '600',
  cursor: 'pointer',
}

const secondaryBtnStyle = {
  flex: 1,
  padding: '11px',
  background: '#fff',
  color: '#145498',
  border: '1px solid #145498',
  borderRadius: '8px',
  fontSize: '15px',
  fontWeight: '600',
  cursor: 'pointer',
}

const removeBtnStyle = {
  background: 'none',
  border: 'none',
  color: 'red',
  fontSize: '13px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
}

const stepperBtnStyle = {
  width: '36px',
  height: '36px',
  border: '1px solid #d0d5dd',
  background: '#f5f5f5',
  borderRadius: '8px',
  fontSize: '18px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}
