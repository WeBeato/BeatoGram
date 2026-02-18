import { deleteDoc, doc } from "firebase/firestore";
import { useFirestore } from "../hooks/useFirestore";
import { db, storage } from "../firebase/config";
import { deleteObject, ref } from "firebase/storage";
import { useState } from "react";

export const ImageGrid = ({ setSelectedImg }) => {
  const { docs } = useFirestore("images");
  const [showDeleteButtons, setShowDeleteButtons] = useState(false);

  const handleDelete = async (e, docId, imageUrl) => {
    e.stopPropagation();
    try {
      await deleteDoc(doc(db, "images", docId));

      const imageRef = ref(storage, imageUrl);
      await deleteObject(imageRef);
    } catch (err) {
      console.log(err);
    }
  };

  const showButtonsAfterDelay = () => {
    setTimeout(() => {
      setShowDeleteButtons(true);
    }, 200);
  };

  return (
    <div className="img-grid">
      {docs &&
        docs.map((doc) => (
          <div
            className="img-wrap"
            key={doc.id}
            onClick={() => setSelectedImg(doc.url)}
          >
            <img
              src={doc.url}
              alt="uploaded picture"
              onMouseEnter={showButtonsAfterDelay}
              onMouseLeave={() => {
                setShowDeleteButtons(false);
              }}
            />

            {showDeleteButtons && (
              <button
                className="delete-button"
                onClick={(e) => handleDelete(e, doc.id, doc.url)}
              >
                Delete
              </button>
            )}
          </div>
        ))}
    </div>
  );
};
