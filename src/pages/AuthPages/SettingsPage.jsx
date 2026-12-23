import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTitle } from '../../hooks/title';
import api from '../../api/axiosConfig';
import styles from '../../styles/SettingsPage.module.css';
import Menu from '../../components/Menu';
import ThemeToggle from '../../components/ThemeToggle';

const ArrowRight = () => (
  <svg className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="10 5 16 13 10 20" />
  </svg>
)

function SettingsPage() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');

  // Profile state
  const [profileData, setProfileData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
  });
  const timer = setTimeout(() => {
    setProfileData({
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      phone: user?.phone || '',
      bio: user?.bio || '',
    })

    clearTimeout(timer);
  }, 200);
  const [profileMsg, setProfileMsg] = useState('');

  // PIN reset state
  const [pinData, setPinData] = useState({ otp_code: '', new_pin: '', confirm_pin: '' });
  const [otpFormOpen, setOTPFormOpen] = useState(false);
  const [tPinData, setTPinData] = useState({ otp_code: '', new_pin: '', confirm_pin: '' });
  const [trxOtpFormOpen, setTrxOtpFormOpen] = useState(false);
  const [pinMsg, setPinMsg] = useState('');
  const [pinTrxMsg, setPinTrxMsg] = useState('');

  useTitle("Settings");

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await api.patch('/me/update/', profileData);
      updateUser(response.data);
      setProfileMsg('Profile updated successfully.');
      setTimeout(() => setProfileMsg(''), 3000);
    } catch (err) {
      setProfileMsg(err.response?.data?.error || 'Update failed.');
    }
  };
  const handlePinRequest = async (e) => {
    e.preventDefault();
    try {
      await api.post('/apin-reset/request/', { identifier: user.email });
      setPinMsg('A verification code has been sent to your email.');
      setOTPFormOpen(true);
    } catch (err) {
      const serverMessage = err.response?.data?.error;

      let userMessage =  'Failed to send OTP.';
      if (serverMessage?.includes('brevo')) userMessage = "Failed to send OTP. Make sure you have a good internet connection.";
      else if (serverMessage?.includes('1 minute')) userMessage = "Too many requests. Please try again in 1 minute.";
      else if (serverMessage) userMessage = serverMessage;
      setPinMsg(userMessage);
    }
  };
  const handleTPinRequest = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tpin-reset/request/', { identifier: user.email });
      setPinTrxMsg('A verification code has been sent to your email.');
      setTrxOtpFormOpen(true);
    } catch (err) {
      const serverMessage = err.response?.data?.error;

      let userMessage =  'Failed to send OTP.';
      if (serverMessage?.includes('brevo')) userMessage = "Failed to send OTP. Make sure you have a good internet connection.";
      else if (serverMessage?.includes('1 minute')) userMessage = "Too many requests. Please try again in 1 minute.";
      else if (serverMessage) userMessage = serverMessage;
      setPinTrxMsg(userMessage);
    }
  };
  const handlePinReset = async (e) => {
    e.preventDefault();
    if (pinData.new_pin !== pinData.confirm_pin) {
      return setPinMsg('New PINs do not match.');
    }
    if (pinData.new_pin.length !== 6) {
      return setPinMsg('Account PINs must be 6 digits.');
    }
    try {
      const response = await api.post('/apin-reset/request/confirm/', {
        identifier: user.email,
        otp_code: pinData.otp_code,
        new_pin: pinData.new_pin,
        confirm_pin: pinData.confirm_pin,
      });
      setPinMsg(response.data.message || "Pin updated.")
    } catch (err) {
      const serverMessage = err.response?.data?.error;

      const arrayCheck = Array.isArray(serverMessage) ? serverMessage[0] : serverMessage || "Failed to fetch"
      setPinMsg(arrayCheck);
    }
  };
  const handleTPinReset = async (e) => {
    e.preventDefault();
    if (tPinData.new_pin !== tPinData.confirm_pin) {
      return setPinTrxMsg('New PINs do not match.');
    }
    if (tPinData.new_pin.length !== 4) {
      return setPinTrxMsg('Transaction PINs must be 4 digits.');
    }
    try {
      const response = await api.post('/tpin-reset/request/confirm/', {
        identifier: user.email,
        otp_code: tPinData.otp_code,
        new_pin: tPinData.new_pin,
        confirm_pin: tPinData.confirm_pin,
      });
      setTrxOtpFormOpen(response.data.message || "Pin updated.")
    } catch (err) {
      const serverMessage = err.response?.data?.error;

      const arrayCheck = Array.isArray(serverMessage) ? serverMessage[0] : serverMessage || "Failed to fetch"
      setPinTrxMsg(arrayCheck);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setPinMsg("");
      setPinTrxMsg("");
    }, 5000)
    return () => clearTimeout(timer);
  }, [pinMsg, pinTrxMsg])

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.div}>
          <button onClick={() => navigate(-1)} className={styles.backBtn}><ArrowRight /></button>
          <h2>Settings</h2>
        </div>
        <div className={styles.div}>
          <ThemeToggle />
          <Menu />
        </div>
      </header>

      <div className={styles.layout}>
        {/* Sidebar Navigation */}
        <aside className={styles.sidebar}>
          <button
            className={activeTab === 'profile' ? styles.active : ''}
            onClick={() => setActiveTab('profile')}
          >
            Profile
          </button>
          <button
            className={activeTab === 'security' ? styles.active : ''}
            onClick={() => setActiveTab('security')}
          >
            Security
          </button>
          <button
            className={activeTab === 'kyc' ? styles.active : ''}
            onClick={() => setActiveTab('kyc')}
          >
            KYC Status
          </button>
          <button
            className={activeTab === 'preferences' ? styles.active : ''}
            onClick={() => setActiveTab('preferences')}
          >
            Preferences
          </button>
          <button className={styles.danger} onClick={logout}>
            Log Out
          </button>
        </aside>

        {/* Content Area */}
        <main className={styles.content}>
          {activeTab === 'profile' && (
            <section>
              <h2>Profile Information</h2>
              <p className={styles.subtitle}>Update your personal details.</p>
              <form onSubmit={handleProfileUpdate} className={styles.form}>
                <div className={styles.row}>
                  <div className={styles.inputGroup}>
                    <label>First Name</label>
                    <input
                      type="text"
                      value={profileData.first_name}
                      onChange={(e) => setProfileData({ ...profileData, first_name: e.target.value })}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>Last Name</label>
                    <input
                      type="text"
                      value={profileData.last_name}
                      onChange={(e) => setProfileData({ ...profileData, last_name: e.target.value })}
                    />
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <label>Email (cannot be changed)</label>
                  <input type="email" value={user?.email || ''} disabled />
                </div>
                <div className={styles.inputGroup}>
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Bio</label>
                  <textarea
                    rows="3"
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    placeholder="Tell us about yourself..."
                  />
                </div>
                {profileMsg && <p className={styles.success}>{profileMsg}</p>}
                <button type="submit" className={styles.primaryBtn}>Save Changes</button>
              </form>
            </section>
          )}

          {activeTab === 'security' && (
            <section>
              <h2>Security</h2>
              <p className={styles.subtitle}>Manage your account PIN and security settings.</p>
              <h2>Account Pin Reset</h2>
              {otpFormOpen ? <form onSubmit={handlePinReset} className={styles.form}>
                <div className={styles.inputGroup}>
                  <label>OTP Code</label>
                  <input
                    type="text"
                    value={pinData.otp_code}
                    onChange={(e) => setPinData({ ...pinData, otp_code: e.target.value })}
                    placeholder='Enter OTP code...'
                    autoComplete="off"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>New Account PIN</label>
                  <input
                    type="password"
                    maxLength={6}
                    value={pinData.new_pin}
                    onChange={(e) => setPinData({ ...pinData, new_pin: e.target.value })}
                    placeholder='6-digit pin...'
                    autoComplete="off"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Confirm New PIN</label>
                  <input
                    type="password"
                    maxLength={6}
                    value={pinData.confirm_pin}
                    onChange={(e) => setPinData({ ...pinData, confirm_pin: e.target.value })}
                    placeholder='******'
                    autoComplete="off"
                  />
                </div>
                {pinMsg && <p className={styles.info}>{pinMsg}</p>}
                <button type="submit" className={styles.primaryBtn}>Reset Account PIN</button>
              </form> : <><p className={styles.info}>Click the button to get an OTP for verification.</p><button onClick={handlePinRequest} className={styles.primaryBtn}>Reset Account PIN</button>{pinMsg && <p className={styles.info}>{pinMsg}</p>}</>}
              <h2 style={{ marginTop: 40 }}>Transaction Pin Reset</h2>
              {trxOtpFormOpen ? <form onSubmit={handleTPinReset} className={styles.form}>
                <div className={styles.inputGroup}>
                  <label>OTP Code</label>
                  <input
                    type="text"
                    value={tPinData.otp_code}
                    onChange={(e) => setTPinData({ ...tPinData, otp_code: e.target.value })}
                    placeholder='Enter OTP code...'
                    autoComplete="off"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>New Transaction PIN</label>
                  <input
                    type="password"
                    maxLength={4}
                    value={tPinData.new_pin}
                    onChange={(e) => setTPinData({ ...tPinData, new_pin: e.target.value })}
                    placeholder='4-digit pin...'
                    autoComplete="off"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Confirm New Transaction PIN</label>
                  <input
                    type="password"
                    maxLength={4}
                    value={tPinData.confirm_pin}
                    onChange={(e) => setTPinData({ ...tPinData, confirm_pin: e.target.value })}
                    placeholder='****'
                    autoComplete="off"
                  />
                </div>
                {pinTrxMsg && <p className={styles.info}>{pinTrxMsg}</p>}
                <button type="submit" className={styles.primaryBtn}>Reset Transaction PIN</button>
              </form> : <><p className={styles.info}>Click the button to get an OTP for verification.</p><button onClick={handleTPinRequest} className={styles.primaryBtn}>Reset Transaction PIN</button>{pinTrxMsg && <p className={styles.info}>{pinTrxMsg}</p>}</>}
            </section>
          )}

          {activeTab === 'kyc' && (
            <section>
              <h2>KYC Status</h2>
              <p className={styles.subtitle}>Your verification level determines your account limits.</p>
              <div className={styles.kycCard}>
                <h3>Current Tier: Tier {user?.kyc_tier}</h3>
                <p>{user?.kyc_tier === 3 ? 'Your account is fully verified.' : 'Complete verification to increase your limits.'}</p>
                {user?.kyc_tier < 3 && (
                  <button onClick={() => navigate('/profile/kyc')} className={styles.primaryBtn}>
                    Upgrade Now
                  </button>
                )}
              </div>
            </section>
          )}

          {activeTab === 'preferences' && (
            <section>
              <h2>Preferences</h2>
              <p className={styles.subtitle}>Customize your banking experience.</p>
              <div className={styles.preferenceList}>
                <div className={styles.preference}>
                  <div>
                    <h4>Email Notifications</h4>
                    <p>Receive transaction alerts and updates.</p>
                  </div>
                  <label className={styles.switch}>
                    <input type="checkbox" defaultChecked />
                    <span className={styles.slider}></span>
                  </label>
                </div>
                <div className={styles.preference}>
                  <div>
                    <h4>Hide Balance by Default</h4>
                    <p>Always hide your balance when opening the app.</p>
                  </div>
                  <label className={styles.switch}>
                    <input type="checkbox" />
                    <span className={styles.slider}></span>
                  </label>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default SettingsPage;