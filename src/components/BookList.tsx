"use client";
import { useSelector, useDispatch } from "react-redux";
import { removeBook } from "@/redux/booksSlice";
import { RootState, AppDispatch } from "@/redux/store";

export default function BookList() {
  const books = useSelector((state: RootState) => state.books.books);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Book Collection</h2>
      {books.length === 0 ? (
        <p>No books added yet</p>
      ) : (
        <ul className="space-y-2">
          {books.map((book) => (
            <li
              key={book.id}
              className="flex justify-between items-center p-2 border rounded"
            >
              <div>
                <h3 className="font-semibold">{book.title}</h3>
                <p className="text-sm text-gray-600">by {book.author}</p>
              </div>
              <button
                onClick={() => dispatch(removeBook(book.id))}
                className="text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
