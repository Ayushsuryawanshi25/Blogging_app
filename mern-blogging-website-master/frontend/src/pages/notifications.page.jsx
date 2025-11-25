const notifications = [
  { id: 1, type: "comment", message: "Alice commented on your blog.", time: "2h ago" },
  { id: 2, type: "like", message: "Bob liked your blog.", time: "5h ago" },
  { id: 3, type: "follow", message: "Charlie started following you.", time: "1d ago" },
];

const iconMap = {
  comment: "💬",
  like: "❤️",
  follow: "👤"
};

const NotificationsPage = () => (
  <div className="max-w-2xl mx-auto py-10 px-4">
    <h1 className="text-3xl font-bold mb-8 text-purple-700">Notifications</h1>
    {notifications.length === 0 ? (
      <div className="text-center text-gray-400 text-xl py-20">
        <span className="block text-6xl mb-4">🔔</span>
        No notifications yet.
      </div>
    ) : (
      <ul className="space-y-4">
        {notifications.map((n) => (
          <li key={n.id} className="flex items-center gap-4 bg-white rounded-xl shadow p-4">
            <span className="text-2xl">{iconMap[n.type]}</span>
            <div className="flex-1">
              <div className="text-lg">{n.message}</div>
              <div className="text-xs text-gray-400 mt-1">{n.time}</div>
            </div>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default NotificationsPage;
