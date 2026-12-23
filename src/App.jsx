import user from "./user.json";
import friends  from "./friends.json";
import data from "./data.json";
import transactions from "./transaction.json";
import Profile from "./components/Profile/Profile";
import FriendsList from "./components/FriendsList/FriendsList";
import Statistics from "./Statistics/Statistics";
import TransactionHistory from "./components/TransactionHistory/TransactionHistory";
import "./App.css";

function App() {
  const message = "Just some random numbers";

  return (
    <>
      <Profile
        username={user.username}
        tag={user.tag}
        location={user.location}
        avatar={user.avatar}
        stats={user.stats}
      />
      <FriendsList friends={friends} />
      <Statistics title={message} stats={data} />;
      <TransactionHistory transaction={transactions} />;
    </>
  );
}

export default App;
