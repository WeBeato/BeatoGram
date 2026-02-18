import { useEffect, useState } from "react";
import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
import { db, storage } from "../firebase/config";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export const useStorage = (file) => {
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [url, setUrl] = useState(null);

  useEffect(() => {
    // references
    const storageRef = ref(storage, file.name);
    const uploadTask = uploadBytesResumable(storageRef, file);

    const collectionRef = collection(db, "images");

    const unsub = uploadTask.on(
      "state_changed",
      (snapshot) => {
        const precentage =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(precentage);
      },
      (err) => {
        setError(err);
      },
      async () => {
        const downloadUrl = await getDownloadURL(storageRef);
        setUrl(downloadUrl);

        const createdAt = serverTimestamp();

        await addDoc(collectionRef, { url: downloadUrl, createdAt });
      },
    );

    return () => unsub();
  }, [file]);

  return { progress, url, error };
};
