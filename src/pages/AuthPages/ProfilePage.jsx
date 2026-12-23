import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTitle } from '../../hooks/title';
import api from '../../api/axiosConfig';

import styles from '../../styles/ProfilePage.module.css';
import Menu from '../../components/Menu';
import ThemeToggle from '../../components/ThemeToggle';

const ArrowRight = () => (
  <svg className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="10 5 16 13 10 20" />
  </svg>
);

function ProfilePage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [accountOpen, setAccountOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  useTitle("Profile");

  const firstNameLetter = user?.first_name?.charAt(0)?.toUpperCase() || '';
  const lastNameLetter = user?.last_name?.charAt(0)?.toUpperCase() || '';

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');

    // Client-side validation
    if (!file.type.startsWith('image/')) {
      return setError('Please choose an image file.');
    }
    if (file.size > 5 * 1024 * 1024) {
      return setError('Image must be under 5MB.');
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('profile_pic', file);

    try {
      const response = await api.post('/profile-pic/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      // Update AuthContext so all components see the new picture
      updateUser({ profile_pic: response.data.profile_pic });
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemovePicture = async () => {
    // if (!window.confirm('Remove your profile picture?')) return;
    setUploading(true);
    try {
      await api.delete('/profile-pic/');
      updateUser({ profile_pic: null });
			setConfirmDelete(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to remove.');
			setConfirmDelete(false);
    } finally {
      setUploading(false);
    }
  };

  if (accountOpen) {
    return (
      <div className={styles.page}>
        <header className={styles.accHeader}>
          <button className={styles.backBtn} onClick={() => setAccountOpen(false)}>
            <ArrowRight />
          </button>
          <h2>All Accounts</h2>
        </header>
        <main className={styles.main}>
          {user?.accounts?.map((acc) => (
            <div key={acc.id} className={styles.accountRow}>
              <div>
                <h3>{acc.account_type.toUpperCase()} ACCOUNT</h3>
                <p>{acc.account_number}</p>
              </div>
              <h2>${Number(acc.balance).toLocaleString()}</h2>
            </div>
          ))}
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.div}>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            <ArrowRight />
          </button>
          <h2>Profile</h2>
        </div>
        <div className={styles.div}>
          <ThemeToggle />
          <Menu />
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.avatarCard}>
          <div className={styles.avatarWrapper}>
            {user?.profile_pic ? (
              <img src={user.profile_pic} alt="Profile" className={styles.avatarImg} />
            ) : (
              <div className={styles.avatar}>
                <p>{`${firstNameLetter}${lastNameLetter}`}</p>
              </div>
            )}

            {/* Camera overlay button */}
            <button
              className={styles.cameraBtn}
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              type="button"
              title="Change picture"
            >
              {uploading ? (
                <span className={styles.spinner}></span>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              )}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>

          {user?.profile_pic && (
            <button className={styles.removePicBtn} onClick={() => setConfirmDelete(true)} type="button">
              Remove picture
            </button>
          )}
					{confirmDelete && (
						<div className={styles.confirmOverlay} onClick={() => setConfirmDelete(false)}>
							<div className={styles.confirmCard} onClick={(e) => e.stopPropagation()}>
								<h4>Remove your profile picture?</h4>
								<p>This action cannot be undone.</p>
								<div className={styles.confirmActions}>
									<button
										className={styles.cancelBtn}
										onClick={() => setConfirmDelete(false)}
										type="button"
									>
										Cancel
									</button>
									<button
										className={styles.dangerBtn}
										onClick={() => handleRemovePicture()}
										disabled={uploading}
										type="button"
									>
										{uploading ? 'Removing...' : 'Remove'}
									</button>
								</div>
							</div>
						</div>
					)}

          {error && <p className={styles.errorText}>{error}</p>}
        </section>

        <section className={styles.userData}>
          <div className={styles.row}>
            <h3>Full Name</h3>
            <h1>{`${user?.first_name} ${user?.last_name}`}</h1>
          </div>
          <div className={styles.row}>
            <h3>Phone Number</h3>
            <h1>{user?.phone}</h1>
          </div>
          <div className={styles.row}>
            <h3>Email</h3>
            <h1>{user?.email}</h1>
          </div>
          <div
            className={`${styles.row} ${user?.kyc_tier === 3 ? '' : styles.clickable}`}
            onClick={user?.kyc_tier === 3 ? '' : () => navigate('/profile/kyc')}
          >
            <h3>KYC Tier</h3>
            <h1>
              Tier {user?.kyc_tier} {user?.kyc_tier === 3 ? '' : <ArrowRight />}
            </h1>
          </div>
          <div
            className={`${styles.row} ${styles.clickable}`}
            onClick={() => setAccountOpen(true)}
          >
            <h3>Accounts</h3>
            <h1>
              <ArrowRight />
            </h1>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ProfilePage;