import { motion } from "framer-motion";
import Avatar from "./Avatar";
import "./UserCard.css";

export default function UserCard({ user, onSelect, selected = false }) {
  return (
    <motion.button
      type="button"
      className={"user-card" + (selected ? " is-selected" : "")}
      onClick={() => onSelect?.(user)}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
    >
      <Avatar size={52} gender={user.gender} />
      <div className="user-card-info">
        <span className="user-card-name">{user.name}</span>
        <span className="user-card-meta text-secondary">
          {user.age} · {user.city}
        </span>
      </div>
    </motion.button>
  );
}
