import { Link } from "react-router";

const MailboxList = ({ mailboxes }) => {
  return (
    <div>
      {mailboxes.map((box) => (
        <Link key={box._id} to={`/mailboxes/${box._id}`}>
          Box #{box._id}
        </Link>
      ))}
    </div>
  );
};

export default MailboxList;
