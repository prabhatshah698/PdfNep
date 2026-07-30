export interface UploadFileType {
  id: string;
  file: File;
  preview: string;
  size: number;

  rotation?: number;
}

// export interface PdfSettings {
//   pageSize: "Original" | "A4" | "A3" | "Letter" | "Legal";
//   orientation: "Portrait" | "Landscape" | "Auto";
//   margin: "None" | "Small" | "Medium" | "Large";
//   quality: number;
// }