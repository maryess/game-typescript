import url from "@/assets/17/17.2 'Prefer' и 'would prefer' to print.pdf";
import { useState } from "react";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

export const Details = () => {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  const goToPrevPage = () => setPageNumber((prev) => Math.max(prev - 1, 1));

  const goToNextPage = () =>
    setPageNumber((prev) => Math.min(prev + 1, numPages));

  return (
    <div>
      <Document
        file={url}
        loading={
          <div className="loading-spinner">
            <span>Загрузка документа...</span>
          </div>
        }
        onLoadSuccess={onDocumentLoadSuccess}
      >
        <Page
          pageNumber={pageNumber}
          renderTextLayer={true}
          renderAnnotationLayer={true}
        />
      </Document>
      <div className="pdf-controls">
        <button onClick={goToPrevPage} disabled={pageNumber <= 1}>
          ← Назад
        </button>
        <span>
          {pageNumber} / {numPages}
        </span>
        <button onClick={goToNextPage} disabled={pageNumber >= numPages}>
          Вперёд →
        </button>
      </div>
    </div>
  );
};
