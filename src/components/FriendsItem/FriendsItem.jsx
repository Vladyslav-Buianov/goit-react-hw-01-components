function FriendsItem({friend}) {
  return (
    <li className="item">
      <span className="status">{friend.isOnline ? "Online" : "Offline"}</span>
      <img className="avatar" src={friend.avatar} alt="User avatar" width="48" />
      <p className="name">{friend.name}</p>
    </li>
  );
}

export default FriendsItem;
