
const BASE_URL =
  "https://us-central1-summaristt.cloudfunctions.net";

export const getBooks = async (status) => {
  try {
    const response = await fetch(
      `${BASE_URL}/getBooks?status=${status}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch books.");
    }

    const books = await response.json();

    return books;
  } catch (error) {
    console.error("Error fetching books:", error);
    throw error;
  }
};

export const getBook = async (id) => {
  try {
    const response = await fetch(
      `${BASE_URL}/getBook?id=${id}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch book details.");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching book:", error);
    throw error;
  }
};
