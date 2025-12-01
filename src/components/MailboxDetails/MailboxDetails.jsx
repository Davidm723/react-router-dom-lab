import { useParams } from "react-router";

const MailboxDetails = ({ mailboxes, letters }) => {
  const { mailboxId } = useParams();
  const mailbox = mailboxes.find((m) => m._id === Number(mailboxId));

  if (!mailbox) {
    return <h2>Mailbox Not Found!</h2>;
  }

  const selectedLetters = letters.filter(
    (letter) => letter.mailboxId === Number(mailboxId)
  );

  return (
    <div>
      <h2>Mailbox #{mailbox._id}</h2>
      <p>
        <strong>Owner: </strong> {mailbox.boxOwner}
      </p>
      <p>
        <strong>Size: </strong> {mailbox.boxSize}
      </p>

      <h3>Letters</h3>
      {selectedLetters.length === 0 ? (
        <p>No letters for this mailbox yet.</p>
      ) : (
        <ul>
          {selectedLetters.map((letter, idx) => (
            <li key={idx}>
              <strong>To: </strong> {letter.recipient}
              <br />
              <strong>Message: </strong> {letter.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MailboxDetails;
