import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Cloud, CloudOff, RefreshCw, LogOut, UserRound } from 'lucide-react';
import { GOOGLE_CLIENT_ID } from '../lib/syncConfig';
import { subscribe, getStatus, getEmail, signInWithGoogle, signOut, deleteAccount } from '../lib/sync';
import { openFriends, leaveBoards, dropWaitingRounds } from '../lib/boards';

const GIS_SRC = 'https://accounts.google.com/gsi/client';

// Google's script is only needed while signed out, and only once the account
// menu opens: loaded with the page it took 100 KB from each game's data on a
// slow phone (Who am I 4.66 s to its first screen, 3.69 s without it;
// 2026-10-24). Signed-in visits never fetch it.
let gisPromise = null;
function loadGis() {
  gisPromise ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = GIS_SRC;
    s.async = true;
    s.onload = () => resolve(window.google);
    s.onerror = () => {
      gisPromise = null;
      reject(new Error('Google sign-in could not load.'));
    };
    document.head.appendChild(s);
  });
  return gisPromise;
}

const LABELS = {
  idle: { icon: Cloud, text: 'Synced' },
  syncing: { icon: RefreshCw, text: 'Syncing' },
  offline: { icon: CloudOff, text: 'Offline' }
};

/**
 * The account area: one button that opens a small menu with sync status,
 * sign in / sign out, and the actions that delete things, each a danger text
 * button behind a two-step confirm, in the menu rather than a dialog:
 *   - Reset progress: saved progress, on every signed-in device. Leaderboard
 *     results stay.
 *   - Remove me from the leaderboards (signed in): nickname, results, friends
 *     and groups. Progress stays.
 *   - Delete my account (signed in): both of those on the server, plus the
 *     account itself. Progress on this device stays.
 */
export default function AccountButton({ onReset }) {
  const status = useSyncExternalStore(subscribe, getStatus);
  const buttonRef = useRef(null);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const rendered = useRef(false);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);
  // Which danger action is waiting for its second tap: a DANGER key, or null.
  const [confirming, setConfirming] = useState(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState(null);

  const signedOut = status === 'signed-out';

  useEffect(() => {
    // The button div unmounts on sign-in, so a later sign-out draws it again.
    if (!signedOut) rendered.current = false;
    if (!signedOut || !open || rendered.current || !GOOGLE_CLIENT_ID) return;
    let cancelled = false;
    setError(null);
    loadGis()
      .then((google) => {
        if (cancelled || !buttonRef.current) return;
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: ({ credential }) => {
            setError(null);
            signInWithGoogle(credential).catch((err) => setError(err.message));
          }
        });
        // Google's button cannot be restyled, only clipped to our corner radius.
        google.accounts.id.renderButton(buttonRef.current, {
          theme: 'filled_black', size: 'large', shape: 'rectangular', text: 'signin'
        });
        rendered.current = true;
      })
      .catch((err) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, [signedOut, open]);

  // Close on Escape (focus returns to the button) or a click outside the menu.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setConfirming(null);
        triggerRef.current?.focus();
      }
    };
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
        setConfirming(null);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  const { icon: StatusIcon, text: statusText } = signedOut ? { icon: UserRound, text: 'Sign in' } : LABELS[status] || LABELS.idle;
  const danger = {
    reset: {
      label: 'Reset progress',
      // Signed in, a reset syncs like any other change, so say so.
      ask: signedOut
        ? 'Clear all saved progress on this device? This cannot be undone.'
        : 'Clear all saved progress on every device signed in to this account? This cannot be undone. Your leaderboard results stay.',
      confirm: 'Clear progress',
      // Reloads the page, so nothing after it runs.
      run: async () => onReset()
    },
    boards: {
      label: 'Remove me from the leaderboards',
      ask: 'Remove your nickname, results, friends and groups from the leaderboards? This cannot be undone. Your progress stays, and rounds you finish from now on are posted again.',
      confirm: 'Remove me',
      done: 'You are off the leaderboards.',
      run: leaveBoards
    },
    account: {
      label: 'Delete my account',
      ask: 'Delete your account? Your email, your synced progress and everything of yours on the leaderboards are removed from the server, and every device is signed out. This cannot be undone. Progress on this device stays.',
      confirm: 'Delete account',
      run: async () => {
        const email = getEmail();
        await deleteAccount();
        dropWaitingRounds(email);
      }
    }
  };
  const asked = confirming && danger[confirming];
  const runDanger = async () => {
    setBusy(true);
    setNote(null);
    try {
      await asked.run();
      setNote(asked.done || null);
    } catch (err) {
      setNote(err.message);
    }
    setBusy(false);
    setConfirming(null);
  };

  return (
    <div className="account" ref={rootRef}>
      <button
        ref={triggerRef}
        className="account-trigger"
        aria-expanded={open}
        aria-controls="account-panel"
        aria-label={signedOut ? 'Account' : `Account, ${statusText.toLowerCase()}`}
        onClick={() => {
          setOpen((o) => !o);
          setConfirming(null);
        }}
      >
        <StatusIcon size={18} strokeWidth={1.75} className={status === 'syncing' ? 'spin' : undefined} aria-hidden="true" />
        <span className="account-trigger-text">{statusText}</span>
      </button>

      <div className="account-panel" id="account-panel" hidden={!open}>
        {signedOut ? (
          <p className="account-who">
            {GOOGLE_CLIENT_ID
              ? 'Sign in to sync your progress across devices.'
              : 'Your progress is saved on this device.'}
          </p>
        ) : (
          <p className="account-who">
            Signed in as <strong>{getEmail()}</strong>. {statusText}.
          </p>
        )}

        {signedOut && GOOGLE_CLIENT_ID && (
          <div className="account-signin">
            <div className="account-signin-btn" ref={buttonRef} />
            {error && <span className="account-error">{error}</span>}
          </div>
        )}

        {!signedOut && (
          <button
            className="btn btn-secondary"
            onClick={() => {
              openFriends();
              setOpen(false);
            }}
          >
            Friends and leaderboards
          </button>
        )}

        {!signedOut && (
          <button
            className="btn btn-secondary"
            aria-label="Sign out"
            title="Sign out (progress stays on this device)"
            onClick={() => {
              signOut();
              setOpen(false);
            }}
          >
            <LogOut size={16} strokeWidth={1.75} aria-hidden="true" /> Sign out
          </button>
        )}

        <div className="account-danger">
          {asked ? (
            <>
              <p>{asked.ask}</p>
              <div className="account-danger-row">
                <button className="btn btn-danger-text" disabled={busy} onClick={runDanger}>{asked.confirm}</button>
                <button className="btn btn-tertiary" disabled={busy} onClick={() => setConfirming(null)}>Cancel</button>
              </div>
            </>
          ) : (
            <>
              {note && <p role="status">{note}</p>}
              {Object.entries(danger)
                .filter(([key]) => key === 'reset' || !signedOut)
                .map(([key, d]) => (
                  <button
                    key={key}
                    className="btn btn-danger-text"
                    onClick={() => {
                      setNote(null);
                      setConfirming(key);
                    }}
                  >
                    {d.label}
                  </button>
                ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
