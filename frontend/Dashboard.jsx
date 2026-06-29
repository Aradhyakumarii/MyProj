import { useState } from 'react';
import Alert from './Alert';
import DonorCard from './DonorCard';
import HospitalCard from './HospitalCard';
import LoadingSpinner from './LoadingSpinner';
import { donorService, hospitalService } from './api';
import styles from './Dashboard.module.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

function Dashboard() {
  const [donorForm, setDonorForm] = useState({
    name: '',
    email: '',
    contact: '',
    bloodGroup: 'A+',
    city: '',
  });
  const [donorErrors, setDonorErrors] = useState({});
  const [donorLoading, setDonorLoading] = useState(false);
  const [donorAlert, setDonorAlert] = useState({ type: '', message: '' });

  const [searchBloodGroup, setSearchBloodGroup] = useState('A+');
  const [donors, setDonors] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchAlert, setSearchAlert] = useState({ type: '', message: '' });
  const [hasSearched, setHasSearched] = useState(false);

  const [searchCity, setSearchCity] = useState('');
  const [hospitals, setHospitals] = useState([]);
  const [hospitalLoading, setHospitalLoading] = useState(false);
  const [hospitalAlert, setHospitalAlert] = useState({ type: '', message: '' });
  const [hasHospitalSearched, setHasHospitalSearched] = useState(false);

  const validateDonorForm = () => {
    const errors = {};
    if (!donorForm.name.trim()) errors.name = 'Name is required';
    if (!donorForm.email.trim()) errors.email = 'Email is required';
    if (!/^\d{10}$/.test(donorForm.contact)) errors.contact = 'Enter a valid 10-digit contact';
    if (!donorForm.city.trim()) errors.city = 'City is required';
    setDonorErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleDonorChange = (e) => {
    const { name, value } = e.target;
    setDonorForm((prev) => ({ ...prev, [name]: value }));
    setDonorErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleDonorRegister = async (e) => {
    e.preventDefault();
    if (!validateDonorForm()) return;

    setDonorLoading(true);
    setDonorAlert({ type: '', message: '' });

    try {
      const { data } = await donorService.register(donorForm);
      setDonorAlert({ type: 'success', message: data.message });
      setDonorForm({ name: '', email: '', contact: '', bloodGroup: 'A+', city: '' });
    } catch (err) {
      setDonorAlert({
        type: 'error',
        message: err.response?.data?.message || 'Failed to register donor',
      });
    } finally {
      setDonorLoading(false);
    }
  };

  const handleDonorSearch = async (e) => {
    e.preventDefault();
    setSearchLoading(true);
    setSearchAlert({ type: '', message: '' });
    setHasSearched(true);

    try {
      const { data } = await donorService.search(searchBloodGroup);
      setDonors(data);
      if (data.length === 0) {
        setSearchAlert({ type: 'info', message: `No donors found for blood group ${searchBloodGroup}` });
      }
    } catch (err) {
      setSearchAlert({
        type: 'error',
        message: err.response?.data?.message || 'Failed to search donors',
      });
      setDonors([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleHospitalSearch = async (e) => {
    e.preventDefault();
    if (!searchCity.trim()) {
      setHospitalAlert({ type: 'error', message: 'Please enter a city name' });
      return;
    }

    setHospitalLoading(true);
    setHospitalAlert({ type: '', message: '' });
    setHasHospitalSearched(true);

    try {
      const { data } = await hospitalService.search(searchCity);
      setHospitals(data);
      if (data.length === 0) {
        setHospitalAlert({ type: 'info', message: `No hospitals found in ${searchCity}` });
      }
    } catch (err) {
      setHospitalAlert({
        type: 'error',
        message: err.response?.data?.message || 'Failed to search hospitals',
      });
      setHospitals([]);
    } finally {
      setHospitalLoading(false);
    }
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>Dashboard</h1>
        <p>Manage donors, search blood availability, and find hospitals</p>
      </div>

      <div className={styles.grid}>
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardIcon}>🩸</span>
            <h2>Donor Registration</h2>
          </div>
          <Alert
            type={donorAlert.type}
            message={donorAlert.message}
            onClose={() => setDonorAlert({ type: '', message: '' })}
          />
          <form onSubmit={handleDonorRegister} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={donorForm.name} onChange={handleDonorChange}
                placeholder="Full name" className={donorErrors.name ? styles.inputError : ''} />
              {donorErrors.name && <span className={styles.error}>{donorErrors.name}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="donorEmail">Email</label>
              <input id="donorEmail" name="email" type="email" value={donorForm.email}
                onChange={handleDonorChange} placeholder="Email address"
                className={donorErrors.email ? styles.inputError : ''} />
              {donorErrors.email && <span className={styles.error}>{donorErrors.email}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="contact">Contact</label>
              <input id="contact" name="contact" value={donorForm.contact} onChange={handleDonorChange}
                placeholder="10-digit mobile number" className={donorErrors.contact ? styles.inputError : ''} />
              {donorErrors.contact && <span className={styles.error}>{donorErrors.contact}</span>}
            </div>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label htmlFor="bloodGroup">Blood Group</label>
                <select id="bloodGroup" name="bloodGroup" value={donorForm.bloodGroup} onChange={handleDonorChange}>
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <label htmlFor="city">City</label>
                <input id="city" name="city" value={donorForm.city} onChange={handleDonorChange}
                  placeholder="City" className={donorErrors.city ? styles.inputError : ''} />
                {donorErrors.city && <span className={styles.error}>{donorErrors.city}</span>}
              </div>
            </div>
            <button type="submit" className={styles.btn} disabled={donorLoading}>
              {donorLoading ? 'Registering...' : 'Register Donor'}
            </button>
          </form>
        </section>

        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardIcon}>🔍</span>
            <h2>Search Donors</h2>
          </div>
          <Alert
            type={searchAlert.type}
            message={searchAlert.message}
            onClose={() => setSearchAlert({ type: '', message: '' })}
          />
          <form onSubmit={handleDonorSearch} className={styles.searchForm}>
            <div className={styles.field}>
              <label htmlFor="searchBloodGroup">Blood Group</label>
              <select id="searchBloodGroup" value={searchBloodGroup}
                onChange={(e) => setSearchBloodGroup(e.target.value)}>
                {BLOOD_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
            <button type="submit" className={styles.btn} disabled={searchLoading}>
              {searchLoading ? 'Searching...' : 'Search Donors'}
            </button>
          </form>
          {searchLoading && <LoadingSpinner />}
          {hasSearched && !searchLoading && donors.length > 0 && (
            <div className={styles.results}>
              <p className={styles.resultCount}>{donors.length} donor(s) found</p>
              <div className={styles.resultGrid}>
                {donors.map((donor, idx) => (
                  <DonorCard key={idx} donor={donor} />
                ))}
              </div>
            </div>
          )}
        </section>

        <section className={`${styles.card} ${styles.fullWidth}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardIcon}>🏥</span>
            <h2>Hospital Availability</h2>
          </div>
          <Alert
            type={hospitalAlert.type}
            message={hospitalAlert.message}
            onClose={() => setHospitalAlert({ type: '', message: '' })}
          />
          <form onSubmit={handleHospitalSearch} className={styles.searchForm}>
            <div className={styles.field}>
              <label htmlFor="searchCity">City</label>
              <input id="searchCity" value={searchCity} onChange={(e) => setSearchCity(e.target.value)}
                placeholder="e.g. Delhi, Mumbai, Bangalore" />
            </div>
            <button type="submit" className={styles.btnSecondary} disabled={hospitalLoading}>
              {hospitalLoading ? 'Searching...' : 'Find Hospitals'}
            </button>
          </form>
          {hospitalLoading && <LoadingSpinner />}
          {hasHospitalSearched && !hospitalLoading && hospitals.length > 0 && (
            <div className={styles.results}>
              <p className={styles.resultCount}>{hospitals.length} hospital(s) found</p>
              <div className={styles.resultGrid}>
                {hospitals.map((hospital, idx) => (
                  <HospitalCard key={idx} hospital={hospital} />
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
