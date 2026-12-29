import { jsPDF } from "jspdf";
import { FaDownload } from "react-icons/fa";
import toast from "react-hot-toast";
import NavBar from "../shared/Navbar/NavBar";

const QA_ITEMS = [
  {
    question:
      "What are the differences between uncontrolled and controlled components?",
    answer:
      "A controlled component receives its current value from React state via props and notifies changes through a callback handler (like onChange). An uncontrolled component manages its own internal state in the DOM, and its value is accessed on demand using a ref.",
  },
  {
    question: "How do you validate React props using PropTypes?",
    answer:
      "Install the prop-types package, import PropTypes, and assign a propTypes object on your component mapping each prop name to an expected validator (such as PropTypes.string.isRequired). During development, React warns in the console whenever a passed prop does not match its declared type. (In modern projects, TypeScript is often preferred for compile-time validation.)",
  },
  {
    question: "What is the difference between Node.js and Express.js?",
    answer:
      "Node.js is a JavaScript runtime environment built on Chrome's V8 engine that lets you execute JavaScript on the server. Express.js is a minimal web framework built on top of Node.js that simplifies routing, middleware pipelines, request parsing, and HTTP responses.",
  },
  {
    question: "What is a custom hook, and why would you create one?",
    answer:
      "A custom hook is a JavaScript function whose name starts with 'use' and that can call built-in or other custom React hooks. You create custom hooks to extract and share stateful logic (such as data fetching, localStorage syncing, or authentication helpers) across multiple components cleanly without duplicating code.",
  },
];

const Blog = () => {
  const handleDownloadPdf = () => {
    try {
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 48;
      const maxWidth = pageWidth - margin * 2;
      let y = 60;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(20);
      doc.text("Japanese Master Chef — React & Node Q&A", margin, y);
      y += 28;

      doc.setDrawColor(200);
      doc.line(margin, y, pageWidth - margin, y);
      y += 28;

      QA_ITEMS.forEach((item, index) => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        const questionLines = doc.splitTextToSize(
          `${index + 1}. ${item.question}`,
          maxWidth
        );

        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        const answerLines = doc.splitTextToSize(item.answer, maxWidth);

        const blockHeight =
          questionLines.length * 17 + answerLines.length * 15 + 24;
        if (y + blockHeight > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }

        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.text(questionLines, margin, y);
        y += questionLines.length * 17 + 6;

        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        doc.text(answerLines, margin, y);
        y += answerLines.length * 15 + 22;
      });

      doc.save("japanese-master-chef-qa.pdf");
      toast.success("PDF downloaded!");
    } catch {
      toast.error("Unable to generate PDF. Please try again.");
    }
  };

  return (
    <div className="px-6 lg:px-24 xl:px-40 pt-10 pb-24">
      <NavBar variant="light" />

      <div className="max-w-3xl mx-auto">
        <h1 className="font-extrabold text-3xl lg:text-5xl text-center">
          Question &amp; Answer
        </h1>
        <hr className="border-t-2 border-base-300 w-36 mx-auto mt-4 mb-12" />

        <div className="space-y-4">
          {QA_ITEMS.map((item, index) => (
            <div
              key={index}
              className="collapse collapse-arrow border border-base-300 bg-base-100 rounded-2xl shadow-sm"
            >
              <input type="checkbox" defaultChecked={index === 0} />
              <div className="collapse-title text-lg font-semibold">
                {item.question}
              </div>
              <div className="collapse-content text-base-content/80 leading-relaxed">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="px-6 py-3.5 bg-gray-900 text-white border border-gray-900 text-base font-semibold rounded-xl hover:bg-transparent hover:text-gray-900 inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer"
          >
            <FaDownload aria-hidden="true" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;
