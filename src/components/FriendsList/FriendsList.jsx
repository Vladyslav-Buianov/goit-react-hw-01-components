import FriendsItem from "../FriendsItem/FriendsItem";

function FriendsList({friends}) {
  return (
    <ul className="friend-list">
      {friends.map((array) => {
        return (
          <FriendsItem friend={array} key={array.id} />
        )
      })}
    </ul>
  );
}

export default FriendsList;
