
import { useRef, useState } from "react";
import { UploadCloud, FileUp, FolderOpen, X, FileText } from "lucide-react";

export default function StudyUploadBox({ onFileSelect }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);

  const accept = ".pdf,.pptx,.docx,.txt,.md,.csv";

  function selectFile(selected) {
    if (!selected) return;

    if (selected.size > 20 * 1024 * 1024) {
      alert("File must be 20 MB or smaller.");
      return;
    }

    setFile(selected);
    onFileSelect?.(selected);
  }

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center gap-2">
        <FileUp className="text-cyan-400" size={22} />
        <h3 className="font-semibold text-white">Upload Study Materials</h3>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          selectFile(e.dataTransfer.files?.[0]);
        }}
        className={`rounded-2xl border-2 border-dashed p-8 text-center transition ${
          dragging
            ? "border-cyan-400 bg-cyan-400/10"
            : "border-cyan-400/30 bg-slate-900/60"
        }`}
      >
        <UploadCloud className="mx-auto mb-3 text-cyan-400" size={42} />

        <p className="font-semibold text-white">
          Drop your files here
        </p>

        <p className="mt-1 text-sm text-slate-400">
          Upload PDF, PPTX, DOCX, TXT, MD or CSV
        </p>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          <FolderOpen size={19} />
          Choose File
        </button>

        <p className="mt-3 text-xs text-slate-500">
          Maximum file size: 20 MB
        </p>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            selectFile(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>

      {file && (
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-800 p-3">
          <div className="flex min-w-0 items-center gap-3">
            <FileText className="shrink-0 text-cyan-400" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                {file.name}
              </p>
              <p className="text-xs text-slate-400">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setFile(null);
              onFileSelect?.(null);
            }}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
            aria-label="Remove selected file"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
