import { useState } from 'react';
import ChatInterview from './ChatInterview';

export default function ChatDrawer() {
  const [open, setOpen] = useState(false);
  const [finished, setFinished] = useState(false);

  function handleEnd(data) {
    setFinished(true);
    console.log('Conversation ended:', data);
  }

  function handleOpen() {
    setOpen(true);
    setFinished(false);
  }

  return (
    <>
      {/* Floating button */}
      <button onClick={handleOpen} style={styles.fab} title="Try the interview">
        💬
      </button>

      {/* Backdrop */}
      {open && <div style={styles.backdrop} onClick={() => setOpen(false)} />}

      {/* Drawer */}
      <div style={{ ...styles.drawer, transform: open ? 'translateX(0)' : 'translateX(110%)' }}>
        {/* Drawer header */}
        <div style={styles.drawerHeader}>
          <span style={styles.drawerTitle}>Try the Interview</span>
          <button onClick={() => setOpen(false)} style={styles.closeBtn}>✕</button>
        </div>

        {/* Chat */}
        <div style={styles.drawerBody}>
          {finished ? (
            <div style={styles.doneBox}>
              <div style={styles.doneIcon}>✅</div>
              <p style={styles.doneText}>Interview complete!</p>
              <p style={styles.doneSub}>The candidate was saved to the dashboard.</p>
              <button onClick={() => { setFinished(false); }} style={styles.retryBtn}>
                Start Again
              </button>
            </div>
          ) : (
            <ChatInterview key={finished} onConversationEnd={handleEnd} />
          )}
        </div>
      </div>
    </>
  );
}

const styles = {
  fab: {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    border: 'none',
    background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
    fontSize: '1.4rem',
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(124,58,237,0.45)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'transform 0.15s, box-shadow 0.15s',
  },
  backdrop: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15,10,30,0.35)',
    zIndex: 1001,
    backdropFilter: 'blur(2px)',
  },
  drawer: {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    width: '420px',
    maxWidth: '95vw',
    background: '#f8f7ff',
    boxShadow: '-8px 0 40px rgba(124,58,237,0.15)',
    zIndex: 1002,
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  drawerHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1rem 1.25rem',
    borderBottom: '1px solid #ede9fe',
    background: '#fff',
    // purple→gold top line
    borderTop: '3px solid transparent',
    backgroundImage: 'linear-gradient(#fff, #fff), linear-gradient(90deg, #7c3aed, #d4a017)',
    backgroundOrigin: 'border-box',
    backgroundClip: 'padding-box, border-box',
  },
  drawerTitle: {
    fontWeight: 700,
    fontSize: '0.95rem',
    color: '#1f1535',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    fontSize: '1rem',
    cursor: 'pointer',
    color: '#7c6f8e',
    padding: '0.2rem 0.4rem',
    borderRadius: '6px',
    lineHeight: 1,
  },
  drawerBody: {
    flex: 1,
    overflow: 'hidden',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
  },
  doneBox: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    textAlign: 'center',
    padding: '2rem',
  },
  doneIcon: {
    fontSize: '3rem',
  },
  doneText: {
    fontWeight: 700,
    fontSize: '1.1rem',
    color: '#1f1535',
    margin: 0,
  },
  doneSub: {
    color: '#7c6f8e',
    fontSize: '0.875rem',
    margin: 0,
  },
  retryBtn: {
    marginTop: '0.5rem',
    padding: '0.55rem 1.4rem',
    borderRadius: '999px',
    border: 'none',
    background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.875rem',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(124,58,237,0.3)',
  },
};
