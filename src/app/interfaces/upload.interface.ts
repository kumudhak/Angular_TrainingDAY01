/**
 * Upload/Document interface
 */
export interface Upload {
  id?: number;
  user_id?: number;
  filename: string;
  original_name: string;
  file_type?: string;
  file_size?: number;
  description?: string;
  created_at?: string;
}

/**
 * Upload update request interface
 */
export interface UploadUpdate {
  original_name?: string;
  description?: string;
}

/**
 * Document share interface
 */
export interface DocumentShare {
  id: number;
  upload_id: number;
  owner_id: number;
  shared_with_id: number;
  shared_at: string;
}

/**
 * Shared document response (includes document and owner info)
 */
export interface SharedDocument {
  share_id: number;
  document_id: number;
  filename: string;
  original_name: string;
  file_type?: string;
  file_size?: number;
  description?: string;
  owner_id: number;
  owner_name: string;
  owner_email: string;
  shared_at: string;
}
