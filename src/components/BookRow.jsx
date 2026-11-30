const BookRow = ({ book, deleteBook }) => {
  return (
    <tr key={book.number}>
      <td>{book.number}</td>
      <td>{book.title}</td>
      <td>{book.author}</td>
      <td onClick={() => deleteBook(book.number)}>
        <img src={`${import.meta.env.BASE_URL}icons/trash.svg`} className="trash" alt="Delete" />
      </td>
    </tr>
  );
};

export default BookRow;
