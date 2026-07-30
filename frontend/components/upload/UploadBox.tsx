// "use client";

// import { UploadCloud } from "lucide-react";

// interface UploadBoxProps {
//   onFilesSelected: (files: FileList | File[]) => void;

//   title?: string;
//   description?: string;
//   buttonText?: string;

//   accept?: string;
//   multiple?: boolean;

//   borderColor?: string;
//   bgColor?: string;
//   hoverColor?: string;
// }

// export default function UploadBox({
//   onFilesSelected,

//   title = "Select Files",
//   description = "or drag & drop files here",
//   buttonText = "Choose Files",

//   accept = "*",
//   multiple = false,

//   borderColor = "border-red-400",
//   bgColor = "bg-red-50",
//   hoverColor = "hover:bg-red-100",
// }: UploadBoxProps) {
//   const handleDrop = (
//     e: React.DragEvent<HTMLDivElement>
//   ) => {
//     e.preventDefault();

//     if (e.dataTransfer.files.length > 0) {
//       onFilesSelected(e.dataTransfer.files);
//     }
//   };

//   return (
//     <div
//       onDragOver={(e) => e.preventDefault()}
//       onDrop={handleDrop}
//       className={`
//         border-2
//         border-dashed
//         ${borderColor}
//         rounded-2xl
//         p-12
//         ${bgColor}
//         ${hoverColor}
//         transition
//         cursor-pointer
//         text-center
//       `}
//     >
//       <input
//         id="upload-input"
//         type="file"
//         className="hidden"
//         multiple={multiple}
//         accept={accept}
//         onChange={(e) => {
//           if (e.target.files) {
//             onFilesSelected(e.target.files);
//           }
//         }}
//       />

//       <label
//         htmlFor="upload-input"
//         className="cursor-pointer"
//       >
//         <UploadCloud
//           size={70}
//           className="mx-auto text-red-500"
//         />

//         <h2 className="text-2xl font-bold mt-6">
//           {title}
//         </h2>

//         <p className="text-gray-500 mt-2">
//           {description}
//         </p>

//         <div className="mt-8">
//           <span className="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold">
//             {buttonText}
//           </span>
//         </div>
//       </label>
//     </div>
//   );
// }


"use client";

import { UploadCloud } from "lucide-react";

interface UploadBoxProps {
  onFilesSelected: (files: FileList | File[]) => void;

  title?: string;
  description?: string;
  buttonText?: string;

  accept?: string;
  multiple?: boolean;
}

export default function UploadBox({
  onFilesSelected,

  title = "Select Files",
  description = "or drag & drop files here",
  buttonText = "Choose Files",

  accept = "*",
  multiple = false,
}: UploadBoxProps) {
  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>
  ) => {
    e.preventDefault();

    if (e.dataTransfer.files.length > 0) {
      onFilesSelected(e.dataTransfer.files);
    }
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="
        border-2
        border-dashed
        border-red-400
        rounded-2xl
        p-12
        bg-red-50
        hover:bg-red-100
        transition
        cursor-pointer
        text-center
      "
    >
      <input
        id="upload-input"
        type="file"
        className="hidden"
        multiple={multiple}
        accept={accept}
        onChange={(e) => {
          if (e.target.files) {
            onFilesSelected(e.target.files);
          }
        }}
      />

      <label htmlFor="upload-input" className="cursor-pointer">
        <UploadCloud
          className="mx-auto text-red-500"
          size={70}
        />

        <h2 className="text-2xl font-bold mt-6">
          {title}
        </h2>

        <p className="text-gray-500 mt-2">
          {description}
        </p>

        <div className="mt-8">
          <span className="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold">
            {buttonText}
          </span>
        </div>
      </label>
    </div>
  );
}