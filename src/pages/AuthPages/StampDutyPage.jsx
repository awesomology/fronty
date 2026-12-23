import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axiosConfig'
import { useError } from '../../context/ErrorContext'
import { useTitle } from '../../hooks/title'

import ChargeModal from '../../components/ChargeModal'
import ThemeToggle from '../../components/ThemeToggle'
import styles from '../../styles/StampDutyPage.module.css'
import LoadingOverlay from '../../ui/LoadingOverlay'
import Menu from '../../components/Menu'

const ArrowRight = () => (
  <svg className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="10 5 16 13 10 20" />
  </svg>
)

function StampDutyPage() {
  const { getErrorMessage } = useError();
  const navigate = useNavigate();
  const [trxData, setTrxData] = useState();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const numericAmount = Number(String(trxData?.amount ?? 0).replace(/,/g, '')) || 0;
  
  useTitle("Stamp Duty");
  
  useEffect(() => {
    const handleOnLoad = async () => {
      try {
        const initResponse = await api.get('/transfer/pre-two/');
        if (initResponse.data.message === "Sent" || initResponse.data.message === "Pending") {
          setPending(true);
          setMessage("We are waiting to receive the payment.");
          return;
        }
        if (initResponse.data.message === "Success") {
          setPending(true);
          setMessage("The stamp duty for your last transaction has been approved.")
        }

        const response = await api.get('/transfer/two/');
        if (response.data.message) setTrxData(response.data?.transfer);
        else setError(response.data.error || "Something went wrong. Please try again.")
      } catch (err) {
        setError(getErrorMessage(err, "Transaction not found."));
      } finally {
        setLoading(false);
      }
    }
    handleOnLoad();
  }, []);

  const handleModalButton = async () => {
    try {
      const response = await api.get('/transfer/post-two/');
      if (response.data.message) {
        setModalOpen(false);
        navigate("/notifications");
      } else setError(response.data.error || "Something went wrong. Please try again.")
    } catch (err) {
      setError(getErrorMessage(err, "Failed to load transfer data."));
      setModalOpen(false);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <LoadingOverlay />
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.div}>
          <button onClick={() => navigate(-1)} className={styles.backBtn}><ArrowRight /></button>
          <h2>Stamp Duty</h2>
        </div>
        <div className={styles.div}>
          <ThemeToggle />
          <Menu />
        </div>
      </header>
      <main className={styles.main}>
        {modalOpen && 
          <ChargeModal
           modalOpen={modalOpen}
           onClose={() => setModalOpen(false)}
           onNextClose={handleModalButton}
           amount={50}
           currency="USD"
           isStamp={true}
          />
        }
        {error ? <p className={styles.error}>{error}</p> :
         pending ? <p className={styles.message}>{message}</p> : (
          <div className={styles.column}>
            <div className={styles.row}>
              <div className={styles.box}>
                <h4>Sender Detail</h4>
                <div><h2>Name</h2><h1>{trxData.account_fname + " " + trxData.account_lname}</h1></div>
                <div><h2>Account Number</h2><h1>{trxData.account_number}</h1></div>
              </div>
              <div className={styles.box}>
                <h4>Receiver Detail</h4>
                <div><h2>Name</h2><h1>{trxData.counterparty_name}</h1></div>
                <div><h2>Account Number</h2><h1>{trxData.counterparty_number}</h1></div>
              </div>
            </div>
            <div className={styles.center}>
              <div className={styles.box}>
                <h4>Transaction Detail</h4>
                <div><h2>Amount</h2><h1>{trxData.amount}</h1></div>
                <div><h2>Transaction Fee</h2><h1>RECEIVED</h1></div>
                <div><h2>Stamp Duty</h2><h1>{trxData.status.toUpperCase()}</h1></div>
              </div>
              <button onClick={() => setModalOpen(true)}>Proceed to pay</button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default StampDutyPage