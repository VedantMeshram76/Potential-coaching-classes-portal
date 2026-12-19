import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AppContext } from './AppContext';
import Navbar from '../components/Navbar';
import { subscribeToPush } from '../utils/subscribePush';

function formatTimeAgo(dateString) {
  const date = new Date(dateString);
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);

  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} hr ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays} days ago`;
}

export default function Notifications() {
  const { backendUrl, userData } = useContext(AppContext);

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enablingPush, setEnablingPush] = useState(false);
  const [pushEnabled, setPushEnabled] = useState(
    typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'granted'
  );

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      axios.defaults.withCredentials = true;
      const { data } = await axios.get(`${backendUrl}/api/notifications`);
      if (data.success) {
        setNotifications(data.notifications || []);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [backendUrl]);

  useEffect(() => {
    if (pushEnabled && backendUrl) {
      subscribeToPush(backendUrl).catch((err) => {
        console.error('Auto-sync push failed:', err);
        setPushEnabled(false);
      });
    }
  }, [backendUrl]);

  const handleEnablePush = async () => {
    try {
      setEnablingPush(true);
      await subscribeToPush(backendUrl);
      setPushEnabled(true);
      toast.success('Device alerts enabled!');
    } catch (error) {
      toast.error(error.message || 'Could not enable notifications');
    } finally {
      setEnablingPush(false);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.put(
        `${backendUrl}/api/notifications/mark-all-read`
      );
      if (data.success) {
        setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
        toast.success('All marked as read');
      }
    } catch (error) {
      toast.error('Failed to mark as read');
    }
  };

  const handleSingleRead = async (id, isRead) => {
    if (isRead) return;
    try {
      axios.defaults.withCredentials = true;
      await axios.put(`${backendUrl}/api/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Delete this notification for all students?')) return;
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.delete(
        `${backendUrl}/api/notifications/${id}`
      );
      if (data.success) {
        setNotifications((prev) => prev.filter((n) => n._id !== id));
        toast.success('Notification deleted');
      }
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="min-h-screen bg-[#f4f4f5] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e]">
      <Navbar />

      {/* Dark Hero Header */}
      <header className="bg-[#18181b] px-6 pt-12 pb-24 text-white">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-[42px]">
            Notifications
          </h1>
          <p className="mt-2.5 text-sm text-[#d4d4d8] sm:text-base">
            Messages from Potential Coaching Classes.
          </p>
        </div>
      </header>

      {/* Overlapping White Card Container */}
      <main className="mx-auto -mt-14 max-w-4xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:p-8">
          {/* Top Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-6">
            {/* Left Pill */}
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-[#1c1c1e] px-5 py-2 text-sm font-bold text-white">
                All ({notifications.length})
              </span>

              <button
                type="button"
                onClick={handleEnablePush}
                disabled={enablingPush}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  pushEnabled
                    ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                    : 'border border-[#c8102e]/30 bg-[#fae8eb] text-[#c8102e] hover:bg-[#c8102e] hover:text-white'
                }`}
              >
                {pushEnabled
                  ? 'Device alerts on'
                  : enablingPush
                    ? 'Enabling...'
                    : 'Enable device alerts'}
              </button>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-5">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  className="cursor-pointer text-sm font-bold text-[#c8102e] hover:underline"
                >
                  Mark all as read
                </button>
              )}

              {userData?.role === 'admin' && (
                <Link
                  to="/admin/send-notification"
                  className="rounded-xl bg-[#c8102e] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#a50d25]"
                >
                  Send notification
                </Link>
              )}
            </div>
          </div>

          {/* Messages Feed */}
          <div className="mt-6 space-y-6">
            {loading ? (
              <p className="py-10 text-center text-sm text-[#52525b]">
                Loading messages...
              </p>
            ) : notifications.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-200 py-12 text-center">
                <p className="text-base font-bold text-[#1c1c1e]">
                  No notifications yet
                </p>
                <p className="mt-1 text-sm text-[#52525b]">
                  Updates from Potential Coaching Classes will appear here.
                </p>
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item._id}
                  onClick={() => handleSingleRead(item._id, item.isRead)}
                  className="flex cursor-pointer items-start gap-4"
                >
                  {/* Circular Red Admin Avatar */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c8102e] text-base font-extrabold text-white">
                    A
                  </div>

                  {/* Sender Header + Bubble */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[15px] font-extrabold text-[#1c1c1e]">
                          {item.senderName || 'Admin'}
                        </span>
                        <span className="text-xs font-medium text-[#71717a]">
                          {formatTimeAgo(item.createdAt)}
                        </span>
                        {!item.isRead && (
                          <span className="rounded-full bg-[#c8102e] px-2.5 py-0.5 text-[11px] font-bold text-white">
                            New
                          </span>
                        )}
                      </div>

                      {userData?.role === 'admin' && (
                        <button
                          type="button"
                          onClick={(e) => handleDelete(e, item._id)}
                          className="cursor-pointer rounded-lg border border-[#c8102e]/30 bg-[#fae8eb] px-3 py-1 text-xs font-bold text-[#c8102e] transition-colors hover:bg-[#c8102e] hover:text-white"
                        >
                          Delete
                        </button>
                      )}
                    </div>

                    {/* Message Bubble */}
                    <div
                      className={`mt-2 rounded-2xl px-5 py-4 text-[15px] leading-relaxed whitespace-pre-line text-[#1c1c1e] transition-colors ${
                        !item.isRead ? 'bg-[#fae8eb]' : 'bg-[#f4f4f5]'
                      }`}
                    >
                      {item.message}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
